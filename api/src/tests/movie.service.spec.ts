import { MovieService } from "../services/movie.service";

describe("MovieService", () => {
  it("should list all movies", () => {
    const movieService = new MovieService();

    const movies = movieService.list();

    expect(movies).toHaveLength(2);
  });
});
