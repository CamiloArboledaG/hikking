"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavbarProps {
  user: {
    name: string;
    username: string;
    avatarUrl: string | null;
  };
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          href="/dashboard"
          className="text-xl font-bold text-zinc-900 dark:text-white"
        >
          &#9968; Hikking
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/new-hike"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
          >
            + Nuevo Hike
          </Link>
          <Link
            href={`/u/${user.username}`}
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            Mi perfil
          </Link>
          <button
            onClick={handleLogout}
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
