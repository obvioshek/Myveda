"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/app/AppProvider";

// After onboarding, says the first Edition is ready, then drops ?welcome from
// the address so a reload does not say it again.
export default function WelcomeToast() {
  const { toast } = useApp();
  const router = useRouter();
  useEffect(() => {
    toast("Your first Edition is ready.");
    router.replace("/home");
  }, [toast, router]);
  return null;
}
