import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { id, email, name, username } = await request.json();

  if (!id || !email || !name || !username) {
    return NextResponse.json({ error: "Faltan campos" }, { status: 400 });
  }

  const existingUser = await prisma.user.findUnique({ where: { username } });
  if (existingUser) {
    return NextResponse.json(
      { error: "Ese username ya está en uso" },
      { status: 409 }
    );
  }

  const existingEmail = await prisma.user.findUnique({ where: { email } });
  if (existingEmail) {
    return NextResponse.json(
      { error: "Ese email ya está registrado" },
      { status: 409 }
    );
  }

  const newUser = await prisma.user.create({
    data: { id, email, name, username },
  });

  return NextResponse.json(newUser);
}
