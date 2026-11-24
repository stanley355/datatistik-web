import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction } from "@/components/ui/card"
import { Button, buttonVariants } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "cn"

export default function Page() {
  return (
    <main className="p-4">
      <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
              </CardDescription>
              <CardAction>
                <Link href="/auth/signup" className={cn(buttonVariants({variant: "link"}))}>Sign Up</Link>
              </CardAction>
            </CardHeader>
            <CardContent>
            </CardContent>
          </Card>
    </main>
  )
}
