"use client"

import { cn, formatCustomFrenchDate, formatPrice } from "@/lib/utils"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { TypoH4, TypoMuted } from "@/components/layout/typo"
import { Refill, RefillState, RefillType } from "@/lib/api"
import { Badge } from "@/components/ui/badge"
import { GenericAvatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { apis, QueryTag } from "@/components/providers/base-provider"
import { useCallback } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { refillTypeConfig } from "@/lib/config"

export const RefillUniqCard = ({
  refill,
  staff = false,
}: {
  refill: Refill
  staff?: boolean
}) => {
  const queryClient = useQueryClient()
  const validate = useCallback(
    (state: RefillState) =>
      staff &&
      apis.refills.patchRefillId(
        refill.account_id,
        refill.id,
        state,
        refill.type,
        { withCredentials: true }
      ).then(()=>queryClient.invalidateQueries({ queryKey: [staff ? QueryTag.RefillsGetAll : QueryTag.Refills] })),
    [staff, refill.account_id, refill.id, refill.type, queryClient]
  )
  return (
    <Item variant={"outline"} className="bg-background hover:bg-muted">
      {staff && (
        <ItemMedia>
          <GenericAvatar
            full_name={refill.account_name}
            picture={refill.account_google_picture}
            className="size-10 rounded-lg"
          />
        </ItemMedia>
      )}
      <ItemContent>
        <ItemTitle>
          {!staff && "Recharge du "}
          {formatCustomFrenchDate(refill.issued_at)}
          {staff && " • "}
          {staff && (
            <Badge variant={refillTypeConfig[refill.type].badgeVariant}>
              {refillTypeConfig[refill.type].badgeLabel}
            </Badge>
          )}
          {staff && " • "}
          {staff && (
            <Badge
              variant={
                refill.state === RefillState.Canceled
                  ? "destructive"
                  : "default"
              }
            >
              {refill.state === RefillState.Canceled ? "Annulée" : "Validée"}
            </Badge>
          )}
        </ItemTitle>
        {staff ? (
          <ItemDescription>
            <span>
              Emise par : <b>{refill.issued_by_name}</b>
            </span>
            {refill.state === RefillState.Canceled && (
              <span className="text-destructive">
                {" "}
                • Annulée par : <b>{refill.canceled_by_name}</b>
              </span>
            )}
          </ItemDescription>
        ) : (
          <ItemDescription>
            Paiement par {refillTypeConfig[refill.type].label} •{" "}
            {refill.state === RefillState.Canceled
              ? "Recharge annulée"
              : "Recharge validée"}
          </ItemDescription>
        )}
      </ItemContent>
      <ItemActions className="mx-auto">
        {staff && refill.type !== RefillType.RefillHelloAsso && (
          <Button
            onClick={() => validate(RefillState.Canceled)}
            disabled={refill.state !== RefillState.Valid}
            variant={"destructive"}
          >
            Annuler
          </Button>
        )}
        {staff && refill.type !== RefillType.RefillHelloAsso && (
          <Button
            onClick={() => validate(RefillState.Valid)}
            disabled={refill.state !== RefillState.Canceled}
            variant={"default"}
          >
            Re-valider
          </Button>
        )}
        {staff && refill.type === RefillType.RefillHelloAsso && (
          <TypoMuted>{"Recharge HelloAsso, impossible de l'annuler"}</TypoMuted>
        )}
        <TypoH4
          className={cn(
            refill.state === RefillState.Canceled
              ? "text-destructive line-through"
              : "text-primary",
            "font-bold"
          )}
        >
          {formatPrice(refill.amount, "+")}
        </TypoH4>
      </ItemActions>
    </Item>
  )
}
