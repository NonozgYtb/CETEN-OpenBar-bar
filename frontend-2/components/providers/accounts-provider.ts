"use client"

import { ConnectCard200Response } from "@/lib/api"
import { apis, useCustomQuery, QueryTag } from "./base-provider"

export const useAccount = () =>
  useCustomQuery({
    queryKey: [QueryTag.Account],
    queryFn: () =>
      apis.accounts.getAccount().catch((error) => {
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        if (error.response?.status === 401) window.location.href = "/auth"

        return Promise.reject(error)
      }),
  })

export const useAccountNoError = () =>
  useCustomQuery<ConnectCard200Response|null>({
    queryKey: [QueryTag.Account],
    queryFn: () => apis.accounts.getAccount().catch(() => null as never),
  })

const transformSearch = (search?: string | null):string=>{
  search = search?.trim() || null
  if(typeof search !== "string" || search.length === 0) return ""
  return search
}

export const useAccounts = (page = 1, limit = 10, search?: string | null) =>
  useCustomQuery({
    queryKey: [QueryTag.AccountGetAll, {search: transformSearch(search)}],
    queryFn: () => apis.accounts.getAccounts(page, limit, transformSearch(search)),
    enabled: true,
  })
