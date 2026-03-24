import { actaSchema } from "@/shared/schemas/acta.schema";
import { actasRepository } from "@/modules/actas/repository";
import type { ActaInputDto, ResponsableDto } from "@/modules/actas/dto";

export const actasService = {
  list: () => actasRepository.list(),
  findById: (id: string) => actasRepository.findById(id),

  async create(payload: unknown, responsable: ResponsableDto) {
    const parsed = actaSchema.parse(payload);
    return actasRepository.create(parsed as ActaInputDto, responsable);
  },

  async update(id: string, payload: unknown) {
    const parsed = actaSchema.parse(payload);
    return actasRepository.update(id, parsed as ActaInputDto);
  },

  remove: (id: string) => actasRepository.remove(id)
};
