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
});

export const SigninForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      const signin = await authApi.signInEmail(data.email, data.password);
      if (signin?.code === "INVALID_EMAIL_OR_PASSWORD") {
        toast.add({title: signin.message, description: "Please check your credentials"})
        return;
      }
      if (signin?.code === "EMAIL_NOT_VERIFIED") {
        toast.add({title: signin.message, description: "Please check your email for verification"})
        return;
      }
      if (signin?.user) {
        router.push("/dashboards");
        toast.add({
          title: "Sign In Successful",
          description: `Welcome ${signin.user.email}`,
        });
        return;
      }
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
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor="form-rhf-demo-description">
                  Password
                </FieldLabel>
                <Link
                  href="/auth/forgot"
                  className={cn(buttonVariants({ variant: "link" }), "underline")}
                >
                  Forgot Password
                </Link>
              </div>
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
          {form.formState.isSubmitting ? "Loading..." : "Sign In"}
        </Button>
        <Link
          href="/auth/signup"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          New Sign Up
        </Link>
      </FieldGroup>
    </form>
  );
};
