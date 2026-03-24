import Link from "next/link";
import { auth } from "@/auth";
import { actasService } from "@/modules/actas/service";
import ActasTable from "@/app/components/ActasTable";

export default async function HomePage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <section className="card">
        <h1 className="text-xl font-semibold">Bienvenido</h1>
        <p className="mt-2 text-slate-600">Inicia sesión con Microsoft Entra ID para gestionar las actas.</p>
      </section>
    );
  }

  const actas = await actasService.list();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Actas de Aceptación</h1>
        <Link href="/actas/new" className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white">
          Nueva acta
        </Link>
      </div>
      <ActasTable actas={JSON.parse(JSON.stringify(actas))} />
    </section>
  );
}
