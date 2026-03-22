import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAdminLogin } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Lock } from "lucide-react";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { login, isAuthenticated, isLoaded } = useAuth();
  const [errorMsg, setErrorMsg] = useState("");

  const { mutate: doLogin, isPending } = useAdminLogin();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  useEffect(() => {
    if (isLoaded && isAuthenticated) {
      setLocation("/admin/dashboard");
    }
  }, [isLoaded, isAuthenticated, setLocation]);

  const onSubmit = (data: LoginFormValues) => {
    setErrorMsg("");
    doLogin(
      { data },
      {
        onSuccess: (res) => {
          login(res.token);
          setLocation("/admin/dashboard");
        },
        onError: (err) => {
          setErrorMsg(err.error || "Invalid credentials");
        }
      }
    );
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <div className="w-full max-w-md glass-panel p-10 rounded-3xl relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-card rounded-2xl flex items-center justify-center border border-border shadow-xl mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white text-center">Admin Portal</h1>
          <p className="text-sm text-muted-foreground mt-2">Secure access for authorized personnel only</p>
        </div>

        {errorMsg && (
          <div className="bg-destructive/20 border border-destructive/50 text-destructive-foreground p-3 rounded-lg text-sm font-medium mb-6 text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Username</label>
            <Input 
              placeholder="Enter admin username" 
              {...form.register("username")} 
              className="bg-card/50"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <Input 
                type="password" 
                placeholder="••••••••" 
                {...form.register("password")} 
                className="pl-11 bg-card/50"
              />
            </div>
          </div>

          <Button type="submit" className="w-full h-12 mt-4" isLoading={isPending}>
            Secure Login
          </Button>
        </form>
      </div>
    </div>
  );
}
