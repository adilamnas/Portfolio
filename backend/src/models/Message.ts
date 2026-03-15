import { Schema, model } from 'mongoose';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

const messageSchema = new Schema<ContactMessage>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  {
    versionKey: false,
  },
);

export const MessageModel = model<ContactMessage>('Message', messageSchema);
