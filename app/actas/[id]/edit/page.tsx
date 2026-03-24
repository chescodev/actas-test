import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import ActaForm from "@/app/components/ActaForm";
import { actasService } from "@/modules/actas/service";

export default async function EditActaPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) redirect("/");

  const { id } = await params;
  const acta = await actasService.findById(id);
  if (!acta) notFound();

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Editar acta</h1>
      <ActaForm
        responsable={{
          name: session.user.name,
          email: session.user.email,
          jobTitle: session.user.jobTitle,
          department: session.user.department
        }}
        initialData={JSON.parse(JSON.stringify(acta))}
      />
    </section>
  );
}
