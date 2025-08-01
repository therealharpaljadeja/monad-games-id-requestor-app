"use client";

import { useState, useEffect } from "react";
import {
  usePrivy,
  useCrossAppAccounts,
  PrivyClient,
  useWallets,
} from "@privy-io/react-auth";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function App() {
  const { authenticated, user, ready, logout, login } = usePrivy();
  const { loginWithCrossAppAccount, linkCrossAppAccount } =
    useCrossAppAccounts();
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [username, setUsername] = useState("");
  const [isCreatingUsername, setIsCreatingUsername] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [userUsername, setUserUsername] = useState<string | null>(null);
  const [accountAddress, setAccountAddress] = useState<string | null>(null);

  // Check if user needs to create a username
  useEffect(() => {
    if (authenticated && user && ready) {
      // Check if user has a username in their metadata or profile
      const userData = user as any;
      console.log("user", userData);

      if (user.wallet?.walletClientType === "privy") {
        setAccountAddress(user.wallet.address);
      }

      if (!userData.customMetadata) {
        console.log("No username found");
        setMessage(
          "You need to create a username to complete your Game ID setup."
        );
      } else {
        const { username } = userData.customMetadata;
        setUserUsername(username);
      }
    }
  }, [authenticated, user, ready]);

  const handleCreateUsername = async () => {
    if (!username.trim()) {
      // You could add a toast notification here
      console.error("Username is required");
      return;
    }

    setIsCreatingUsername(true);
    try {
      // Call the API to set custom metadata
      const response = await fetch("/api/custom-metadata", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          userDid: user?.id, // Privy user ID
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error creating username:", errorData);
        throw new Error(errorData.error || "Failed to create username");
      }

      const result = await response.json();
      console.log("Username created successfully:", result);

      // Update local state
      setUserUsername(username.trim());
      setShowUsernameModal(false);
      setUsername("");
    } catch (error) {
      console.error("Error creating username:", error);
      // You might want to show an error message to the user here
    } finally {
      setIsCreatingUsername(false);
    }
  };

  const handleCreateGameId = () => {
    // loginWithCrossAppAccount({ appId: "cmd8euall0037le0my79qpz42" });
    login();
  };

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-4 py-8">
        <div className="text-center space-y-8">
          <h1 className="text-4xl font-bold">Monad Games ID</h1>

          {!authenticated ? (
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg">
                Create your Monad Games ID to get started
              </p>
              <Button
                onClick={handleCreateGameId}
                size="lg"
                className="w-full max-w-xs"
              >
                Create Game ID
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <button
                className="bg-gray-800 text-white px-4 py-2 rounded-md"
                onClick={() =>
                  linkCrossAppAccount({ appId: "cmd8euall0037le0my79qpz42" })
                }
                disabled={!ready || !authenticated}
              >
                Link your Monad Games ID account
              </button>
              {accountAddress && (
                <h2 className="text-sm mb-6">Connected as: {accountAddress}</h2>
              )}
              <div className="bg-card p-6 rounded-lg border">
                {userUsername ? (
                  <>
                    <h2 className="text-xl font-semibold mb-4">Welcome!</h2>

                    <div className="space-y-2">
                      <p className="text-muted-foreground">Your Game ID:</p>
                      <>
                        <p className="text-2xl font-mono px-4 py-2 rounded">
                          {userUsername}
                        </p>
                      </>
                    </div>
                  </>
                ) : (
                  message && (
                    <p className="text-md font-mono px-4 py-2 rounded">
                      {message}
                    </p>
                  )
                )}
              </div>

              <div className="flex justify-center">
                <Button variant="outline" onClick={() => logout()}>
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Username Creation Modal */}
      <Dialog open={showUsernameModal} onOpenChange={setShowUsernameModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Your Username</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Choose a unique username for your Monad Games ID. This will be
              your public identifier.
            </p>
            <Input
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className={!username.trim() ? "border-destructive" : ""}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleCreateUsername();
                }
              }}
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowUsernameModal(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateUsername}
                disabled={!username.trim() || isCreatingUsername}
              >
                {isCreatingUsername ? "Creating..." : "Create Username"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
