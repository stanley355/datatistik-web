"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { authHooks } from "@/hooks";

type VerifyCardProps = {
  token: string;
};

export const VerifyCard = ({ token }: VerifyCardProps) => {
  const verifyEmail = useQuery(authHooks.verifyEmailQuery(token));
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{verifyEmail.isLoading ? "Verifying..." : "Verify Email"}</CardTitle>
        {verifyEmail.isLoading ? (
          <Skeleton className="w-full h-8" />
        ) : (
          <CardDescription>
            {verifyEmail.data?.status
              ? "Verify email success, please login to continue."
              : "Verify email failed, please relogin to continue."}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <Link href="/auth" className={cn(buttonVariants({}))}>
          Back to Login
        </Link>
        {/*<SigninForm />*/}
      </CardContent>
    </Card>
  );
};
