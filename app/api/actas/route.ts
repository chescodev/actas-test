import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { auth } from "@/auth";
import { actasService } from "@/modules/actas/service";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ message: "No autorizado" }, { status: 401 });

  const actas = await actasService.list();
  return NextResponse.json(actas);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ message: "No autorizado" }, { status: 401 });

  try {
    const payload = await request.json();
    const acta = await actasService.create(payload, {
      name: session.user.name,
      email: session.user.email,
      jobTitle: session.user.jobTitle,
      department: session.user.department
    });
    return NextResponse.json(acta, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ message: "Datos inválidos", details: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ message: "No se pudo crear el acta" }, { status: 500 });
  }
}
