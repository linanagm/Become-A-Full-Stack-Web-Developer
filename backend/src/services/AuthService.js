import UserRepository from '../repositories/UserRepository.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';

class AuthService {
  async register(userData) {
    const { email, password, role, ...additionalData } = userData;

    const existingUser = await UserRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await hashPassword(password);

    let user;

    if (role === 'APPLICANT') {
      const { fullName, phone } = additionalData;
      user = await UserRepository.createWithProfile(
        { email, password: hashedPassword, role },
        { fullName, phone }
      );
    } else if (role === 'COMPANY') {
      const { name, description, website, location } = additionalData;
      user = await UserRepository.createWithCompany(
        { email, password: hashedPassword, role },
        { name, description, website, location }
      );
    } else {
      user = await UserRepository.create({
        email,
        password: hashedPassword,
        role,
      });
    }

    const token = generateToken({ userId: user.id, email: user.email, role: user.role });

    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  }

  async login(email, password) {
    const user = await UserRepository.findByEmail(email);

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const token = generateToken({ userId: user.id, email: user.email, role: user.role });

    const userWithRelations = await UserRepository.findWithRelations(user.id);
    const { password: _, ...userWithoutPassword } = userWithRelations;

    return {
      user: userWithoutPassword,
      token,
    };
  }

  async getCurrentUser(userId) {
    const user = await UserRepository.findWithRelations(userId);

    if (!user) {
      throw new Error('User not found');
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

export default new AuthService();
