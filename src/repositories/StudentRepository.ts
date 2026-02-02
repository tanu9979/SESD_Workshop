import { Student, IStudent } from '../models/Student';

export class StudentRepository {
  async create(data: IStudent) {
    return await Student.create(data);
  }

  async findAll(filter: any = {}, options: any = {}) {
    const { page = 1, limit = 10, sort = {} } = options;
    const skip = (page - 1) * limit;
    
    const students = await Student.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);
    
    const total = await Student.countDocuments(filter);
    
    return { students, total };
  }

  async findById(id: string) {
    return await Student.findById(id);
  }

  async update(id: string, data: Partial<IStudent>) {
    return await Student.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    return await Student.findByIdAndDelete(id);
  }

  async findByEmail(email: string) {
    return await Student.findOne({ email });
  }
}