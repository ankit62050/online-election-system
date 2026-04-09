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
import { UserPlus, Mail, Shield, User } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    voterId: "",
    role: "voter" as "voter" | "admin"
  });
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const newUser = await register(formData.name, formData.email, formData.voterId, formData.role);
      toast({ title: "Account created!", description: "Welcome to VoterLink." });
      
      // Redirect based on role
      if (newUser.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Registration failed", description: "Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container max-w-lg mx-auto py-12 px-4">
      <Card className="shadow-2xl border-secondary/10">
        <CardHeader className="space-y-1 text-center bg-secondary text-primary rounded-t-lg py-8">
          <div className="mx-auto bg-white/40 p-3 rounded-full w-fit mb-4">
            <UserPlus className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline font-bold">Join VoterLink</CardTitle>
          <CardDescription className="text-primary/70">
            Create your unique voter identity
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
             <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4 text-secondary" /> Full Name
              </Label>
              <Input 
                id="name" 
                placeholder="John Doe" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-secondary" /> Email Address
              </Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="voter@example.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voterId" className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-secondary" /> Voter ID
              </Label>
              <Input 
                id="voterId" 
                type="text" 
                placeholder="VOTER-XXXX-XXXX" 
                value={formData.voterId}
                onChange={(e) => setFormData({...formData, voterId: e.target.value})}
                required 
                className="h-12"
              />
            </div>
            
            <div className="space-y-3">
              <Label>Account Role</Label>
              <RadioGroup defaultValue="voter" onValueChange={(v) => setFormData({...formData, role: v as "voter" | "admin"})} className="flex gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="voter" id="r-voter" />
                  <Label htmlFor="r-voter" className="cursor-pointer font-normal">Voter</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="admin" id="r-admin" />
                  <Label htmlFor="r-admin" className="cursor-pointer font-normal">Administrator</Label>
                </div>
              </RadioGroup>
            </div>

            <Button className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90" type="submit" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Register Now"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 pb-8">
          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Log in instead
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
