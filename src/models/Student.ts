import mongoose from 'mongoose';

export interface IStudent {
  name: string;
  email: string;
  age: number;
  course: string;
}

const studentSchema = new mongoose.Schema<IStudent>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  course: { type: String, required: true }
}, { timestamps: true });

export const Student = mongoose.model<IStudent>('Student', studentSchema);