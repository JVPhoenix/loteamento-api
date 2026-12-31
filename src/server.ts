import fastify from "fastify";
import { Prisma } from "@prisma/client";
import { requireApiKey } from "./auth";
import { SaleConflictError } from "./lotes";
import { routes } from "./routes";

const app = fastify({ logger: true });

// Duas alterações do mesmo lote ao mesmo tempo: o banco cancela uma delas com este código
const WRITE_CONFLICT = "P2034";

app.setErrorHandler((error, request, reply) => {
  if (error instanceof SaleConflictError) return reply.code(409).send({ message: error.message });
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === WRITE_CONFLICT) {
    return reply.code(409).send({ message: "O lote foi alterado por outra pessoa agora mesmo" });
  }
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
