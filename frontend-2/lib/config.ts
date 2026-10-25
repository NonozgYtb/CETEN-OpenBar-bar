import { BadgeProps, BadgeVariant } from "@/components/ui/badge"
import { AccountPriceRole, RefillType, TransactionState } from "./api"

export const priceRoleLabels: Record<
  AccountPriceRole,
  { label: string; badgeVariant: BadgeVariant; hidden?: boolean }
> = {
  coutant: {
    label: "Coutant",
    badgeVariant: "destructive",
  },
  staff_bar: {
    label: "Staff Bar",
    badgeVariant: "secondary",
  },
  privilegies: {
    hidden: true,
    label: "Privilegiés",
    badgeVariant: "destructive",
  },
  menu: {
    hidden: true,
    label: "Menu",
    badgeVariant: "outline",
  },
  ceten: {
    label: "CETEN",
    badgeVariant: "default",
  },
  externe: {
    label: "Externe",
    badgeVariant: "outline",
  },
}

export const refillTypeConfig: Record<
  RefillType,
  { label: string; badgeVariant: BadgeVariant; badgeLabel: string }
> = {
  [RefillType.RefillCash]: {
    label: "espèces",
    badgeVariant: "warning",
    badgeLabel: "Espèces",
  },
  [RefillType.RefillCard]: {
    label: "carte bancaire",
    badgeVariant: "outline",
    badgeLabel: "Carte bancaire",
  },
  [RefillType.RefillTransfer]: {
    label: "virement",
    badgeVariant: "destructive",
    badgeLabel: "Virement",
  },
  [RefillType.RefillCheck]: {
    label: "chèque",
    badgeVariant: "destructive",
    badgeLabel: "Chèque",
  },
  [RefillType.RefillHelloAsso]: {
    label: "HelloAsso",
    badgeVariant: "default",
    badgeLabel: "HelloAsso",
  },
  [RefillType.RefillOther]: {
    label: "autre moyen de paiement",
    badgeVariant: "secondary",
    badgeLabel: "Autre",
  },
}

export const transactionStateConfig = {
  cancel: {
    type: TransactionState.TransactionCanceled,
    adjective: "annulée",
    name: "l'annulation",
  },
  finish: {
    type: TransactionState.TransactionFinished,
    adjective: "terminée",
    name: "la finalisation",
  },
  wait: {
    type: TransactionState.TransactionStarted,
    adjective: "remise en attente",
    name: "la remise en attente",
  },
} as const

export const transactionStateBadgeConfig: Record<
  TransactionState,
  {
    label: string
    labelLowerCase: string
    variant: "default" | "destructive" | "secondary" | "outline"
  }
> = {
  started: {
    label: "Envoyée",
    labelLowerCase: "envoyée",
    variant: "default",
  },
  canceled: {
    label: "Annulée",
    labelLowerCase: "annulée",
    variant: "destructive",
  },
  taken_care_of: {
    label: "Prise en charge",
    labelLowerCase: "prise en charge",
    variant: "secondary",
  },
  finished: {
    label: "Terminée",
    labelLowerCase: "terminée",
    variant: "outline",
  },
}

export const transactionStateStaffBadgeConfig: Record<
  TransactionState,
  {
    label: string
    labelLowerCase: string
    variant: BadgeProps["variant"]
  }
> = {
  started: {
    label: "A traiter",
    labelLowerCase: "à traiter",
    variant: "warning",
  },
  canceled: {
    label: "Annulée",
    labelLowerCase: "annulée",
    variant: "destructive",
  },
  taken_care_of: {
    label: "Prise en charge",
    labelLowerCase: "prise en charge",
    variant: "secondary",
  },
  finished: {
    label: "Terminée",
    labelLowerCase: "terminée",
    variant: "default",
  },
}
