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
  password: z.string().min(8, "Minimum password is 8 characters"),
  repassword: z.string().min(8, "Minimum password is 8 characters"),
});

export const SignupForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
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
      const signup = await authApi.signUpEmail(data.email, data.password);
      if (signup?.user) {
        router.push("/auth")
        toast.add({ title: "Sign Up Successful", description: "Please check your email for verification."})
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
          {form.formState.isSubmitting ? "Loading..." : "Sign Up"}
        </Button>
        <Link href="/auth" className={cn(buttonVariants({ variant: "outline" }))}>Back to Sign In</Link>
      </FieldGroup>
    </form>
  );
};
