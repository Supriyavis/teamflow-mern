import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export const useDashboardStats = () =>
  useQuery({
    queryKey: ["stats", "dashboard"],
    queryFn: () => api.get("/stats/dashboard").then((r) => r.data),
  });

export const useProjectStats = () =>
  useQuery({
    queryKey: ["stats", "projects"],
    queryFn: () => api.get("/stats/projects").then((r) => r.data),
  });
