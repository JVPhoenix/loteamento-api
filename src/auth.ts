import { timingSafeEqual } from "node:crypto";
import { FastifyReply, FastifyRequest } from "fastify";

// Somente o servidor do site conhece a API_KEY. O navegador nunca deve recebê-la.
export async function requireApiKey(request: FastifyRequest, reply: FastifyReply) {
  const expected = process.env.API_KEY;

  // Sem chave configurada a API fica fechada, nunca aberta.
  if (!expected) {
    request.log.error("API_KEY não configurada");
    return reply.code(503).send({ message: "API indisponível" });
  }

  const received = Buffer.from(String(request.headers["x-api-key"] ?? ""));
  const wanted = Buffer.from(expected);

  if (received.length !== wanted.length || !timingSafeEqual(received, wanted)) {
    return reply.code(401).send({ message: "Não autorizado" });
  }
}
