import { useQuery } from "@tanstack/react-query";

interface DashboardData {
  totalMembers: number;
  totalInactiveMembers: number;
  monthlyReferrals: number;
  monthlyThanks: number;
}

export function useDashboardData() {
  return useQuery<DashboardData>({
    queryKey: ["dashboard-data"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return {
        totalMembers: 245,
        totalInactiveMembers: 66,
        monthlyReferrals: 87,
        monthlyThanks: 342,
      };
    },
  });
}
