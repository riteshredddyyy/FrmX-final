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

export default function GetStartedPage() {
  const [, navigate] = useLocation();
  const { setUser } = useAuth();
  const { setBuyerType } = useBuyerContext();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    buyerType: "" as "retail" | "bulk" | "",
  });

  const signupMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
          role: "buyer", // Default role for public signup
          buyerType: data.buyerType || "retail", // Include buyer type
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Signup failed");
      }

      return response.json() as Promise<LoginResponse>;
    },
    onSuccess: (data) => {
      const expiresAt = data.expiresAt || Date.now() + 24 * 60 * 60 * 1000;
      setUser({
        id: data.id,
        name: data.name,
        role: data.role,
        buyerType: data.buyerType,
        token: data.token,
        expiresAt,
      });

      // Set buyer type in context
      if (data.buyerType) {
        setBuyerType(data.buyerType as "retail" | "bulk");
      }

      toast({
        title: "Account created",
        description: `Welcome to FrmX, ${data.name}!`,
      });

      // Redirect based on role and buyer type
      if (data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (data.role === "farmer") {
        navigate("/farmer/dashboard");
      } else if (data.role === "buyer") {
        navigate(data.buyerType === "bulk" ? "/bulk" : "/home");
      } else {
        navigate("/home");
      }
    },
    onError: (error) => {
      toast({
        title: "Signup failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast({
        title: "Validation error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (!formData.buyerType) {
      toast({
        title: "Validation error",
        description: "Please select a buyer type",
        variant: "destructive",
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Validation error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 6) {
      toast({
        title: "Validation error",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      });
      return;
    }

    signupMutation.mutate(formData);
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
              Create Your Account
            </h1>
            <p className="text-slate-600">
              Join thousands trading on FrmX
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="h-11 rounded-lg border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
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
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="h-11 rounded-lg border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-slate-700 font-medium">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => handleChange("confirmPassword", e.target.value)}
                className="h-11 rounded-lg border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>

            {/* Buyer Type Selection */}
            <div className="space-y-3">
              <Label className="text-slate-700 font-medium">
                Buyer Type
              </Label>
              <div className="space-y-3">
                {/* Retail Buyer Option */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="buyerType"
                    value="retail"
                    checked={formData.buyerType === "retail"}
                    onChange={(e) => handleChange("buyerType", e.target.value)}
                    className="mt-1 h-4 w-4 text-emerald-600 border-slate-300 focus:ring-emerald-500"
                    required
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Retail Buyer</div>
                    <div className="text-sm text-slate-500">
                      For normal buyers purchasing small quantities with a simple checkout.
                    </div>
                  </div>
                </label>

                {/* Bulk Buyer Option */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="buyerType"
                    value="bulk"
                    checked={formData.buyerType === "bulk"}
                    onChange={(e) => handleChange("buyerType", e.target.value)}
                    className="mt-1 h-4 w-4 text-emerald-600 border-slate-300 focus:ring-emerald-500"
                    required
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Bulk Buyer</div>
                    <div className="text-sm text-slate-500">
                      For buyers purchasing large quantities with volume pricing and RFQ tools.
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button
                type="submit"
                disabled={signupMutation.isPending}
                className="w-full h-11 rounded-lg font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 transition-all"
                style={{
                  boxShadow: '0 4px 12px -2px rgba(16, 185, 129, 0.3)',
                }}
              >
                {signupMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </motion.div>
          </form>

          {/* Footer Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{" "}
              <a
                href="/signin"
                className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Sign In
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
