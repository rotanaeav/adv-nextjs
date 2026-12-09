"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FacebookIcon, GitHubIcon, GoogleIcon } from "./SocialIcons";

const PROVIDERS = [
  { id: "github", label: "Sign in with GitHub", Icon: GitHubIcon },
  { id: "google", label: "Sign in with Google", Icon: GoogleIcon },
  { id: "facebook", label: "Sign in with Facebook", Icon: FacebookIcon },
] as const;

export function SocialLoginCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Sign in</CardTitle>
        <CardDescription>
          Choose a social provider to continue to your profile
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {PROVIDERS.map(({ id, label, Icon }) => (
          <Button
            key={id}
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() =>
              authClient.signIn.social({
                provider: id,
                callbackURL: "/profile",
              })
            }
          >
            <Icon />
            {label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
