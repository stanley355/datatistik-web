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
import { authApi } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

type VerifyCardProps = {
  token: string;
};

export const VerifyCard = ({ token }: VerifyCardProps) => {
  const { data, isLoading } = useQuery({
    queryKey: ["verify-email"],
    queryFn: async () => {
      return await authApi.verifyEmail(token);
    },
  });
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{isLoading ? "Verifying..." : "Verify Email"}</CardTitle>
        {isLoading ? (
          <Skeleton className="w-full h-8" />
        ) : (
          <CardDescription>
            {data?.status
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
