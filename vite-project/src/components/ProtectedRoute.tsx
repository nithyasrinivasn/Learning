// import { Navigate } from "react-router-dom";
// import type { ReactNode } from "react";   
// import { useAppSelector } from "../hooks/useAppSelector";

// export default function ProtectedRoute({ children }: { children: ReactNode }) {
//   const user = useAppSelector((state) => state.user);

//   if (!user.email) return <Navigate to="/login" replace />;

//   return <>{children}</>;
// }

import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAppSelector } from "../hooks/useAppSelector";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const user = useAppSelector((state) => state.user);

  if (!user || !user.email) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
