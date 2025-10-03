import Movie from "../models/Movie.js";

export const getMoviesWithPagination = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;

    let skip = (page - 1) * limit;

    const movies = await Movie.find().skip(skip).limit(limit);

    console.log(page, limit, skip);
    res.status(200).json({
      message: "success",
      data: movies,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMoviesWithSearchPagination = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;

    let skip = (page - 1) * limit;

    const search = req.query.search || "";
    console.log(search);

    let filtered;
    if (search) {
      filtered = {
        name: {
          $regex: search,
          $options: "i", //case-insensitive
        },
      };
    } else {
      filtered = {};
    }

    const movies = await Movie.find(filtered).skip(skip).limit(limit);

    console.log(page, limit, skip);
    res.status(200).json({
      message: "success",
      data: movies,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
