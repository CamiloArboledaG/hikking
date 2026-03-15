import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { HikeCard } from "@/components/hike-card";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const user = await prisma.user.findUnique({ where: { username } });

  if (!user) return { title: "Usuario no encontrado" };

  return {
    title: `${user.name} - Hikking`,
    description: user.bio || `Perfil de senderismo de ${user.name}`,
  };
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      hikes: {
        include: { images: { orderBy: { order: "asc" } } },
        orderBy: { date: "desc" },
      },
    },
  });

  if (!user) notFound();

  const totalHikes = user.hikes.length;
  const totalElevation = user.hikes.reduce(
    (sum, h) => sum + (h.elevation || 0),
    0
  );
  const totalDistance = user.hikes.reduce(
    (sum, h) => sum + (h.distance || 0),
    0
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-3xl dark:bg-emerald-900">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <span>&#9968;</span>
            )}
          </div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            {user.name}
          </h1>
          <p className="text-sm text-zinc-500">@{user.username}</p>
          {user.bio && (
            <p className="mt-2 max-w-md text-zinc-600 dark:text-zinc-400">
              {user.bio}
            </p>
          )}

          <div className="mt-6 flex gap-8">
            <div className="text-center">
              <p className="text-xl font-bold text-emerald-600">
                {totalHikes}
              </p>
              <p className="text-sm text-zinc-500">Rutas</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-emerald-600">
                {totalElevation.toLocaleString()}m
              </p>
              <p className="text-sm text-zinc-500">Elevación</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-emerald-600">
                {totalDistance.toFixed(1)}km
              </p>
              <p className="text-sm text-zinc-500">Distancia</p>
            </div>
          </div>
        </div>

        {user.hikes.length === 0 ? (
          <p className="py-16 text-center text-zinc-500">
            Este senderista aún no ha publicado rutas
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {user.hikes.map((hike) => (
              <HikeCard key={hike.id} hike={hike} username={user.username} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
