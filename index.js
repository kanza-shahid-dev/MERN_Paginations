import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectTODB } from "./db/dbConfig.js";
import movieRouter from "./routes/movie.route.js";

const app = express();
app.use(express.json());
app.use(cors());

dotenv.config();

app.use("/", movieRouter);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`server is running at ${PORT}`);
  connectTODB();
});
