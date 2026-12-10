
import mongoose, { Schema } from "mongoose";

// 1. Define TypeScript interface
export interface IStudent {
  name: string;
  email: string;
  age: number;
  course: string;
}

// 2. Create Schema
const studentSchema = new Schema<IStudent>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    age: {
      type: Number,
      required: true,
      min: 1,
    },

    course: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// 3. Create Model
const Student =
  mongoose.models.Student ||
  mongoose.model<IStudent>("Student", studentSchema);

export default Student;
