import Link from "next/link";
import { Show, SignInButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="max-w-xl px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold tracking-tight mb-4">
          Members
        </h1>
        <p className="text-muted text-lg mb-8 leading-relaxed">
          Exclusive content from John Zdanowski — frameworks, essays, and
          ideas that go deeper than the public blog.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="px-6 py-3 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer">
                Sign in with Google
              </button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <Link
              href="/content"
              className="px-6 py-3 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
            >
              View content
            </Link>
          </Show>
          <Link
            href="https://zdanowski.com"
            className="px-6 py-3 rounded-md border border-border text-sm font-medium hover:bg-secondary transition-colors"
          >
            Back to blog
          </Link>
        </div>
      </div>
    </div>
  );
}
