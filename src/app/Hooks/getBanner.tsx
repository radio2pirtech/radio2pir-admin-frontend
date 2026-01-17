"use client";

import useSWR from "swr";
import { bannerService } from "../services/api/bannerService";

export const useGetBanner = () => {
  const fetcher = () => bannerService.list(); // returns ApiBanner[]

  const { data, error, isLoading, mutate } = useSWR(
    "banners:list",
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    bannersList: data ?? [],   // ✅ ALWAYS ARRAY
    isLoading,
    isError: !!error,
    mutateBanners: mutate,
  };
};
