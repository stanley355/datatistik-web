import { ApiKeyTable, CreateDialog } from "./_components";

export default function Page() {
  return (
    <main className="p-4 w-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
       <h1>API Keys</h1>
        <CreateDialog />
      </div>
      <ApiKeyTable />
    </main>
  );
}
