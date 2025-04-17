import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
