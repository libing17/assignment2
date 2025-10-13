import mongoose, { Schema, Model, Document } from 'mongoose';

export type UserRole = 'student' | 'admin';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  school?: string;
  program?: string;
  gpa?: number;
  attendance?: number;
  image?: string; // avatar/photo URL
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin'], default: 'student', index: true },
    school: { type: String },
    program: { type: String },
    gpa: { type: Number, min: 0, max: 4 },
    attendance: { type: Number, min: 0, max: 100 },
    image: { type: String },
  },
  { timestamps: true }
);

// Avoid model overwrite in dev/hot reload
export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
