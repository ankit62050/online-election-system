"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db, Candidate } from "@/lib/store";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Wand2, Plus, Trash2, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { generateElectionDescription } from "@/ai/flows/admin-election-description-generator";

export default function NewElectionPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    votingPeriod: "From Jan 1 to Jan 31",
    purpose: "To elect a board of directors",
    startDate: "",
    endDate: "",
  });
  
  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: "1", name: "", party: "", bio: "", electionId: "" }
  ]);
  
  const [isGenerating, setIsGenerating] = useState(false);

  if (!user || user.role !== "admin") return <div className="p-20 text-center">Unauthorized</div>;

  const handleGenerateAI = async () => {
    if (!formData.title) {
      toast({ variant: "destructive", title: "Missing Info", description: "Please enter a title first." });
      return;
    }
    
    setIsGenerating(true);
    try {
      const result = await generateElectionDescription({
        electionTitle: formData.title,
        votingPeriod: `${formData.startDate} to ${formData.endDate}` || "Upcoming weeks",
        purpose: formData.purpose
      });
      setFormData({ ...formData, description: result.description });
      toast({ title: "Description Generated!", description: "AI has drafted your election details." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to generate description." });
    } finally {
      setIsGenerating(false);
    }
  };

  const addCandidate = () => {
    setCandidates([...candidates, { 
      id: Math.random().toString(36).substr(2, 9), 
      name: "", 
      party: "", 
      bio: "", 
      electionId: "" 
    }]);
  };

  const removeCandidate = (id: string) => {
    if (candidates.length > 1) {
      setCandidates(candidates.filter(c => c.id !== id));
    }
  };

  const updateCandidate = (id: string, field: keyof Candidate, value: string) => {
    setCandidates(candidates.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newElectionId = Math.random().toString(36).substr(2, 9);
    const finalCandidates = candidates.map(c => ({ ...c, electionId: newElectionId }));
    
    db.addElection({
      id: newElectionId,
      title: formData.title,
      description: formData.description,
      startDate: formData.startDate || new Date().toISOString().split('T')[0],
      endDate: formData.endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: "active",
      candidates: finalCandidates
    });
    
    toast({ title: "Election Created", description: "Your election is now live." });
    router.push("/admin/dashboard");
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <Link href="/admin/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </Link>
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-headline font-bold mb-8">Create New Election</h1>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <Card className="shadow-lg">
            <CardHeader className="bg-primary text-white rounded-t-lg">
              <CardTitle>Election Basic Info</CardTitle>
              <CardDescription className="text-primary-foreground/80">Basic details for the voters.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Election Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g. 2024 Presidential Election" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose (for AI)</Label>
                  <Input 
                    id="purpose" 
                    placeholder="e.g. Elect student representatives" 
                    value={formData.purpose}
                    onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input 
                    id="startDate" 
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input 
                    id="endDate" 
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="description">Election Description</Label>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary hover:bg-primary/10 gap-2"
                    onClick={handleGenerateAI}
                    disabled={isGenerating}
                  >
                    {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                    Generate with AI
                  </Button>
                </div>
                <Textarea 
                  id="description" 
                  rows={4}
                  placeholder="Tell voters what this election is about..." 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader className="bg-secondary text-primary rounded-t-lg">
              <CardTitle className="flex justify-between items-center">
                Candidates
                <Button type="button" size="sm" onClick={addCandidate} className="bg-primary text-white">
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {candidates.map((candidate, idx) => (
                <div key={candidate.id} className="p-4 border rounded-xl relative group">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    className="absolute -top-3 -right-3 h-8 w-8 bg-white border shadow-sm text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeCandidate(candidate.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Candidate Name</Label>
                      <Input 
                        placeholder="Full Name" 
                        value={candidate.name}
                        onChange={(e) => updateCandidate(candidate.id, "name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Party/Group</Label>
                      <Input 
                        placeholder="e.g. Unity Group" 
                        value={candidate.party}
                        onChange={(e) => updateCandidate(candidate.id, "party", e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="ghost" asChild>
              <Link href="/admin/dashboard">Cancel</Link>
            </Button>
            <Button size="lg" className="px-12 bg-primary hover:bg-primary/90">Launch Election</Button>
          </div>
        </form>
      </div>
    </div>
  );
}