"use client"

import { PaginationState, useTable } from "@tanstack/react-table"
import { setBy } from "@tanstack/form-core"
import { useState } from "react"
import { cols } from "./user-table.columns"
import { Account, Item } from "@/lib/api"
import { IconX } from "@tabler/icons-react"
import { Label } from "@/components/ui/label"
import { useDebounce } from "use-debounce"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { useQueryClient } from "@tanstack/react-query"
import { apis } from "@/components/providers/base-provider"
import { TableRender } from "@/components/layout/table-render"
import { features } from "@/components/layout/table-features"
import { _Change, OnSave } from "@/components/custom/comptoir/table.form"
import { useAccounts } from "@/components/providers/accounts-provider"

const pageSize = 8

export function UserContent() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize,
  })
  const [nameFilter, setNameFilter] = useState<string | null>(null)
  const [nameDebounce] = useDebounce(nameFilter, 250)
  const qc = useQueryClient()
  const dta = useAccounts(
    pagination.pageIndex,
    pageSize,
    nameDebounce
  )
  const data = dta.data
  const onSave: OnSave<Account> = async ({ id, row, ...props }) => {
    const changes: _Change<Account>[] =
      "changes" in props
        ? Array.isArray(props.changes)
          ? props.changes
          : [props.changes]
        : []
    console.log("onSave called with:", id, changes)
    // mutate the item in the cache
    const value = changes.reduce(
      (acc, change) => setBy(acc, change.field, change.value),
      "rawChanges" in props ? { ...row, ...props.rawChanges } : row
    )
    apis.accounts.patchAccountId(id, value).then((f) => {
      qc.setQueryData(dta.key, (oldData: typeof dta.data) => ({
        ...oldData,
        accounts: oldData?.accounts.map((item) =>
          item.id === id ? f.data : item
        ),
      }))
    })
    /* apis.items.patchItem(row.category_id, id, value).then((f) => {
      qc.setQueryData(dta.key, (oldData: typeof dta.data) => ({
        ...oldData,
        items: oldData?.accounts.map((item) =>
          item.id === id ? f.data : item
        ),
      }))
    }) */
  }

  const columns = cols(onSave)

  const table = useTable({
    features,
    data: data?.accounts || [],
    rowCount: data?.max_page || 1,
    onPaginationChange: setPagination,
    manualPagination: true,
    columns,
    state: {
      pagination,
    },
    meta: {
      updateRow: (itemId: string, updatedValues: Partial<Item>) => {
        console.log("updateRow called with:", itemId, updatedValues)
        if (Date.now() < 0) onSave(void 0 as never)
      },
    },
    getRowId: (r) => r.id,
  })

  return (
    <>
      {/* Filtres : categories, etat, fournisseur, nom */}
      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2 md:items-center">
        <div className="flex items-center gap-2">
          <Label htmlFor="name">Par nom :</Label>
          <InputGroup className="w-auto">
            <InputGroupInput
              name="name"
              value={nameFilter ?? ""}
              onChange={(e) => setNameFilter(e.target.value || null)}
              placeholder="Rechercher ..."
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                disabled={!nameFilter}
                onClick={() => setNameFilter(null)}
                variant="ghost"
                size="icon-xs"
              >
                <IconX className="pointer-events-none" />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </div>
      <TableRender
        table={table}
        pagination={pagination}
        columns={columns}
        setPagination={setPagination}
        max_page={data?.max_page || 1}
      />
    </>
  )
}
