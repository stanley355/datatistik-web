"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type TableFeatures } from "./features"
import { AuthType } from "@/lib/types"

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<TableFeatures, Omit<AuthType.ApiKey, "key">>()

export const columns = columnHelper.columns([
  columnHelper.accessor("start", {
    header: "Start",
  }),
  columnHelper.accessor("createdAt", {
    header: "Created",
  }),
  columnHelper.accessor("expiresAt", {
    header: "Expires",
  }),
])
