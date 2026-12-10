import type { Metadata } from "next";
import { SocialLoginCard } from "@/components/auth/SocialLoginCard";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your RTN Store account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-4 text-base">
      <SocialLoginCard />
    </main>
  );
}
