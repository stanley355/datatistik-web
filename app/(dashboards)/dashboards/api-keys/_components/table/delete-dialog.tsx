import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { apiKeyHooks } from "@/hooks";
import { IconLoader, IconTrash } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cn } from "cn";
import { useRef } from "react";

type DeleteDialogProps = {
  keyId: string;
};

export const DeleteDialog = ({ keyId }: DeleteDialogProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const deleteApiKey = useMutation(apiKeyHooks.deleteApiKeyMutation(keyId));
  const queryClient = useQueryClient();

  return (
    <Dialog>
      <DialogTrigger
        className={cn(buttonVariants({ variant: "destructive", size: "icon" }))}
      >
        <IconTrash />
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Are you gonna miss me?</DialogTitle>
          <DialogDescription>
            This action will remove the key.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-between">
          <DialogClose
            className={cn(buttonVariants({ variant: "secondary" }))}
            ref={closeRef}
          >
            I miss u
          </DialogClose>
          <Button
            disabled={deleteApiKey.isPending}
            onClick={async () => {
              try {
                const d = await deleteApiKey.mutateAsync();
                if (d?.success) {
                  toast.add({
                    title: "API Key deleted",
                    description: "You won't see it again",
                  });
                  queryClient.invalidateQueries({
                    queryKey: apiKeyHooks.listApiKeyQuery({}).queryKey,
                  });
                }
                return;
              } catch (err) {
                console.log(err);
                toast.add({
                  title: "Something went wrong",
                  description: "Please try again",
                });
              } finally {
                closeRef.current?.click();
              }
            }}
          >
            {deleteApiKey.isPending ? (
              <IconLoader className="animate-spin" />
            ) : (
              "I hate u"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
