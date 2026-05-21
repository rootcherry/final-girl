import { createServer } from "./server";

async function bootstrap() {
  const app = createServer();

  try {
    await app.listen({
      port: 3333,
      host: "0.0.0.0",
    });

    console.log("HTTP server running");
  } catch (error) {
    app.log.error(error);

    process.exit(1);
  }
}

bootstrap();