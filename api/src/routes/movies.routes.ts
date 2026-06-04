import { FastifyInstance } from "fastify";

export async function moviesRoutes(app: FastifyInstance) {
  app.get("/movies", async () => {
    return [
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
  });
}
