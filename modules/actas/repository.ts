import type { Prisma } from "@prisma/client";
import { prisma } from "@/infrastructure/db/prisma";
import type { ActaInputDto, ResponsableDto } from "@/modules/actas/dto";

const actaInclude = {
  user: {
    select: {
      name: true,
      email: true,
      jobTitle: true,
      department: true
    }
  }
} satisfies Prisma.ActaInclude;

export const actasRepository = {
  async list() {
    return prisma.acta.findMany({ include: actaInclude, orderBy: { createdAt: "desc" } });
  },

  async findById(id: string) {
    return prisma.acta.findUnique({ where: { id }, include: actaInclude });
  },

  async create(input: ActaInputDto, responsable: ResponsableDto) {
    const user = await prisma.user.upsert({
      where: { email: responsable.email },
      update: {
        name: responsable.name,
        jobTitle: responsable.jobTitle,
        department: responsable.department
      },
      create: {
        email: responsable.email,
        name: responsable.name,
        jobTitle: responsable.jobTitle,
        department: responsable.department
      }
    });

    return prisma.acta.create({
      data: {
        ...input,
        fecha: new Date(input.fecha),
        fechaInicioServicio: new Date(input.fechaInicioServicio),
        fechaFinServicioValorizacion: new Date(input.fechaFinServicioValorizacion),
        fechaEntrega: new Date(input.fechaEntrega),
        numeroContrato: input.numeroContrato || null,
        userId: user.id
      },
      include: actaInclude
    });
  },

  async update(id: string, input: ActaInputDto) {
    return prisma.acta.update({
      where: { id },
      data: {
        ...input,
        fecha: new Date(input.fecha),
        fechaInicioServicio: new Date(input.fechaInicioServicio),
        fechaFinServicioValorizacion: new Date(input.fechaFinServicioValorizacion),
        fechaEntrega: new Date(input.fechaEntrega),
        numeroContrato: input.numeroContrato || null
      },
      include: actaInclude
    });
  },

  async remove(id: string) {
    return prisma.acta.delete({ where: { id } });
  }
};
