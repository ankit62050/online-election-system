"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db, Election, Candidate, Vote } from "@/lib/store";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Calendar, Users, Award, CheckCircle2, AlertCircle, Edit3 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [elections, setElections] = useState<Election[]>([]);
  const [userVotes, setUserVotes] = useState<Record<string, Vote | undefined>>({});
  const [selectedElection, setSelectedElection] = useState<Election | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login");
        return;
      }
      if (user.role === "admin") {
        router.push("/admin/dashboard");
        return;
      }
      
      const data = db.getElections();
      setElections(data);
      
      const votesMap: Record<string, Vote | undefined> = {};
      data.forEach(e => {
        votesMap[e.id] = db.hasVoted(user.voterId, e.id);
      });
      setUserVotes(votesMap);
    }
  }, [user, router, authLoading]);

  if (authLoading || !user) {
    return <div className="p-20 text-center">Loading...</div>;
  }

  const handleVote = () => {
    if (!selectedElection || !selectedCandidate) return;

    const isModifying = !!userVotes[selectedElection.id];

    db.addOrUpdateVote({
      id: userVotes[selectedElection.id]?.id || Math.random().toString(36).substr(2, 9),
      voterId: user.voterId,
      electionId: selectedElection.id,
      candidateId: selectedCandidate,
      timestamp: new Date().toISOString()
    });

    const updatedVotes = { ...userVotes, [selectedElection.id]: db.hasVoted(user.voterId, selectedElection.id) };
    setUserVotes(updatedVotes);
    setSelectedElection(null);
    setSelectedCandidate(null);
    
    toast({
      title: isModifying ? "Vote modified!" : "Vote cast successfully!",
      description: `Your vote for ${selectedElection.title} has been recorded.`,
    });
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-headline font-bold mb-2">Welcome, {user.name}</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            Voter ID: <Badge variant="secondary" className="font-mono">{user.voterId}</Badge>
          </p>
        </div>
        <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex items-center gap-4">
          <div className="bg-primary text-white p-2 rounded-lg">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Status</p>
            <p className="text-sm font-semibold">Verified & Eligible to Vote</p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Award className="text-secondary" /> Available Elections
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {elections.map((election) => {
          const vote = userVotes[election.id];
          const hasVoted = !!vote;
          const isClosed = election.status !== "active";

          return (
            <Card key={election.id} className={`overflow-hidden transition-all hover:shadow-lg ${hasVoted ? 'bg-muted/30' : ''}`}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant={election.status === "active" ? "default" : "secondary"}>
                    {election.status}
                  </Badge>
                  {hasVoted && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Voted
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{election.title}</CardTitle>
                <CardDescription className="line-clamp-2 min-h-[40px]">{election.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Ends: {new Date(election.endDate).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {election.candidates.length} Candidates
                </div>
              </CardContent>
              <CardFooter className="pt-2">
                <Dialog onOpenChange={(open) => {
                  if (open) {
                    setSelectedElection(election);
                    setSelectedCandidate(vote?.candidateId || null);
                  }
                }}>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full gap-2" 
                      variant={hasVoted ? "outline" : "default"}
                      disabled={isClosed}
                    >
                      {hasVoted ? <><Edit3 className="h-4 w-4" /> Change Vote</> : "Cast Your Vote"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>{election.title}</DialogTitle>
                      <DialogDescription>
                        {hasVoted 
                          ? "You have already voted. You can modify your selection until the deadline." 
                          : "Select your preferred candidate. You can modify your choice until the election ends."}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {election.candidates.map((candidate) => (
                        <div 
                          key={candidate.id}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between hover:border-primary ${
                            selectedCandidate === candidate.id ? "border-primary bg-primary/5" : "border-muted"
                          }`}
                          onClick={() => setSelectedCandidate(candidate.id)}
                        >
                          <div>
                            <p className="font-bold">{candidate.name}</p>
                            <p className="text-xs text-muted-foreground">{candidate.party}</p>
                          </div>
                          {selectedCandidate === candidate.id && <CheckCircle2 className="text-primary" />}
                        </div>
                      ))}
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setSelectedElection(null)}>Cancel</Button>
                      <Button onClick={handleVote} disabled={!selectedCandidate}>
                        {hasVoted ? "Update Vote" : "Confirm Vote"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {elections.length === 0 && (
        <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed">
          <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg font-medium">No elections available at the moment.</p>
          <p className="text-sm text-muted-foreground">Please check back later.</p>
        </div>
      )}
    </div>
  );
}