"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { ToastHost } from "@/components/ToastHost";
import { AuthRefreshListener } from "@/components/auth/AuthRefreshListener";

export function AppProviders({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      {children}
      <AuthRefreshListener />
      <ToastHost />
    </QueryClientProvider>
  );
}
