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

type ResetPasswordFormProps = {
  token: string
}


const formSchema = z.object({
  password: z.string().min(8, "Minimum password is 8 characters"),
  repassword: z.string().min(8, "Minimum password is 8 characters"),
});

export const ResetPasswordForm = ({token}: ResetPasswordFormProps) => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      repassword: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      if (data.password !== data.repassword) {
        toast.add({ title: "Invalid Password", description: "Password must be similar with confirm password." });
        return;
      }
      const reset = await authApi.resetPassword(data.password, token);
      if (reset?.status) {
        router.push("/auth")
        toast.add({ title: "Reset Password Successful", description: "Please login to continue."})
        return;
      }
      if (reset?.message) {
        toast.add({ title: "Reset Password Fail", description: "Expired link, please request forgot password again"})
        return;
      }

      toast.add({ title: "Internal Server Error", description: "Please try again shortly."})
      return;
    } catch (err) {
      console.error(err)
      toast.add({ title: "Internal Server Error", description: "Please try again shortly."})
      return;
    }
  }
  return (
    <form
    onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-description">
                Password
              </FieldLabel>
              <Input
                {...field}
                aria-invalid={fieldState.invalid}
                placeholder="********"
                type="password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="repassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-description">
                Confirm Password
              </FieldLabel>
              <Input
                {...field}
                aria-invalid={fieldState.invalid}
                placeholder="********"
                type="password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Loading..." : "Reset Password"}
        </Button>
        <Link href="/auth" className={cn(buttonVariants({ variant: "outline" }))}>Back to Sign In</Link>
      </FieldGroup>
    </form>
  );
};
