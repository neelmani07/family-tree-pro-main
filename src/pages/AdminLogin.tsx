import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, User, Loader2, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { adminLogin } from "@/lib/api/endpoints";
import { useAuth } from "@/store/auth";
import { toast } from "sonner";
import { motion } from "framer-motion";

const schema = z.object({
  username: z.string().trim().min(1, "Username required").max(120),
  password: z.string().min(1, "Password required").max(200),
});
type Form = z.infer<typeof schema>;

const AdminLogin = () => {
  const setToken = useAuth((s) => s.setToken);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<Form>({ resolver: zodResolver(schema) });

  const onSubmit = async (v: Form) => {
    try {
      const res = await adminLogin(v.username, v.password);
      if (!res.accessToken) throw new Error("Invalid response from server");
      setToken(res.accessToken, v.username);
      toast.success("Welcome back");
      navigate("/admin/dashboard");
    } catch (e: any) {
      toast.error(e.message || "Login failed");
    }
  };

  return (
    <section className="min-h-[80vh] grid place-items-center px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Card className="p-8 shadow-elegant">
          <div className="flex flex-col items-center text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-hero shadow-glow">
              <TreePine className="h-7 w-7 text-primary-foreground" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-semibold">Jamsi Family Admin</h1>
            <p className="mt-1 text-sm text-muted-foreground">Manage Jamsi lineage records, relations and tree data.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <Label htmlFor="username">Username</Label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="username" autoComplete="username" className="pl-10" {...register("username")} />
              </div>
              {errors.username && <p className="text-xs text-destructive mt-1">{errors.username.message}</p>}
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" autoComplete="current-password" className="pl-10" {...register("password")} />
              </div>
              {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Signing in…</> : "Sign In"}
            </Button>
          </form>
        </Card>
      </motion.div>
    </section>
  );
};

export default AdminLogin;
