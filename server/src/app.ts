import express from "express";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes";
import contactPersonRoutes from "./routes/contactPersonRoutes";
import coachRoutes from "./routes/coachRoutes";
import authRoutes from "./routes/authRoutes";
import cookieParser from "cookie-parser";

const app = express();

const corsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());


app.use("/students", studentRoutes);
app.use("/contact", contactPersonRoutes);
app.use("/auth", authRoutes);
app.use("/coaches", coachRoutes);

export default app;
