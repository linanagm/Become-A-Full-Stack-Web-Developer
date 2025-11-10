import JobRepository from '../repositories/JobRepository.js';
import CompanyRepository from '../repositories/CompanyRepository.js';

class JobService {
  async createJob(jobData, userId) {
    const company = await CompanyRepository.findByUserId(userId);

    if (!company) {
      throw new Error('Company profile not found');
    }

    const job = await JobRepository.create({
      ...jobData,
      companyId: company.id,
    });

    return job;
  }

  async getJobById(id) {
    const job = await JobRepository.findWithCompany(id);

    if (!job) {
      throw new Error('Job not found');
    }

    return job;
  }

  async getAllJobs(filters, page, limit) {
    return await JobRepository.getJobsWithPagination(filters, page, limit);
  }

  async updateJob(id, jobData, userId) {
    const job = await JobRepository.findWithCompany(id);

    if (!job) {
      throw new Error('Job not found');
    }

    if (job.company.userId !== userId) {
      throw new Error('Unauthorized to update this job');
    }

    const updatedJob = await JobRepository.update(id, jobData);
    return updatedJob;
  }

  async deleteJob(id, userId) {
    const job = await JobRepository.findWithCompany(id);

    if (!job) {
      throw new Error('Job not found');
    }

    if (job.company.userId !== userId) {
      throw new Error('Unauthorized to delete this job');
    }

    await JobRepository.delete(id);
    return { message: 'Job deleted successfully' };
  }

  async getCompanyJobs(userId) {
    const company = await CompanyRepository.findByUserId(userId);

    if (!company) {
      throw new Error('Company profile not found');
    }

    return await JobRepository.findByCompanyId(company.id);
  }

  async searchJobs(filters) {
    return await JobRepository.searchJobs(filters);
  }
}

export default new JobService();
