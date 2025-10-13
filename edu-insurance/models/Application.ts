import mongoose, { Schema, Model, Document, Types } from 'mongoose';

export type ApplicationStatus = 'Pending' | 'Approved' | 'Declined';

export interface IApplication extends Document {
  student: Types.ObjectId;
  programType: 'engineering' | 'arts' | 'science' | 'business' | 'other';
  gpa: number;
  attendance: number;
  courseDifficulty?: 'low' | 'medium' | 'high';
  documents: { url: string; publicId?: string; kind?: string }[];
  calculatedPremium: number;
  coverage: number;
  status: ApplicationStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    programType: { type: String, enum: ['engineering', 'arts', 'science', 'business', 'other'], required: true },
    gpa: { type: Number, min: 0, max: 4, required: true },
    attendance: { type: Number, min: 0, max: 100, required: true },
    courseDifficulty: { type: String, enum: ['low', 'medium', 'high'] },
    documents: [
      new Schema(
        {
          url: { type: String, required: true },
          publicId: { type: String },
          kind: { type: String },
        },
        { _id: false }
      ),
    ],
    calculatedPremium: { type: Number, required: true },
    coverage: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Declined'], default: 'Pending', index: true },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Application: Model<IApplication> =
  mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);
