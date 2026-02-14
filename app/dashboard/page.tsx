"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const getSession = async () => {
      await supabase.auth.getSession();
      router.push("/dashboard");
    };

    getSession();
  }, [router]);

  return <p>Logging you in...</p>;
}
