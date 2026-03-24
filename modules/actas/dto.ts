export type ActaInputDto = {
  fecha: string;
  codigoProyecto: string;
  razonSocial: string;
  objetoServicio: string;
  ordenServicioNumero: string;
  contactoProveedor: string;
  valorContratado: number;
  numeroContrato?: string | null;
  fechaInicioServicio: string;
  fechaFinServicioValorizacion: string;
  tipoAceptacion: "PARCIAL" | "TOTAL";
  porcentajeAceptacion: number;
  fechaEntrega: string;
  importeNetoFacturar: number;
  requiereInforme: boolean;
  firmaUsuario: string;
  firmaJefe: string;
  firmaGerencia: string;
  firmaProveedor: string;
};

export type ResponsableDto = {
  name: string;
  email: string;
  jobTitle: string;
  department: string;
};
