import type { Metadata } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your RTN Store account profile.",
  robots: {
    index: false,
    follow: false,
  },
};
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProfileSignOutButton } from "@/components/auth/ProfileSignOutButton";

function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.trim() || "U";
  return source
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

async function ProfileContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  const { user } = session;

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar size="lg" className="size-14">
          {user.image && <AvatarImage src={user.image} alt={user.name} />}
          <AvatarFallback className="text-base font-medium">
            {getInitials(user.name, user.email)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex items-center gap-2">
            <CardTitle className="truncate text-lg">{user.name}</CardTitle>
            <Badge variant={user.emailVerified ? "default" : "secondary"}>
              {user.emailVerified ? "Verified" : "Unverified"}
            </Badge>
          </div>
          <CardDescription className="truncate">{user.email}</CardDescription>
        </div>
      </CardHeader>

      <Separator />

      <CardContent className="gap-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">User ID</span>
          <span className="truncate font-mono text-xs">{user.id}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">Account Created</span>
          <span>{formatDate(user.createdAt)}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">Session Expires</span>
          <span>{formatDate(session.session.expiresAt)}</span>
        </div>
      </CardContent>

      <Separator />

      <CardFooter>
        <ProfileSignOutButton />
      </CardFooter>
    </Card>
  );
}

export default function ProfilePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Suspense
        fallback={
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Loading profile...</CardTitle>
              <CardDescription>Checking your active session</CardDescription>
            </CardHeader>
          </Card>
        }
      >
        <ProfileContent />
      </Suspense>
    </main>
  );
}
