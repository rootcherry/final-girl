import Fastify from "fastify";

import { moviesRoutes } from "./routes/movies.routes";

export function createServer() {
  const app = Fastify({
    logger: true,
  });

  app.get("/health", async () => {
    return {
      status: "ok",
    };
  });

  app.register(moviesRoutes);

  return app;
}
