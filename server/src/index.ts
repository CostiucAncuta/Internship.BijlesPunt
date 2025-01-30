import express, { Express, Request, Response } from "express";
import studentRoutes from "./routes/studentRoutes";
const port = 3001;

const app: Express = express();

app.use(express.json());

app.use("/students", studentRoutes);

// app.get("/", (req: Request, res: Response) => {
//     res.send("Hello from Express + TS!, you are good to go");
// });

// app.get("/a", (req: Request, res: Response) => {
//     res.send("I am working fine");
// });

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
