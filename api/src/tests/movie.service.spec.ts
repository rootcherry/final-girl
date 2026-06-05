import { MovieService } from "../services/movie.service";

describe("MovieService", () => {
  it("should list all movies", () => {
    const movieService = new MovieService();

    const movies = movieService.list();

    expect(movies).toHaveLength(2);
  });

  it("should return movie by id", () => {
    const movieService = new MovieService();

    const movie = movieService.getById(1);

    expect(movie).toEqual({
      id: 1,
      title: "Scream",
      year: 1996,
    });
  });

  it("should return undefined when movie does not exist", () => {
    const movieService = new MovieService();

    const movie = movieService.getById(999);

    expect(movie).toBeUndefined();
  });
});
