import { redirect } from "next/navigation";
import { auth } from "@/auth";
import ActaForm from "@/app/components/ActaForm";

export default async function NewActaPage() {
  const session = await auth();

  if (!session?.user) redirect("/");

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Nueva acta de aceptación</h1>
      <ActaForm
        responsable={{
          name: session.user.name,
          email: session.user.email,
          jobTitle: session.user.jobTitle,
          department: session.user.department
        }}
      />
    </section>
  );
}
