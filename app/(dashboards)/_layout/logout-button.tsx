"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { signOutMutation } from "@/hooks/auth";
import { IconLogout } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export const LogoutButton = () => {
  const logout = useMutation(signOutMutation());
  const router = useRouter();
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => {
        logout.mutate();
        router.push("/auth");
        toast.add({ title: "Sign out successful" });
      }}
    >
      <IconLogout />
    </Button>
  );
};
