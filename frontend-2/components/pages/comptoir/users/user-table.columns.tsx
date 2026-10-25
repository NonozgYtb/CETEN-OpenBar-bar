"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { createColumnHelper } from "@tanstack/react-table"
import { Account } from "@/lib/api"
import { DataTableFeatures } from "@/components/layout/table-features"
import { cn, formatPrice } from "@/lib/utils"
import { IconStar, IconStarFilled } from "@tabler/icons-react"
import {
  AutoSaveCell,
  baseSaveRing,
  OnSave,
} from "@/components/custom/comptoir/table.form"
import { Input } from "@/components/ui/input"
import z from "zod"

const columnHelper = createColumnHelper<DataTableFeatures, Account>()

const columns = (
  e: (Parameters<typeof columnHelper.columns>[0][number] | false | null)[]
) => columnHelper.columns(e.filter((f) => f !== false && f !== null))

export const cols = (
  onSave: OnSave<Account>
): ColumnDef<DataTableFeatures, Account>[] =>
  columns([
    /* columnHelper.accessor("first_name", {
      header: "Nom",
      cell(props) {
        const fullName = getFullName(props.row.original)
        if (!fullName) {
          return <b className="text-destructive">Aucun nom</b>
        }
        return <b>{fullName}</b>
      },
    }), */
    columnHelper.accessor("last_name", {
      header: "Nom de famille",
      cell(props) {
        return (
          <AutoSaveCell
            showError
            schema={z
              .string()
              .trim()
              .min(1, "Le nom de famille est requis")
              .max(60, "Le nom de famille est trop long")}
            render={(value, onChange, onBlur, status) => (
              <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                className={cn(
                  baseSaveRing[status],
                  !value && "bg-destructive/10 placeholder:text-destructive"
                )}
                placeholder="Aucun nom de famille"
              />
            )}
            cell={props}
            onSave={onSave}
          />
        )
      },
    }),
    columnHelper.accessor("first_name", {
      header: "Prénom",
      cell(props) {
        return (
          <AutoSaveCell
            showError
            schema={z
              .string()
              .trim()
              .min(1, "Le prénom est requis")
              .max(60, "Le prénom est trop long")}
            render={(value, onChange, onBlur, status) => (
              <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                className={cn(
                  baseSaveRing[status],
                  !value && "bg-destructive/10 placeholder:text-destructive"
                )}
                placeholder="Aucun prénom"
              />
            )}
            cell={props}
            onSave={onSave}
          />
        )
      },
    }),
    columnHelper.accessor("nickname", {
      header: "Surnom",
      cell(props) {
        return (
          <AutoSaveCell
            showError
            schema={z
              .string()
              .trim()
              .max(60, "Le surnom est trop long")
              .nullable()}
            render={(value, onChange, onBlur, status) => (
              <Input
                value={value || ""}
                onChange={(e) => onChange(e.target.value.trim() || "")}
                onBlur={onBlur}
                className={cn(baseSaveRing[status])}
                placeholder="Aucun surnom"
              />
            )}
            cell={props}
            onSave={onSave}
          />
        )
      },
    }),
    columnHelper.accessor("email_address", {
      header: "Email",
      cell(props) {
        return (
          <AutoSaveCell
            showError
            schema={z.email({ message: "Email invalide" })}
            render={(value, onChange, onBlur, status) => (
              <Input
                value={value || ""}
                onChange={(e) => onChange(e.target.value.trim() || "")}
                onBlur={onBlur}
                className={cn(
                  baseSaveRing[status],
                  !value && "bg-destructive/10 placeholder:text-destructive"
                )}
                placeholder="Aucun email"
              />
            )}
            cell={props}
            onSave={onSave}
          />
        )
      },
    }),
    columnHelper.accessor("balance", {
      header: "Solde",
      cell: (props) => formatPrice(props.getValue()),
      meta: {
        tableCellClassName: "text-center",
      },
    }),
    columnHelper.accessor("points", {
      header: "Etoiles",
      cell(props) {
        const value = props.getValue()
        const Icon = value > 0 ? IconStarFilled : IconStar
        return (
          <span className={cn(value > 0 ? "" : "text-muted-foreground")}>
            {value ?? "0"}
            <Icon className="mb-px ml-1 inline size-4" />
          </span>
        )
      },
      meta: {
        tableCellClassName: "text-center",
      },
    }),
  ])
