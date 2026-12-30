import fastify from "fastify";
import { requireApiKey } from "./auth";
import { routes } from "./routes";

const app = fastify({ logger: true });

app.setErrorHandler((error, request, reply) => {
  reply.code(400).send({ message: error.message });
});

// Vale para todas as rotas. Sem CORS: só o servidor do site chama a API.
app.addHook("onRequest", requireApiKey);

const start = async () => {
  await app.register(routes);

  try {
    await app.listen({
      port: 3333,
    });
  } catch (error) {
    process.exit(1);
  }
};

start();
