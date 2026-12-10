import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 py-16 text-center text-base">
      <h1 className="text-3xl font-bold text-zinc-900">404 — Page Not Found</h1>
      <p className="text-base text-zinc-600">
        The page or product you are looking for does not exist.
      </p>
      <Link
        href="/rtk/products"
        className="mt-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-base font-medium text-white hover:bg-zinc-800"
      >
        Back to Products
      </Link>
    </main>
  );
}
