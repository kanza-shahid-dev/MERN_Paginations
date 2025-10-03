import express from "express";
import {
  getMoviesWithPagination,
  getMoviesWithSearchPagination,
} from "../controllers/movie.controller.js";

const router = express.Router();

router.get("/movies", getMoviesWithPagination);
router.get("/searchMovies", getMoviesWithSearchPagination);

export default router;
