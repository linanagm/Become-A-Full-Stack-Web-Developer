import BaseRepository from './BaseRepository.js';
import prisma from '../config/database.js';

class JobRepository extends BaseRepository {
  constructor() {
    super(prisma.job);
  }

  async findWithCompany(id) {
    return await this.findById(id, {
      company: {
        include: {
          user: {
            select: {
              email: true,
            },
          },
        },
      },
      applications: {
        include: {
          applicant: {
            include: {
              profile: true,
            },
          },
        },
      },
    });
  }

  async findByCompanyId(companyId, options = {}) {
    return await this.findAll({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      ...options,
    });
  }

  async searchJobs(filters = {}) {
    const { search, location, type, status = 'OPEN' } = filters;
    
    const where = {
      status,
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(location && { location: { contains: location, mode: 'insensitive' } }),
      ...(type && { type }),
    };

    return await this.findAll({
      where,
      include: {
        company: {
          select: {
            id: true,
            name: true,
            logo: true,
            location: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getJobsWithPagination(filters = {}, page = 1, limit = 10) {
    const { search, location, type, status = 'OPEN' } = filters;
    
    const where = {
      status,
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(location && { location: { contains: location, mode: 'insensitive' } }),
      ...(type && { type }),
    };

    return await this.findWithPagination({
      where,
      include: {
        company: {
          select: {
            id: true,
            name: true,
            logo: true,
            location: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      page,
      limit,
    });
  }
}

export default new JobRepository();
