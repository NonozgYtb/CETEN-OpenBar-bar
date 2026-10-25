"use client"

import { apis, useCustomQuery, QueryTag } from "./base-provider"
import { keepPreviousData } from "@tanstack/react-query"

export const useSelfRefills = () =>
  useCustomQuery({
    queryKey: [QueryTag.SelfRefills],
    queryFn: () => apis.refills.getSelfRefills(1),
  })

export const usePendingRefills = () =>
  useCustomQuery({
    queryKey: [QueryTag.RemoteRefills],
    queryFn: () => apis.refills.getPendingRemoteRefills(),
  })

export const useRefills = ({
  page = 1,
  limit = 10,
  refetchInterval = 5000,
}: {
  page?: number
  limit?: number
  refetchInterval?: number
}) =>
  useCustomQuery({
    queryKey: [QueryTag.RefillsGetAll],
    queryFn: () => apis.refills.getRefills(page, limit),
    refetchInterval,
    placeholderData: keepPreviousData,
  })
