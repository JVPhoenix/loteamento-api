import { FastifyReply, FastifyRequest } from "fastify";
import { SaleServiceType } from "../../types";
import CreateSaleService from "../../services/sales-services/CreateSaleService";

class CreateSaleController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const sale = request.body as SaleServiceType;
    const loteIds = sale?.loteIds;
    if (!sale?.client || !Array.isArray(loteIds) || !loteIds.length || new Set(loteIds).size !== loteIds.length) {
      return reply.code(400).send({ message: "Venda inválida" });
    }

    const client = await new CreateSaleService().execute(sale);

    reply.send(client);
  }
}

export default CreateSaleController;
