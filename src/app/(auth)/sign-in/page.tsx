"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth-client";

export default function SignInPage() {
  const [loading, setLoading] = useState(false);

  async function handleGoogleLogin() {
    setLoading(true);
    await signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-sm w-full border rounded-lg p-6 space-y-4 text-center">
        <h1 className="text-2xl font-bold">RoleFit</h1>
        <p className="text-sm text-muted-foreground">
          Continue with your Google account to manage resumes and job matches.
        </p>
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-black text-white py-2.5 px-4 rounded-md font-medium disabled:opacity-50"
        >
          {loading ? "Redirecting to Google..." : "Continue with Google"}
        </button>
      </div>
    </div>
  );
}