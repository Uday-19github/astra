import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCurrentAdmin } from "@/services/auth.service";

import { staffHome, visibleTo } from '@/lib/staffAccess';

const ProtectedRoute = () => {
  const location = useLocation();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentAdmin,
    retry: false,
    staleTime: 30_000,
    refetchOnWindowFocus: true,
    refetchInterval: 60_000,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-sm font-medium text-slate-600">Checking authentication…</div>
      </div>
    );
  }

  if (isError || !data) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (!visibleTo(data.role, location.pathname)) return <Navigate to={staffHome(data.role)} replace />;
  return <Outlet context={data} />;
};

export default ProtectedRoute;
