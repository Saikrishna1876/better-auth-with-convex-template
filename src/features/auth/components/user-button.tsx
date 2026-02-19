"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  image: z.string().optional(),
});

interface UserButtonProps {
  className?: string;
}

export function UserButton({ className }: UserButtonProps) {
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSignOutPending, startSignOutTransition] = useTransition();
  const [isUpdatePending, startUpdateTransition] = useTransition();

  const { data: session, isPending, refetch } = authClient.useSession();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: session?.user?.name || "",
      image: session?.user?.image || "",
    },
  });

  // Update form when session loads
  if (session?.user && !form.formState.isDirty) {
    form.setValue("name", session.user.name || "");
    form.setValue("image", session.user.image || "");
  }

  function handleSignOut() {
    startSignOutTransition(async () => {
      try {
        await authClient.signOut();
        toast.success("Signed out successfully");
        router.push("/");
        router.refresh();
      } catch (_error) {
        toast.error("Failed to sign out");
      }
    });
  }

  function onSubmit(values: z.infer<typeof profileSchema>) {
    startUpdateTransition(async () => {
      try {
        const result = await authClient.updateUser({
          name: values.name,
          image: values.image?.trim() || null,
        });

        if (result.error) {
          toast.error(result.error.message || "Failed to update profile");
          return;
        }

        toast.success("Profile updated successfully");
        await refetch();
        setIsProfileOpen(false);
      } catch (_error) {
        toast.error("An error occurred while updating profile");
      }
    });
  }

  if (isPending) {
    return (
      <Skeleton className={cn("size-8 shrink-0 rounded-full", className)} />
    );
  }
  if (!session?.user) return null;

  const user = session.user;
  const initials =
    user.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() ||
    user.email?.[0].toUpperCase() ||
    "U";

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className={cn("relative size-8 rounded-full", className)}
          >
            <Avatar className="size-8">
              {user.image?.trim() && (
                <AvatarImage src={user.image} alt={user.name || user.email} />
              )}
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{user.name}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setIsProfileOpen(true)}
            className="cursor-pointer"
          >
            <User className="mr-2 size-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleSignOut}
            disabled={isSignOutPending}
            className="cursor-pointer"
          >
            {isSignOutPending ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <LogOut className="mr-2 size-4" />
            )}
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="sm:max-w-106.25">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-4 py-4">
              <Controller
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.error}>
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <Input
                      id="name"
                      placeholder="Your name"
                      {...field}
                      disabled={isUpdatePending}
                      aria-invalid={!!fieldState.error}
                    />
                    <FieldError
                      errors={fieldState.error ? [fieldState.error] : undefined}
                    />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="image"
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.error}>
                    <FieldLabel htmlFor="image">Profile Image URL</FieldLabel>
                    <Input
                      id="image"
                      placeholder="https://example.com/image.jpg"
                      {...field}
                      disabled={isUpdatePending}
                      aria-invalid={!!fieldState.error}
                      value={field.value || ""}
                    />
                    <FieldError
                      errors={fieldState.error ? [fieldState.error] : undefined}
                    />
                  </Field>
                )}
              />
              <div className="text-sm text-muted-foreground">
                <p>Email: {user.email}</p>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsProfileOpen(false)}
                disabled={isUpdatePending}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isUpdatePending}>
                {isUpdatePending ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save changes"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
