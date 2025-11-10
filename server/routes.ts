import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEarlyAccessSignupSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/early-access", async (req, res) => {
    try {
      const validatedData = insertEarlyAccessSignupSchema.parse(req.body);
      const signup = await storage.createEarlyAccessSignup(validatedData);
      
      res.status(201).json({
        success: true,
        message: "Successfully joined the waitlist",
        data: { email: signup.email },
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        return res.status(400).json({
          success: false,
          message: validationError.message,
        });
      }

      if (error.message === "Email already registered") {
        return res.status(409).json({
          success: false,
          message: "This email is already on our waitlist",
        });
      }

      res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again.",
      });
    }
  });

  app.get("/api/early-access", async (req, res) => {
    try {
      const signups = await storage.getAllEarlyAccessSignups();
      res.json({
        success: true,
        count: signups.length,
        data: signups,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch signups",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
