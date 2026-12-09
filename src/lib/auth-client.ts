import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();
// const data = await authClient.signIn.social({provider: "google"});
// console.log(data)
export const { signIn, signOut, useSession } = authClient;
