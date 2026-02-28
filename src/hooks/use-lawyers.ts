"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  listBarAssociations,
  searchLawyers,
  getLawyerProfile,
  getMyLawyerProfile,
  createLawyerProfile,
  updateLawyerProfile,
  deleteLawyerProfile,
} from "@/lib/supabase/lawyers";
import type { LawyerSearchParams, LawyerProfileCreate } from "@/types";

export function useBarAssociations() {
  return useQuery({
    queryKey: ["bar-associations"],
    queryFn: () => listBarAssociations(),
    staleTime: 60 * 60 * 1000, // 1 hour — static data
  });
}

export function useLawyerSearch(params: LawyerSearchParams) {
  return useQuery({
    queryKey: ["lawyer-search", params],
    queryFn: () => searchLawyers(params),
    placeholderData: keepPreviousData,
  });
}

export function useLawyerProfile(id: string) {
  return useQuery({
    queryKey: ["lawyer-profile", id],
    queryFn: () => getLawyerProfile(id),
    enabled: !!id,
  });
}

export function useMyLawyerProfile() {
  return useQuery({
    queryKey: ["my-lawyer-profile"],
    queryFn: () => getMyLawyerProfile(),
    retry: false,
  });
}

export function useCreateLawyerProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: LawyerProfileCreate) => createLawyerProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-lawyer-profile"] });
      queryClient.invalidateQueries({ queryKey: ["lawyer-search"] });
    },
  });
}

export function useUpdateLawyerProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<LawyerProfileCreate>) =>
      updateLawyerProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-lawyer-profile"] });
      queryClient.invalidateQueries({ queryKey: ["lawyer-search"] });
    },
  });
}

export function useDeleteLawyerProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteLawyerProfile(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-lawyer-profile"] });
      queryClient.invalidateQueries({ queryKey: ["lawyer-search"] });
    },
  });
}
