import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { HikeCard } from "@/components/hike-card";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      hikes: {
        include: { images: { orderBy: { order: "asc" } } },
        orderBy: { date: "desc" },
      },
    },
  });

  if (!dbUser) redirect("/login");

  const totalHikes = dbUser.hikes.length;
  const totalElevation = dbUser.hikes.reduce((sum, h) => sum + (h.elevation || 0), 0);
  const totalDistance = dbUser.hikes.reduce((sum, h) => sum + (h.distance || 0), 0);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Hola, {dbUser.name}
        </h1>
        <Link
          href={`/u/${dbUser.username}`}
          className="text-sm text-emerald-600 hover:text-emerald-700"
        >
          Ver perfil público
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-white p-4 text-center shadow-sm dark:bg-zinc-900">
          <p className="text-2xl font-bold text-emerald-600">{totalHikes}</p>
          <p className="text-sm text-zinc-500">Rutas</p>
        </div>
        <div className="rounded-xl bg-white p-4 text-center shadow-sm dark:bg-zinc-900">
          <p className="text-2xl font-bold text-emerald-600">
            {totalElevation.toLocaleString()}m
          </p>
          <p className="text-sm text-zinc-500">Elevación total</p>
        </div>
        <div className="rounded-xl bg-white p-4 text-center shadow-sm dark:bg-zinc-900">
          <p className="text-2xl font-bold text-emerald-600">
            {totalDistance.toFixed(1)}km
          </p>
          <p className="text-sm text-zinc-500">Distancia total</p>
        </div>
      </div>

      {dbUser.hikes.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg text-zinc-500">
            Aún no tienes rutas publicadas
          </p>
          <Link
            href="/new-hike"
            className="mt-4 inline-block rounded-full bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700"
          >
            Publicar tu primer hike
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {dbUser.hikes.map((hike) => (
            <HikeCard
              key={hike.id}
              hike={hike}
              username={dbUser.username}
            />
          ))}
        </div>
      )}
    </div>
  );
}
