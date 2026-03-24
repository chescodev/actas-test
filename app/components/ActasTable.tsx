"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { formatCurrency } from "@/shared/utils";

type Row = {
  id: string;
  fecha: string;
  codigoProyecto: string;
  razonSocial: string;
  importeNetoFacturar: string;
  tipoAceptacion: "PARCIAL" | "TOTAL";
};

export default function ActasTable({ actas }: { actas: Row[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const onDelete = (id: string) => {
    setError("");
    startTransition(async () => {
      const response = await fetch(`/api/actas/${id}`, { method: "DELETE" });
      if (!response.ok) {
        setError("No se pudo eliminar el acta.");
        return;
      }
      router.refresh();
    });
  };

  return (
    <div className="card overflow-x-auto">
      {error && <p className="mb-3 rounded bg-rose-50 p-2 text-sm text-rose-700">{error}</p>}
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b text-left text-slate-600">
            <th className="p-2">Fecha</th>
            <th className="p-2">Proyecto</th>
            <th className="p-2">Proveedor</th>
            <th className="p-2">Tipo</th>
            <th className="p-2">Importe</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {actas.map((acta) => (
            <tr className="border-b border-slate-100" key={acta.id}>
              <td className="p-2">{new Date(acta.fecha).toLocaleDateString("es-PE")}</td>
              <td className="p-2">{acta.codigoProyecto}</td>
              <td className="p-2">{acta.razonSocial}</td>
              <td className="p-2">{acta.tipoAceptacion}</td>
              <td className="p-2">{formatCurrency(acta.importeNetoFacturar)}</td>
              <td className="flex gap-2 p-2">
                <Link className="rounded bg-slate-900 px-3 py-1 text-xs text-white" href={`/actas/${acta.id}/edit`}>
                  Editar
                </Link>
                <button
                  onClick={() => onDelete(acta.id)}
                  disabled={pending}
                  className="rounded bg-rose-600 px-3 py-1 text-xs text-white disabled:opacity-50"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
