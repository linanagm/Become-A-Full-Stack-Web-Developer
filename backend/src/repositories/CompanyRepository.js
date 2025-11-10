import BaseRepository from './BaseRepository.js';
import prisma from '../config/database.js';

class CompanyRepository extends BaseRepository {
  constructor() {
    super(prisma.company);
  }

  async findByUserId(userId) {
    return await this.findOne({ userId }, { user: true, jobs: true });
  }

  async findWithJobs(id) {
    return await this.findById(id, {
      jobs: {
        orderBy: { createdAt: 'desc' },
      },
      user: {
        select: {
          email: true,
        },
      },
    });
  }

  async searchCompanies(searchTerm) {
    return await this.findAll({
      where: {
        OR: [
          { name: { contains: searchTerm, mode: 'insensitive' } },
          { description: { contains: searchTerm, mode: 'insensitive' } },
          { industry: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
    });
  }
}

export default new CompanyRepository();
