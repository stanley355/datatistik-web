"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type TableFeatures } from "./features"
import { AuthType } from "@/lib/types"
import { DeleteDialog } from "./delete-dialog"

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<TableFeatures, Omit<AuthType.ApiKey, "key">>()

export const columns = columnHelper.columns([
  columnHelper.accessor("start", {
    header: "Prefix",
  }),
  columnHelper.accessor("createdAt", {
    header: "Created",
    cell: (c) => <>{new Date(c.getValue()).toLocaleString("id-ID")}</>
  }),
  columnHelper.accessor("expiresAt", {
    header: "Expires",
    cell: (c) => <>{new Date(c.getValue()).toLocaleString("id-ID")}</>
  }),
  columnHelper.accessor("enabled", {
    header: "",
    cell: (c) => <DeleteDialog keyId={c.row.original.id} />
  }),
])
