"use client";

import { lazy, Suspense } from "react";
import { LoadingProvider } from "@/context/LoadingProvider";

const MainContainer = lazy(() => import("@/components/MainContainer"));

export default function Home() {
  return (
    <LoadingProvider>
      <Suspense fallback={null}>
        <MainContainer />
      </Suspense>
    </LoadingProvider>
  );
}
