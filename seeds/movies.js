import mongoose from "mongoose";
import { config } from "dotenv";
import Movie from "../models/Movie.js";

config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    // Clear existing movies
    await Movie.deleteMany({});

    // Insert sample movies
    const movies = await Movie.insertMany([
      {
        name: "The Shawshank Redemption",
        img: "/movies/shawshank.jpg",
        year: 1994,
        genre: ["Drama"],
      },
      {
        name: "The Godfather",
        img: "/movies/godfather.jpg",
        year: 1972,
        genre: ["Crime", "Drama"],
      },
      {
        name: "The Dark Knight",
        img: "/movies/darkknight.jpg",
        year: 2008,
        genre: ["Action", "Crime", "Drama"],
      },
      {
        name: "Inception",
        img: "/movies/inception.jpg",
        year: 2010,
        genre: ["Action", "Sci-Fi", "Thriller"],
      },
      {
        name: "Pulp Fiction",
        img: "/movies/pulpfiction.jpg",
        year: 1994,
        genre: ["Crime", "Drama"],
      },
      {
        name: "Interstellar",
        img: "/movies/interstellar.jpg",
        year: 2014,
        genre: ["Adventure", "Drama", "Sci-Fi"],
      },
      {
        name: "Fight Club",
        img: "/movies/fightclub.jpg",
        year: 1999,
        genre: ["Drama"],
      },
      {
        name: "Forrest Gump",
        img: "/movies/forrestgump.jpg",
        year: 1994,
        genre: ["Drama", "Romance"],
      },
      {
        name: "The Matrix",
        img: "/movies/matrix.jpg",
        year: 1999,
        genre: ["Action", "Sci-Fi"],
      },
      {
        name: "Avengers: Endgame",
        img: "/movies/endgame.jpg",
        year: 2019,
        genre: ["Action", "Adventure", "Sci-Fi"],
      },
    ]);

    console.log("Movies seeded successfully 🎬");
  } catch (error) {
    console.error("Error seeding movies:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedDatabase();
