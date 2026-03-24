import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { auth } from "@/auth";
import { actasService } from "@/modules/actas/service";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ message: "No autorizado" }, { status: 401 });

  const { id } = await context.params;
  const acta = await actasService.findById(id);
  if (!acta) return NextResponse.json({ message: "No encontrado" }, { status: 404 });

  return NextResponse.json(acta);
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ message: "No autorizado" }, { status: 401 });

  try {
    const payload = await request.json();
    const { id } = await context.params;
    const acta = await actasService.update(id, payload);
    return NextResponse.json(acta);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ message: "Datos inválidos", details: error.flatten() }, { status: 400 });
    }
    return NextResponse.json({ message: "No se pudo actualizar el acta" }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ message: "No autorizado" }, { status: 401 });

  try {
    const { id } = await context.params;
    await actasService.remove(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "No se pudo eliminar el acta" }, { status: 500 });
  }
}
