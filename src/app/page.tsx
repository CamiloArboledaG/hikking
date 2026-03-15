import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-emerald-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <main className="flex flex-col items-center gap-8 px-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <span className="text-5xl">&#9968;</span>
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Hikking
          </h1>
          <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
            Tu portafolio de senderismo. Publica tus aventuras de montaña y
            compártelas con el mundo.
          </p>
        </div>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="rounded-full bg-emerald-600 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-700"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Registrarse
          </Link>
        </div>
      </main>
    </div>
  );
}
