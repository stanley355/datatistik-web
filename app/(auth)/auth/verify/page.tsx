import { VerifyCard } from "./_components";


type PageParams = {
  searchParams: Promise<{ token: string }>;
};

export default async function Page({searchParams}:PageParams) {
  const {token} = await searchParams
  return (
    <main className="p-4">
      <VerifyCard token={token} />
    </main>
  );
}
