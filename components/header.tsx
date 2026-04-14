"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { SignInButton, UserButton } from "@clerk/nextjs";

export function Header() {
  const { isSignedIn } = useAuth();

  return (
    <header className="border-b border-border">
      <nav className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight hover:opacity-80"
          >
            John Zdanowski
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="https://zdanowski.com"
              className="text-muted hover:text-foreground transition-colors"
            >
              Blog
            </Link>
            {isSignedIn && (
              <Link
                href="/content"
                className="text-muted hover:text-foreground transition-colors"
              >
                Content
              </Link>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {isSignedIn ? (
            <UserButton />
          ) : (
            <SignInButton mode="modal">
              <button className="text-sm px-4 py-2 rounded-md bg-foreground text-background hover:opacity-90 transition-opacity cursor-pointer">
                Sign in
              </button>
            </SignInButton>
          )}
        </div>
      </nav>
    </header>
  );
}
