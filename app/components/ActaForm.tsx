"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { ResponsableDto } from "@/modules/actas/dto";
import { Notification } from "@/app/components/Notification";

type Props = {
  responsable: ResponsableDto;
  initialData?: Record<string, unknown> & { id?: string };
};

const toBool = (value: string) => value === "true";

export default function ActaForm({ responsable, initialData }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const defaults = useMemo(
    () => ({
      fecha: (initialData?.fecha as string)?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
      codigoProyecto: (initialData?.codigoProyecto as string) ?? "",
      razonSocial: (initialData?.razonSocial as string) ?? "",
      objetoServicio: (initialData?.objetoServicio as string) ?? "",
      ordenServicioNumero: (initialData?.ordenServicioNumero as string) ?? "",
      contactoProveedor: (initialData?.contactoProveedor as string) ?? "",
      valorContratado: String(initialData?.valorContratado ?? ""),
      numeroContrato: (initialData?.numeroContrato as string) ?? "",
      fechaInicioServicio: (initialData?.fechaInicioServicio as string)?.slice(0, 10) ?? "",
      fechaFinServicioValorizacion: (initialData?.fechaFinServicioValorizacion as string)?.slice(0, 10) ?? "",
      tipoAceptacion: (initialData?.tipoAceptacion as string) ?? "PARCIAL",
      porcentajeAceptacion: String(initialData?.porcentajeAceptacion ?? 100),
      fechaEntrega: (initialData?.fechaEntrega as string)?.slice(0, 10) ?? "",
      importeNetoFacturar: String(initialData?.importeNetoFacturar ?? ""),
      requiereInforme: String(initialData?.requiereInforme ?? true),
      firmaUsuario: (initialData?.firmaUsuario as string) ?? responsable.name,
      firmaJefe: (initialData?.firmaJefe as string) ?? "",
      firmaGerencia: (initialData?.firmaGerencia as string) ?? "",
      firmaProveedor: (initialData?.firmaProveedor as string) ?? ""
    }),
    [initialData, responsable.name]
  );

  const onSubmit = (formData: FormData) => {
    setError("");
    setSuccess("");

    const payload = {
      fecha: String(formData.get("fecha")),
      codigoProyecto: String(formData.get("codigoProyecto")),
      razonSocial: String(formData.get("razonSocial")),
      objetoServicio: String(formData.get("objetoServicio")),
      ordenServicioNumero: String(formData.get("ordenServicioNumero")),
      contactoProveedor: String(formData.get("contactoProveedor")),
      valorContratado: Number(formData.get("valorContratado")),
      numeroContrato: String(formData.get("numeroContrato") || "") || null,
      fechaInicioServicio: String(formData.get("fechaInicioServicio")),
      fechaFinServicioValorizacion: String(formData.get("fechaFinServicioValorizacion")),
      tipoAceptacion: String(formData.get("tipoAceptacion")),
      porcentajeAceptacion: Number(formData.get("porcentajeAceptacion")),
      fechaEntrega: String(formData.get("fechaEntrega")),
      importeNetoFacturar: Number(formData.get("importeNetoFacturar")),
      requiereInforme: toBool(String(formData.get("requiereInforme"))),
      firmaUsuario: String(formData.get("firmaUsuario")),
      firmaJefe: String(formData.get("firmaJefe")),
      firmaGerencia: String(formData.get("firmaGerencia")),
      firmaProveedor: String(formData.get("firmaProveedor"))
    };

    startTransition(async () => {
      const isEdit = Boolean(initialData?.id);
      const endpoint = isEdit ? `/api/actas/${initialData?.id}` : "/api/actas";
      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Ocurrió un error al guardar el acta.");
        return;
      }

      setSuccess(isEdit ? "Acta actualizada correctamente." : "Acta creada correctamente.");
      router.push("/");
      router.refresh();
    });
  };

  return (
    <form action={onSubmit} className="space-y-5">
      {error && <Notification type="error" message={error} />}
      {success && <Notification type="success" message={success} />}

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">1. Responsable de la aceptación</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <div><label>Nombre</label><input value={responsable.name} disabled /></div>
          <div><label>Cargo</label><input value={responsable.jobTitle} disabled /></div>
          <div><label>Área</label><input value={responsable.department} disabled /></div>
        </div>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">2. Datos generales</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div><label>Fecha</label><input name="fecha" type="date" defaultValue={defaults.fecha} required /></div>
          <div><label>Código de proyecto</label><input name="codigoProyecto" defaultValue={defaults.codigoProyecto} required /></div>
        </div>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">3. Datos del proveedor / servicio</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div><label>Razón social</label><input name="razonSocial" defaultValue={defaults.razonSocial} required /></div>
          <div><label>Objeto del servicio</label><input name="objetoServicio" defaultValue={defaults.objetoServicio} required /></div>
          <div><label>Número de orden de servicio</label><input name="ordenServicioNumero" defaultValue={defaults.ordenServicioNumero} required /></div>
          <div><label>Contacto</label><input name="contactoProveedor" defaultValue={defaults.contactoProveedor} required /></div>
          <div><label>Valor contratado</label><input name="valorContratado" type="number" step="0.01" defaultValue={defaults.valorContratado} required /></div>
          <div><label>Número de contrato (opcional)</label><input name="numeroContrato" defaultValue={defaults.numeroContrato} /></div>
          <div><label>Fecha inicio del servicio</label><input name="fechaInicioServicio" type="date" defaultValue={defaults.fechaInicioServicio} required /></div>
          <div><label>Fecha fin del servicio / valorización</label><input name="fechaFinServicioValorizacion" type="date" defaultValue={defaults.fechaFinServicioValorizacion} required /></div>
        </div>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">4. Detalles de aceptación</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div><label>Tipo de aceptación</label><select name="tipoAceptacion" defaultValue={defaults.tipoAceptacion}><option value="PARCIAL">Parcial</option><option value="TOTAL">Total</option></select></div>
          <div><label>Porcentaje (%)</label><input name="porcentajeAceptacion" type="number" min={1} max={100} defaultValue={defaults.porcentajeAceptacion} required /></div>
          <div><label>Fecha de entrega</label><input name="fechaEntrega" type="date" defaultValue={defaults.fechaEntrega} required /></div>
          <div><label>Importe neto a facturar</label><input name="importeNetoFacturar" type="number" step="0.01" defaultValue={defaults.importeNetoFacturar} required /></div>
          <div><label>Requiere informe</label><select name="requiereInforme" defaultValue={defaults.requiereInforme}><option value="true">Sí</option><option value="false">No</option></select></div>
        </div>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">5. Firmas</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div><label>Firma del usuario que registra</label><input name="firmaUsuario" defaultValue={defaults.firmaUsuario} required /></div>
          <div><label>Firma del jefe</label><input name="firmaJefe" defaultValue={defaults.firmaJefe} required /></div>
          <div><label>Firma de gerencia</label><input name="firmaGerencia" defaultValue={defaults.firmaGerencia} required /></div>
          <div><label>Firma del proveedor</label><input name="firmaProveedor" defaultValue={defaults.firmaProveedor} required /></div>
        </div>
      </section>

      <button disabled={pending} className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
        {pending ? "Guardando..." : initialData?.id ? "Actualizar acta" : "Guardar acta"}
      </button>
    </form>
  );
}
