"use client";

import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const LoadingExperience = dynamic(() => import("./LoadingExperience"), {
  ssr: false,
});
const IntroCinematic = dynamic(() => import("./IntroCinematic"), {
  ssr: false,
});

type Stage = "pending" | "loading" | "cinematic" | "done";

/**
 * Orchestrates the arrival sequence: loading experience -> intro cinematic
 * -> homepage. Plays once per session; locks scrolling until complete.
 */
export default function ExperienceGate({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<Stage>("pending");

  useEffect(() => {
    setStage("loading");
  }, []);

  useEffect(() => {
    document.body.style.overflow = stage === "done" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  return (
    <>
      {children}
      {stage === "pending" && (
        <div className="fixed inset-0 z-[200] bg-space-black" />
      )}
      {stage === "loading" && (
        <LoadingExperience onComplete={() => setStage("cinematic")} />
      )}
      {stage === "cinematic" && (
        <IntroCinematic onComplete={() => setStage("done")} />
      )}
    </>
  );
}
