"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserCircle, Mail, Shield, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [voterId, setVoterId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await login(email, voterId);
      if (response.user) {
        toast({ title: "Welcome back!", description: `Logged in as ${response.user.name}.` });
        if (response.user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/dashboard");
        }
      } else {
        setError(response.error || "Login failed. Please try again.");
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Something went wrong." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container max-w-lg mx-auto py-12 px-4">
      <Card className="shadow-2xl border-primary/10">
        <CardHeader className="space-y-1 text-center bg-primary text-white rounded-t-lg py-8">
          <div className="mx-auto bg-white/20 p-3 rounded-full w-fit mb-4">
            <UserCircle className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-3xl font-headline font-bold">Sign In</CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Access your secure voting dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Login Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" /> Email Address
              </Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="voter@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voterId" className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" /> Voter ID
              </Label>
              <Input 
                id="voterId" 
                type="password" 
                placeholder="VOTER-123-456" 
                value={voterId}
                onChange={(e) => setVoterId(e.target.value)}
                required 
                className="h-12"
              />
              <p className="text-[10px] text-muted-foreground pt-1">Try 'VOTER001' or 'ADMIN001' for demo</p>
            </div>
            <Button className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Login to Vote"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 pb-8">
          <div className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/register" className="text-primary font-semibold hover:underline">
              Register here
            </Link>
          </div>
          <div className="bg-accent/50 p-4 rounded-lg text-xs text-accent-foreground border border-accent">
            <p className="font-bold mb-1">Security Note:</p>
            <p>Admin: admin@voterlink.com | ID: ADMIN001</p>
            <p>Voter: john@voterlink.com | ID: VOTER001</p>
            <p className="mt-2 text-[10px] opacity-70">Accounts lock after 3 failed attempts.</p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}