"use client";

import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (error) {
      console.error(error.message);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <button onClick={signInWithGoogle}>
        Sign in with Google
      </button>
    </div>
  );
}
