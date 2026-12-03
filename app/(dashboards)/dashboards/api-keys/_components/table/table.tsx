'use client'

import { useQuery } from "@tanstack/react-query"
import { DataTable } from "./data-table"
import { listApiKeyQuery } from "@/hooks/api-key"
import { columns } from "./columns"

export const ApiKeyTable = () => {
  const {data} = useQuery(listApiKeyQuery({}))
  console.log(data)
  if (!data ) return <></>
  return (
    <DataTable data={data?.apiKeys} columns={columns} />
  )
}
