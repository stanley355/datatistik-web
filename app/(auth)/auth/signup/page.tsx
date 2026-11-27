

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction } from "@/components/ui/card"
import { Button, buttonVariants } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "cn"
import { SignupForm } from "./_components"

export default function Page() {
  return (
    <main className="p-4">
      <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Create account</CardTitle>
              <CardDescription>
                Enter your credential below to create your account
              </CardDescription>
              <CardAction>
                <Link href="/auth/signup" className={cn(buttonVariants({variant: "link"}))}>Sign In</Link>
              </CardAction>
            </CardHeader>
            <CardContent>
              <SignupForm />
            </CardContent>
          </Card>
    </main>
  )
}
