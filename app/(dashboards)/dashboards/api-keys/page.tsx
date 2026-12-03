import { ApiKeyTable, CreateDialog } from "./_components";

export default function Page() {
  return (
    <main className="p-4 w-full flex flex-col gap-4">
      <CreateDialog />
      <ApiKeyTable />
    </main>
  );
}
