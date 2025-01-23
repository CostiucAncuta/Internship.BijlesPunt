import express, { Express, Request, Response } from "express";
const port = 3001;

const app: Express = express();

app.get("/", (req: Request, res: Response) => {
    res.send("Hello from Express + TS!, you are good to go");
});

app.get("/a", (req: Request, res: Response) => {
    res.send("I am working fine");
});

app.listen(port, () => {
    console.log(`listening on port ${port}`)
})