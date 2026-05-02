import { Button } from "@/components/ui/button";
import { useAuthContext } from "./AuthProvider";

export function LoginButton() {
  const { isAuthenticated, login, logout, loading } = useAuthContext();

  return (
    <Button 
      variant={isAuthenticated ? "destructive" : "default"} 
      onClick={isAuthenticated ? logout : login}
      disabled={loading}
      className="w-full md:w-auto"
    >
      {loading 
        ? "Loading..." 
        : isAuthenticated 
          ? "Sign Out" 
          : "Sign In with Google"
      }
    </Button>
  );
}