import { FastifyInstance } from "fastify";

import { MovieService } from "../services/movie.service";

const movieService = new MovieService();

export async function moviesRoutes(app: FastifyInstance) {
  app.get("/movies", async () => {
    return movieService.list();
  });

  app.get("/movies/:id", async (request, reply) => {
    const id = Number((request.params as { id: string }).id);

    const movie = movieService.getById(id);

    if (!movie) {
      return reply.status(404).send({
        message: "Movie not found",
      });
    }

    return movie;
  });
}
