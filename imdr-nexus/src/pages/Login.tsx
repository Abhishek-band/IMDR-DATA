import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Login = () => {
  const navigate = useNavigate();
  const [activePortal, setActivePortal] = useState<"student" | "faculty">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showVerified, setShowVerified] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    // Show verified checkmark when user types a valid email format
    if (value.includes("@") && value.includes(".")) {
      setShowVerified(true);
    } else {
      setShowVerified(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    // Navigate based on portal selection
    if (activePortal === "student") {
      navigate("/student");
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-background flex items-center justify-center p-4">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] rounded-full opacity-20 blur-3xl animate-gradient-shift"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md animate-scale-in">
        <div className="glass-effect rounded-2xl p-8 shadow-2xl">
          {/* Logo & Title */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold mb-2">
              IMDR <span className="text-primary">Nexus</span>
            </h1>
            <p className="text-muted-foreground text-sm">
              Institute of Management Development & Research
            </p>
          </div>

          {/* Portal Toggle */}
          <div className="flex gap-2 p-1 bg-muted/50 rounded-xl mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <button
              onClick={() => setActivePortal("student")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                activePortal === "student"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Student Portal
            </button>
            <button
              onClick={() => setActivePortal("faculty")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                activePortal === "faculty"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Faculty & Admin
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Institute Email
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="your.name@imdr.edu"
                  value={email}
                  onChange={handleEmailChange}
                  className="pr-10 bg-muted/30 border-border/50 focus:border-primary transition-all input-glow"
                  required
                />
                {showVerified && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 animate-scale-in">
                    <div className="bg-green-500 rounded-full p-1">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-muted/30 border-border/50 focus:border-primary transition-all input-glow"
                required
              />
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all glow-effect"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login into Nexus"
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border/30 text-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <p className="text-xs text-muted-foreground">
              Powered by <span className="text-primary font-medium">Agentic AI</span> | IMDR Pune
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

