import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import type { Difficulty } from "@/generated/prisma/client";

interface Props {
  params: Promise<{ username: string; hikeId: string }>;
}

const difficultyLabel: Record<Difficulty, string> = {
  EASY: "Fácil",
  MODERATE: "Moderada",
  HARD: "Difícil",
};

const difficultyColor: Record<Difficulty, string> = {
  EASY: "bg-green-100 text-green-800",
  MODERATE: "bg-yellow-100 text-yellow-800",
  HARD: "bg-red-100 text-red-800",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hikeId } = await params;
  const hike = await prisma.hike.findUnique({
    where: { id: hikeId },
    include: { user: true },
  });

  if (!hike) return { title: "Ruta no encontrada" };

  return {
    title: `${hike.title} - ${hike.user.name} | Hikking`,
    description:
      hike.description?.slice(0, 160) ||
      `${hike.title} por ${hike.user.name}`,
  };
}

export default async function HikeDetailPage({ params }: Props) {
  const { username, hikeId } = await params;

  const hike = await prisma.hike.findUnique({
    where: { id: hikeId },
    include: {
      user: true,
      images: { orderBy: { order: "asc" } },
    },
  });

  if (!hike || hike.user.username !== username) notFound();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Link
          href={`/u/${username}`}
          className="mb-6 inline-flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-700"
        >
          ← Volver al perfil de {hike.user.name}
        </Link>

        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          {hike.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
          <span>
            {new Date(hike.date).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[hike.difficulty]}`}
          >
            {difficultyLabel[hike.difficulty]}
          </span>
          {hike.locationRegion && hike.locationCountry && (
            <span>
              {hike.locationRegion}, {hike.locationCountry}
            </span>
          )}
        </div>

        <div className="mt-4 flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          {hike.elevation && (
            <div>
              <span className="font-semibold text-zinc-900 dark:text-white">
                {hike.elevation}m
              </span>{" "}
              elevación
            </div>
          )}
          {hike.distance && (
            <div>
              <span className="font-semibold text-zinc-900 dark:text-white">
                {hike.distance}km
              </span>{" "}
              distancia
            </div>
          )}
        </div>

        {hike.images.length > 0 && (
          <div className="mt-8 space-y-4">
            {hike.images.map((image) => (
              <img
                key={image.id}
                src={image.url}
                alt={hike.title}
                className="w-full rounded-xl object-cover"
              />
            ))}
          </div>
        )}

        {hike.description && (
          <div className="mt-8 whitespace-pre-wrap text-zinc-700 dark:text-zinc-300">
            {hike.description}
          </div>
        )}
      </div>
    </div>
  );
}
