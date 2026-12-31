import prismaClient from "../../prisma";
import { LoteStatus, SaleConflictError } from "../../lotes";
import { SaleServiceType } from "../../types";

// Cadastra o cliente e marca os lotes como vendidos juntos: ou tudo é salvo, ou nada é.
class CreateSaleService {
  async execute({ loteIds, soldBy, client }: SaleServiceType) {
    return prismaClient.$transaction(async (tx) => {
      const lotes = await tx.lotes.findMany({ where: { id: { in: loteIds } } });
      if (lotes.length !== loteIds.length || lotes.some((lote) => lote.situation === LoteStatus.Sold)) {
        throw new SaleConflictError("Lote já vendido ou inexistente");
      }
      if (new Set(lotes.map((lote) => lote.phase)).size > 1) {
        throw new Error("Lotes de etapas diferentes precisam de contratos separados");
      }
      if (await tx.clients.findFirst({ where: { contractNumber: client.contractNumber } })) {
        throw new SaleConflictError("Já existe um contrato com este número");
      }

      // Lote, dimensão e etapa vêm do banco, na ordem em que foram escolhidos
      const chosen = loteIds.map((id) => lotes.find((lote) => lote.id === id)!);
      const { count } = await tx.lotes.updateMany({
        where: { id: { in: loteIds }, situation: { not: LoteStatus.Sold } },
        data: {
          situation: LoteStatus.Sold,
          reservedBy: soldBy,
          reservedFor: client.name,
          reservedForContact: client.phone,
          reservedDate: new Date().toISOString(),
        },
      });
      if (count !== loteIds.length) throw new SaleConflictError("Lote já vendido ou inexistente");

      return tx.clients.create({
        data: {
          name: client.name,
          cpf: client.cpf,
          birth: client.birth,
          address: client.address,
          phone: client.phone,
          digitalContract: client.digitalContract,
          contractNumber: client.contractNumber,
          phase: chosen[0].phase,
          lote: chosen.map((lote) => lote.label).join(", "),
          dimension: chosen.map((lote) => lote.size).join(", "),
          price: client.price ?? chosen.reduce((total, lote) => total + lote.price, 0),
          plan: client.plan,
          startDate: client.startDate,
          standard: client.standard,
          entrance: client.entrance,
          obs: client.obs,
          rules: client.rules,
        },
      });
    });
  }
}

export default CreateSaleService;
