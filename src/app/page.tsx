import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.name,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 py-16 text-center text-base">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
        Welcome To RTN Store
      </h1>

      <p className="text-lg text-zinc-600">
        cool ?{" "}
        <Link
          href="/rtk/products"
          className="font-semibold text-zinc-900 underline underline-offset-4 hover:text-zinc-700"
        >
          go to our product page
        </Link>
      </p>

      <footer className="pt-8 text-base text-zinc-500">
        Owned By Rotana Eav
      </footer>
    </main>
  );
}
