import Link from "next/link";
import type { Difficulty } from "@/generated/prisma/client";

interface HikeCardProps {
  hike: {
    id: string;
    title: string;
    date: Date;
    elevation: number | null;
    distance: number | null;
    difficulty: Difficulty;
    locationCountry: string | null;
    locationRegion: string | null;
    images: { url: string; order: number }[];
  };
  username: string;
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

export function HikeCard({ hike, username }: HikeCardProps) {
  const coverImage = hike.images[0]?.url;

  return (
    <Link
      href={`/u/${username}/${hike.id}`}
      className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-900"
    >
      <div className="aspect-[16/10] w-full bg-zinc-200 dark:bg-zinc-800">
        {coverImage ? (
          <img
            src={coverImage}
            alt={hike.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-zinc-400">
            &#9968;
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-zinc-900 dark:text-white">
            {hike.title}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[hike.difficulty]}`}
          >
            {difficultyLabel[hike.difficulty]}
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          {new Date(hike.date).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <div className="mt-2 flex gap-4 text-sm text-zinc-500">
          {hike.elevation && <span>{hike.elevation}m</span>}
          {hike.distance && <span>{hike.distance}km</span>}
          {hike.locationRegion && <span>{hike.locationRegion}</span>}
        </div>
      </div>
    </Link>
  );
}
