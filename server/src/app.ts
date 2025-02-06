import express from "express";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes";

const app = express();

const corsOptions = {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
}

app.use(cors(corsOptions));

app.use(express.json());

app.use("/students", studentRoutes);

export default app;