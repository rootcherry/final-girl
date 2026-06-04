import { FastifyInstance } from "fastify";

import { MovieService } from "../services/movie.service";

const movieService = new MovieService();

export async function moviesRoutes(app: FastifyInstance) {
  app.get("/movies", async () => {
    return movieService.list();
  });
}
