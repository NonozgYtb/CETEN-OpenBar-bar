"use client"

import { Badge, BadgeProps } from "@/components/ui/badge"
import { Transaction } from "@/lib/api"
import { transactionStateBadgeConfig, transactionStateStaffBadgeConfig } from "@/lib/config"
import { IconDeviceDesktop, IconWorld } from "@tabler/icons-react"

export const TransactionSupportBadge = ({
  is_remote,
  staff = false,
  ...props
}: {
  is_remote?: boolean
  staff?: boolean
} & Omit<BadgeProps, "variant" | "children">) =>
  is_remote !== undefined && is_remote !== null ? (
    <Badge
      variant={staff ? "outline" : is_remote ? "default" : "secondary"}
      {...props}
    >
      {is_remote ? (
        <IconDeviceDesktop className="size-6" />
      ) : (
        <IconWorld className="size-6" />
      )}
      {is_remote ? "En ligne" : "Sur borne"}
    </Badge>
  ) : null

export const TransactionStateBadge = ({
  state,
  staff = false,
  size = "default",
  ...props
}: {
  state: Transaction["state"]
  staff?: boolean
} & Omit<BadgeProps, "variant" | "children">) => (
  <Badge
    variant={
      (staff ? transactionStateStaffBadgeConfig : transactionStateBadgeConfig)[
        state
      ].variant
    }
    size={size}
    {...props}
  >
    {(size === "big" ? "Commande " : "") +
      (staff ? transactionStateStaffBadgeConfig : transactionStateBadgeConfig)[
        state
      ][size === "big" ? "labelLowerCase" : "label"]}
  </Badge>
)
