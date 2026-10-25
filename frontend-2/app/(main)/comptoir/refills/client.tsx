"use client"

import { InsetLayout } from "@/components/layout/inset-layout"
import { RefillList } from "@/components/pages/comptoir/refills/refill-list"

export const ComptoirRefills = () => {
  return (
    <InsetLayout
      pageTitle={"Comptoir • Refills"}
      className="flex h-full flex-col gap-4 md:gap-6"
    >
      <div className="h-full w-full">
        <RefillList />
      </div>
    </InsetLayout>
  )
}
