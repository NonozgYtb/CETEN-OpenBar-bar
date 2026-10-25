"use client"

import { InsetLayout } from "@/components/layout/inset-layout"
import { UserContent } from "@/components/pages/comptoir/users/user-table"

export const ComptoirAccounts = () => {
  return (
    <InsetLayout
      pageTitle={"Comptoir • Accounts"}
      className="flex h-full flex-col gap-4 md:gap-6"
    >
      <div className="h-full w-full p-4">
        <UserContent />
      </div>
    </InsetLayout>
  )
}
