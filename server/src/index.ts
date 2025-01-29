import express, { Express, Request, Response } from "express";
import pool from "./config/db";

const port = 3001;

const app: Express = express();

(async () => {
    try {
      // Prueba una consulta simple para obtener la hora actual del servidor
      const result = await pool.query('SELECT NOW()');
      console.log('Database connected successfully!');
      console.log('Server time:', result.rows[0].now);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error connecting to the database:', error.message);
      } else {
        console.error('An unknown error occurred');
      }
    } finally {
      // Cierra la conexión al pool
      await pool.end();
    }
  })();
  
app.get("/", (req: Request, res: Response) => {
    res.send("Hello from Express + TS!, you are good to go");
});

app.listen(port, () => {
    console.log(`listening on port ${port}`)
})