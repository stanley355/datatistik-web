"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { authApi } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const formSchema = z.object({
  email: z.email().min(1, "Email can't be empty."),
});

export const ForgotPasswordForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      const passwordReset = await authApi.requestPasswordReset(data.email);
      if (passwordReset?.status) {
        router.push("/auth");
        toast.add({
          title: "Password Reset Request Successful",
          description: "Please check your email for verification.",
        });
        return;
      }

      toast.add({
        title: "Internal Server Error",
        description: "Please try again shortly.",
      });
      return;
    } catch (err) {
      console.error(err);
      toast.add({
        title: "Internal Server Error",
        description: "Please try again shortly.",
      });
      return;
    }
  }
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Email</FieldLabel>
              <Input
                {...field}
                aria-invalid={fieldState.invalid}
                placeholder="xyz@email.com"
                type="email"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Loading..." : "Send Verification Email"}
        </Button>
        <Link
          href="/auth"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Sign In
        </Link>
      </FieldGroup>
    </form>
  );
};
