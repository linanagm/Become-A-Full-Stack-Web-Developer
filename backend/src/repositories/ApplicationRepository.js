import BaseRepository from './BaseRepository.js';
import prisma from '../config/database.js';

class ApplicationRepository extends BaseRepository {
  constructor() {
    super(prisma.application);
  }

  async findByJobId(jobId) {
    return await this.findAll({
      where: { jobId },
      include: {
        applicant: {
          include: {
            profile: true,
          },
        },
        job: {
          include: {
            company: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByApplicantId(applicantId) {
    return await this.findAll({
      where: { applicantId },
      include: {
        job: {
          include: {
            company: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByJobAndApplicant(jobId, applicantId) {
    return await this.findOne({
      jobId,
      applicantId,
    });
  }

  async updateStatus(id, status) {
    return await this.update(id, { status });
  }

  async getApplicationStats(companyId) {
    const jobs = await prisma.job.findMany({
      where: { companyId },
      select: { id: true },
    });

    const jobIds = jobs.map(job => job.id);

    const stats = await prisma.application.groupBy({
      by: ['status'],
      where: {
        jobId: { in: jobIds },
      },
      _count: {
        status: true,
      },
    });

    return stats.reduce((acc, stat) => {
      acc[stat.status] = stat._count.status;
      return acc;
    }, {});
  }
}

export default new ApplicationRepository();
