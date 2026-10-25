"use client"

import { PaginationComponent } from "@/components/custom/pagination"
import { useRefills } from "@/components/providers/refills-provider"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { RefillUniqCard } from "../../account/refill-uniq-card"

export const RefillList = () => {
  const [page, setPage] = useState(1)
  const refills = useRefills({
    page,
    limit: 10,
  })
  return (
    <div className="relative flex h-full flex-col">
      <div
        className={cn(
          "grid flex-1 gap-4 px-4 pt-4",
          refills.data?.refills.length && "content-start"
        )}
      >
        {refills.data?.refills.length === 0 && (
          <div className="flex items-center justify-center">
            <p className="text-muted-foreground">Aucune refill trouvée</p>
          </div>
        )}
        {refills.data?.refills.map((refill) => (
          <div className="h-auto w-full" key={refill.id}>
            <RefillUniqCard
              staff={true}
              refill={refill}
              /* className={cn(
                "cursor-pointer transition-all ring-inset hover:bg-card-lighter hover:ring-4",
                refill.state === RefillState.Canceled &&
                  "hover:ring-destructive",
                refill.state === RefillState.Valid &&
                  "hover:ring-primary",
              )} */
              /* onClick={() => {
                RefillDialog.call({ refill })
              }} */
            />
          </div>
        ))}
      </div>
      <PaginationComponent
        className="sticky right-0 bottom-0 left-0 bg-background px-4 py-4"
        value={page}
        setValue={setPage}
        outOf={refills?.data?.max_page || 1}
      />
      {/* <RefillDialog /> */}
    </div>
  )
}
