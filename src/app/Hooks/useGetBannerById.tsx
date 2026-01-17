"use client";

import useSWR from "swr";
import { bannerService } from "../services/api/bannerService";

export const useGetBannerById = (id: string | null) => {
  const fetcher = () => bannerService.details(id!);

  const { data, error, isLoading, mutate } = useSWR(
    id ? `banners:show:${id}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    banner: data,
    isLoading,
    isError: !!error,
    mutateBanner: mutate,
  };
};
