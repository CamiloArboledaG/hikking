import { prisma } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const body = await request.json();

  const hike = await prisma.hike.create({
    data: {
      userId: user.id,
      title: body.title,
      description: body.description || null,
      date: new Date(body.date),
      elevation: body.elevation || null,
      distance: body.distance || null,
      difficulty: body.difficulty || "MODERATE",
      locationCountry: body.locationCountry || null,
      locationRegion: body.locationRegion || null,
      images: {
        create: (body.imageUrls || []).map((url: string, index: number) => ({
          url,
          order: index,
        })),
      },
    },
  });

  return NextResponse.json(hike);
}
