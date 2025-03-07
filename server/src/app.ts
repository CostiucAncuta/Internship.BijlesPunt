import express from "express";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes";
import contactPersonRoutes from "./routes/contactPersonRoutes";
import authRoutes from "./routes/adminRoute"

const app = express();

const corsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/students", studentRoutes);
app.use("/contact", contactPersonRoutes);
app.use("/admin", authRoutes);

export default app;
