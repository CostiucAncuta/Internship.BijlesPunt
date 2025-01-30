import express from "express";
import cors from "cors";
import studentsRouter from "./routes/students.routes";
import contactPersonsRouter from "./routes/contact_persons.routes";

import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use("/students", studentsRouter);
app.use("/contact-persons", contactPersonsRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
