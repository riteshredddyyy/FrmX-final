import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useBuyerContext } from "@/context/BuyerContext";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { motion } from "framer-motion";
import type { LoginResponse } from "@/types/auth";

export default function SignInPage() {
  const [, navigate] = useLocation();
  const { setUser } = useAuth();
  const { setBuyerType } = useBuyerContext();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Login failed");
      }

      return response.json() as Promise<LoginResponse>;
    },
    onSuccess: (data) => {
      const expiresAt = data.expiresAt || Date.now() + 24 * 60 * 60 * 1000;
      
      // Special handling for bulk buyer test account
      const isBulkBuyer = email.toLowerCase() === "bulkbuyer@frmx.com";
      
      // Set buyer type based on credentials or API response
      if (isBulkBuyer) {
        setBuyerType("bulk");
      } else if (data.buyerType) {
        setBuyerType(data.buyerType === "bulk" ? "bulk" : "retail");
      } else {
        setBuyerType("retail");
      }
      
      setUser({
        id: data.id,
        name: data.name,
        role: data.role,
        buyerType: isBulkBuyer ? "bulk" : (data.buyerType || "retail"),
        token: data.token,
        expiresAt,
      });

      toast({
        title: "Login successful",
        description: `Welcome back, ${data.name}!${isBulkBuyer ? " (Bulk Buyer)" : ""}`,
      });

      // Redirect based on role and buyer type
      if (data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (data.role === "farmer") {
        navigate("/farmer/dashboard");
      } else if (data.role === "buyer") {
        navigate(isBulkBuyer || data.buyerType === "bulk" ? "/bulk" : "/home");
      } else {
        navigate("/home");
      }
    },
    onError: (error) => {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Validation error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    loginMutation.mutate({ email, password });
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-6 py-12 relative bg-white"
    >
      {/* Back to Home link */}
      <a 
        href="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </a>

      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px] relative z-10"
      >
        {/* Glassmorphism Card */}
        <div 
          className="bg-white rounded-2xl shadow-sm border border-slate-200/50 p-10"
          style={{
            boxShadow: '0 8px 32px -4px rgba(0, 0, 0, 0.08)',
          }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <BrandLogo size="xl" clickable={false} />
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-slate-600">
              Sign in to your FrmX account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-lg border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700 font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-lg border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full h-11 rounded-lg font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 transition-all"
                style={{
                  boxShadow: '0 4px 12px -2px rgba(16, 185, 129, 0.3)',
                }}
              >
                {loginMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </motion.div>
          </form>

          {/* Footer Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account?{" "}
              <a
                href="/get-started"
                className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Get Started
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
