"use client";

import { PrivyProviderWrapper } from "@/components/privy-provider";
import App from "./App";

export default function Home() {
  return (
    <PrivyProviderWrapper>
      <App />
    </PrivyProviderWrapper>
  );
}
