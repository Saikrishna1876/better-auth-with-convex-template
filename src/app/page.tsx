"use client";

import { Unauthenticated } from "convex/react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { UserButton } from "@/features/auth/components/user-button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <div className="flex flex-col items-center gap-8 rounded-lg">
        <h1 className="text-4xl font-bold text-foreground bg-background">
          Welcome to Better Auth with Convex
        </h1>
        <Separator />
        <div className="flex gap-4 items-center justify-center">
          <Unauthenticated>
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "link", size: "lg" }),
                "text-lg",
              )}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className={cn(
                buttonVariants({ variant: "link", size: "lg" }),
                "text-lg",
              )}
            >
              Sign Up
            </Link>
          </Unauthenticated>
          <UserButton />
        </div>
      </div>
    </div>
  );
}
