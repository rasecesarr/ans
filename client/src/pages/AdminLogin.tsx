import React, { useState } from "react";
import { useCMS } from "@/contexts/CMSContext";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const AdminLogin: React.FC = () => {
  const { login, isAuthenticated, setAdminMode } = useCMS();
  const [, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // If already authenticated, redirect to home and enable admin mode
  React.useEffect(() => {
    if (isAuthenticated) {
      setAdminMode(true);
      setLocation("/");
    }
  }, [isAuthenticated, setLocation, setAdminMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      toast.error("Por favor ingresa la contraseña");
      return;
    }

    setIsLoading(true);
    const result = await login(password);
    setIsLoading(false);

    if (result.success) {
      toast.success("Bienvenido de nuevo, Administrador");
      setAdminMode(true);
      setLocation("/");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-foam flex items-center justify-center p-4 font-body">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-ocean/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-coral/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
          {/* Header */}
          <div className="bg-ocean p-8 text-center relative">
            <div className="absolute top-4 left-4">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setLocation("/")}
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </div>
            
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20"
            >
              <Lock className="w-8 h-8 text-white" />
            </motion.div>
            
            <h1 className="font-display text-2xl font-bold text-white mb-1">Acceso Administrativo</h1>
            <p className="text-white/60 text-sm">Gestiona el contenido de Radisson Riviera</p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password" title="Contraseña" className="text-slate-600 font-medium">Contraseña de Seguridad</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10 h-12 border-slate-200 focus:ring-coral focus:border-coral rounded-xl transition-all"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-ocean transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                  <ShieldCheck className="w-3 h-3" /> Solo personal autorizado de ANS Surf
                </p>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className={cn(
                  "w-full h-12 bg-coral hover:bg-coral-hover text-white font-display font-bold text-lg rounded-xl shadow-lg shadow-coral/20 transition-all active:scale-[0.98]",
                  isLoading && "opacity-80 pointer-events-none"
                )}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verificando...</span>
                  </div>
                ) : (
                  "Iniciar Sesión"
                )}
              </Button>
            </form>
          </div>

          {/* Footer */}
          <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" />
              Diseño by Pacific Flow
              <span className="w-8 h-[1px] bg-slate-200" />
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
