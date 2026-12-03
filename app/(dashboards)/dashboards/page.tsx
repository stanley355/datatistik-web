
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardAction,
} from "@/components/ui/card";
import { CreateDialog } from "./_components";

export default function Page() {
  return (
    <main className="p-4 w-full">
      <CreateDialog />
    </main>
  );
}
