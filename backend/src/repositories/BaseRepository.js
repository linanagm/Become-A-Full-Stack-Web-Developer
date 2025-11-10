/**
 * Generic Base Repository implementing common CRUD operations
 * Follows DRY principle and Repository Pattern
 */
class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findAll(options = {}) {
    const { where, include, orderBy, skip, take } = options;
    return await this.model.findMany({
      where,
      include,
      orderBy,
      skip,
      take,
    });
  }

  async findById(id, include = {}) {
    return await this.model.findUnique({
      where: { id },
      include,
    });
  }

  async findOne(where, include = {}) {
    return await this.model.findFirst({
      where,
      include,
    });
  }

  async create(data) {
    return await this.model.create({
      data,
    });
  }

  async update(id, data) {
    return await this.model.update({
      where: { id },
      data,
    });
  }

  async delete(id) {
    return await this.model.delete({
      where: { id },
    });
  }

  async count(where = {}) {
    return await this.model.count({ where });
  }

  async exists(where) {
    const count = await this.model.count({ where });
    return count > 0;
  }

  async findWithPagination(options = {}) {
    const { where = {}, include = {}, orderBy = {}, page = 1, limit = 10 } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.model.findMany({
        where,
        include,
        orderBy,
        skip,
        take: limit,
      }),
      this.model.count({ where }),
    ]);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}

export default BaseRepository;
