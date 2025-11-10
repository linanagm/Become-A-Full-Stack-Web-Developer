import BaseRepository from './BaseRepository.js';
import prisma from '../config/database.js';

class ProfileRepository extends BaseRepository {
  constructor() {
    super(prisma.profile);
  }

  async findByUserId(userId) {
    return await this.findOne({ userId }, { user: true });
  }

  async updateByUserId(userId, data) {
    return await prisma.profile.update({
      where: { userId },
      data,
    });
  }

  async searchProfiles(searchTerm) {
    return await this.findAll({
      where: {
        OR: [
          { fullName: { contains: searchTerm, mode: 'insensitive' } },
          { skills: { has: searchTerm } },
          { bio: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      include: {
        user: {
          select: {
            email: true,
            role: true,
          },
        },
      },
    });
  }
}

export default new ProfileRepository();
