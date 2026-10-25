"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSelfRefills } from "@/components/providers/refills-provider"
import { RefillUniqCard } from "./refill-uniq-card"

export const RefillCard = () => {
  const refills = useSelfRefills().data?.refills || []
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>{"Recharges :"}</CardTitle>
      </CardHeader>
      <CardContent className={"grid gap-2 md:grid-cols-2"}>
        {refills.length === 0 ? (
          <span className="col-span-full text-center text-sm text-muted-foreground">
            Aucune recharge enregistrée
          </span>
        ) : (
          refills.map((refill) => (
            <RefillUniqCard key={refill.id} refill={refill} />
          ))
        )}
      </CardContent>
    </Card>
  )
}
