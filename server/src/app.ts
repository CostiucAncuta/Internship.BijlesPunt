import express from "express";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes";
import contactPersonRoutes from "./routes/contactPersonRoutes";
import coachRoutes from "./routes/coachRoutes";
import authRoutes from "./routes/authRoutes";
import formRoutes from "./routes/inquireFormsRoutes";
import summerCampsRoutes from "./routes/summerCampsRoutes";
import cookieParser from "cookie-parser";
import lessonRequestRoutes from "./routes/lessonRequestRoutes";
import dotenv from "dotenv";

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:3000", // For local development
    "http://dev.bijlespunt.be", // For your production website
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());

app.use("/api/students", studentRoutes);
app.use("/api/contact", contactPersonRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/coaches", coachRoutes);
app.use("/api/contact-form", formRoutes);
app.use("/api/summer-camps", summerCampsRoutes);
app.use("/api/lesson-request", lessonRequestRoutes);

dotenv.config();

export default app;
