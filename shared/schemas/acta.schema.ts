import { z } from "zod";

export const actaSchema = z.object({
  fecha: z.string().min(1),
  codigoProyecto: z.string().min(1, "El código del proyecto es obligatorio"),
  razonSocial: z.string().min(1),
  objetoServicio: z.string().min(1),
  ordenServicioNumero: z.string().min(1),
  contactoProveedor: z.string().min(1),
  valorContratado: z.coerce.number().positive(),
  numeroContrato: z.string().optional().nullable(),
  fechaInicioServicio: z.string().min(1),
  fechaFinServicioValorizacion: z.string().min(1),
  tipoAceptacion: z.enum(["PARCIAL", "TOTAL"]),
  porcentajeAceptacion: z.coerce.number().int().min(1).max(100),
  fechaEntrega: z.string().min(1),
  importeNetoFacturar: z.coerce.number().positive(),
  requiereInforme: z.coerce.boolean(),
  firmaUsuario: z.string().min(1),
  firmaJefe: z.string().min(1),
  firmaGerencia: z.string().min(1),
  firmaProveedor: z.string().min(1)
});

export type ActaPayload = z.infer<typeof actaSchema>;
