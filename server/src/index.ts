import express from "express";
import studentsRouter from "./routes/students.routes";
import contactPersonsRouter from "./routes/contact_persons.routes";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/students", studentsRouter);
app.use("/contact-persons", contactPersonsRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
