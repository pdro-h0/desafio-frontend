"use client";

import { ChartBarDefault } from "@/components/ui/bar-chart";
import { ChartBarHorizontal } from "@/components/ui/horizontal-bar-char";
import { ChartPieInteractive } from "@/components/ui/pie-chart";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardData } from "@/hooks/useDashboardData";
import AdminHeader from "../components/admin-header";

const DashboardPage = () => {
  const { data: dashboardData, isLoading: isLoadingDashboard } =
    useDashboardData();

  return (
    <>
      {isLoadingDashboard ? (
        <Skeleton className="h-96" />
      ) : (
        <div className="flex flex-col container mx-auto mt-8 px-4">
          <AdminHeader
            route="/admin"
            title="Página de dashboard"
            buttonContent="Área admin"
          />

          <div className="grid md:grid-cols-2 mb-8 items-center gap-4">
            <ChartBarDefault value={dashboardData?.monthlyReferrals || 0} />
            <ChartBarHorizontal value={dashboardData?.monthlyThanks || 0} />
            <ChartPieInteractive
              totalActiveMembers={
                (dashboardData?.totalMembers || 0) -
                (dashboardData?.totalInactiveMembers || 0)
              }
              totalInactiveMembers={dashboardData?.totalInactiveMembers || 0}
            />
          </div>
        </div>
      )}
    </>
  );
};
export default DashboardPage;
