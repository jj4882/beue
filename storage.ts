import { db } from "./db";
import {
  messages,
  type CreateMessageRequest,
  type MessageResponse
} from "@shared/schema";

export interface IStorage {
  createMessage(message: CreateMessageRequest): Promise<MessageResponse>;
}

export class DatabaseStorage implements IStorage {
  async createMessage(message: CreateMessageRequest): Promise<MessageResponse> {
    const [created] = await db.insert(messages).values(message).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
