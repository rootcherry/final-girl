export class MovieService {
  private readonly movies = [
    {
      id: 1,
      title: "Scream",
      year: 1996,
    },
    {
      id: 2,
      title: "Halloween",
      year: 1978,
    },
  ];

  list() {
    return this.movies;
  }

  getById(id: number) {
    return this.movies.find((movie) => movie.id === id);
  }
}
