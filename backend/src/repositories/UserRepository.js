import BaseRepository from './BaseRepository.js';
import prisma from '../config/database.js';

class UserRepository extends BaseRepository {
  constructor() {
    super(prisma.user);
  }

  async findByEmail(email) {
    return await this.findOne({ email });
  }

  async createWithProfile(userData, profileData) {
    return await prisma.user.create({
      data: {
        ...userData,
        profile: {
          create: profileData,
        },
      },
      include: {
        profile: true,
      },
    });
  }

  async createWithCompany(userData, companyData) {
    return await prisma.user.create({
      data: {
        ...userData,
        company: {
          create: companyData,
        },
      },
      include: {
        company: true,
      },
    });
  }

  async findWithRelations(id) {
    return await this.findById(id, {
      profile: true,
      company: true,
    });
  }
}

export default new UserRepository();
