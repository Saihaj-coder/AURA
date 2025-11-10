import { type EarlyAccessSignup, type InsertEarlyAccessSignup } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createEarlyAccessSignup(signup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup>;
  getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined>;
  getAllEarlyAccessSignups(): Promise<EarlyAccessSignup[]>;
}

export class MemStorage implements IStorage {
  private earlyAccessSignups: Map<string, EarlyAccessSignup>;

  constructor() {
    this.earlyAccessSignups = new Map();
  }

  async createEarlyAccessSignup(insertSignup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup> {
    const existing = await this.getEarlyAccessSignupByEmail(insertSignup.email);
    if (existing) {
      throw new Error("Email already registered");
    }

    const id = randomUUID();
    const signup: EarlyAccessSignup = {
      ...insertSignup,
      id,
      createdAt: new Date(),
    };
    this.earlyAccessSignups.set(id, signup);
    return signup;
  }

  async getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined> {
    return Array.from(this.earlyAccessSignups.values()).find(
      (signup) => signup.email.toLowerCase() === email.toLowerCase(),
    );
  }

  async getAllEarlyAccessSignups(): Promise<EarlyAccessSignup[]> {
    return Array.from(this.earlyAccessSignups.values());
  }
}

export const storage = new MemStorage();
