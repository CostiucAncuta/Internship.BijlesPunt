import express, { Express, Request, Response } from "express";
import { encrypt } from "../server/lib/encryption";
const port = 3001;

const app: Express = express();

app.get("/", (req: Request, res: Response) => {
  const encrypted = encrypt("Hello, world!");
  res.send(`Encrypted text: ${encrypted}`);
});

app.get("/a", (req: Request, res: Response) => {
  res.send("I am working fine");
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
