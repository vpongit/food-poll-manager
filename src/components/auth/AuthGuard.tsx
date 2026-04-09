import { useIsAuthenticated } from "@azure/msal-react";
import { LoginPage } from "./LoginPage";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const isAuthenticated = useIsAuthenticated();
  return isAuthenticated ? <>{children}</> : <LoginPage />;
}
