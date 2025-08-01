"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { monadTestnet } from "viem/chains";

if(!process.env.NEXT_PUBLIC_PRIVY_APP_ID || !process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID) {
  throw new Error("Missing Privy app ID or client ID");
}

export function PrivyProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID as string}
      clientId={process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID as string}
      config={{
        loginMethodsAndOrder: {
          primary: ["privy:cmd8euall0037le0my79qpz42"]
        },
        appearance: {
          walletChainType: "ethereum-only",
          walletList: ["phantom", "metamask", "wallet_connect"],
        },
        supportedChains: [monadTestnet],
      }}
    >
      {children}
    </PrivyProvider>
  );
} 