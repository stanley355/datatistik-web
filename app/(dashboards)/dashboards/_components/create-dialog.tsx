"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { apiKeyHooks } from "@/hooks";
import { IconCopy } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { cn } from "cn";

export const CreateDialog = () => {
  const createApiKey = useMutation(apiKeyHooks.createApiKeyMutation({}));
  return (
    <Dialog>
      <DialogTrigger
        onClick={() => createApiKey.mutate()}
        className={cn(buttonVariants({ variant: "outline" }))}
      >
        Create API Key
      </DialogTrigger>
      <DialogContent className="sm:max-w-fit">
        <DialogHeader>
          <DialogTitle>Create API Key</DialogTitle>
          <DialogDescription>
            Copy the following API Key, you won&apos;t see it again in life.
          </DialogDescription>
        </DialogHeader>
        {createApiKey.isPending ? (
          <Skeleton className="h-8 w-full" />
        ) : (
          <div className="flex items-center gap-4">
            <span className="border p-1 rounded">
              akNuMgrZZGJcoJjyGvSSnyloXVEPkTFOOwvkhpkUoHHTXDlcZHmZsMoahxWdpoBfIS
            </span>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(String(createApiKey.data?.key));
                toast.add({ title: "Copied to clipboard" });
              }}
            >
              <IconCopy />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
