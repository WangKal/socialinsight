import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function AuthButtons() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/auth");
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <div className="flex gap-2 sm:gap-3 items-center">
      {user ? (
        <>
          {/* Sign Out Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="hidden sm:inline-flex sm:h-10"
          >
            Sign Out
            <LogOut className="w-4 h-4 ml-2" />
          </Button>

          {/* Get Started / Analytics */}
          <Link to="/dashboard">
            <Button size="sm" className="h-9 sm:h-10 px-3 sm:px-4 gap-1.5 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              <span className="sm:hidden">Open</span>
              <span className="hidden sm:inline">Dashboard</span>
              <ArrowRight className="hidden sm:block w-4 h-4" />
            </Button>
          </Link>
        </>
      ) : (
        <>
          {/* Sign In */}
          <Link to="/auth">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex sm:h-10">
              Sign In
            </Button>
          </Link>

          {/* Get Started */}
          <Link to="/auth">
            <Button size="sm" className="h-9 sm:h-10 px-3 sm:px-4 gap-1.5 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              <span className="sm:hidden">Start</span>
              <span className="hidden sm:inline">Get Started</span>
              <ArrowRight className="hidden sm:block w-4 h-4" />
            </Button>
          </Link>
        </>
      )}
    </div>
  );
}
