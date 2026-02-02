import { Student, IStudent } from '../models/Student';
import { StudentRepository } from '../repositories/StudentRepository';

export class StudentService {
  private repository = new StudentRepository();

  async create(data: IStudent) {
    // Check if student already exists
    const existing = await this.repository.findByEmail(data.email);
    if (existing) {
      throw new Error('Student with this email already exists');
    }
    return await this.repository.create(data);
  }

  async getAll(query: any = {}) {
    const { page = 1, limit = 10, search, course, sortBy = 'createdAt', sortOrder = 'desc' } = query;
    const filter: any = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (course) filter.course = { $regex: course, $options: 'i' };

    const sort: any = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const options = { page: parseInt(page), limit: parseInt(limit), sort };
    const result = await this.repository.findAll(filter, options);
    
    return {
      students: result.students,
      total: result.total,
      page: parseInt(page),
      pages: Math.ceil(result.total / parseInt(limit))
    };
  }

  async getById(id: string) {
    const student = await this.repository.findById(id);
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  }

  async update(id: string, data: Partial<IStudent>) {
    if (data.email) {
      const existing = await this.repository.findByEmail(data.email);
      if (existing && existing._id.toString() !== id) {
        throw new Error('Student with this email already exists');
      }
    }
    return await this.repository.update(id, data);
  }

  async delete(id: string) {
    return await this.repository.delete(id);
  }
}