"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db, Election, User, Vote } from "@/lib/store";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Settings, 
  BarChart3, 
  PlusCircle, 
  Trophy, 
  Clock, 
  AlertTriangle,
  PlayCircle,
  StopCircle,
  TrendingUp,
  Unlock,
  Lock
} from "lucide-react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [elections, setElections] = useState<Election[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [votes, setVotes] = useState<Vote[]>([]);
  const { toast } = useToast();

  const refreshData = () => {
    setElections(db.getElections());
    setUsers(db.getUsers());
    setVotes(db.getVotes());
  };

  useEffect(() => {
    if (!authLoading && user?.role === "admin") {
      refreshData();
    }
  }, [user, authLoading]);

  if (authLoading || !user) return <div className="p-20 text-center">Loading...</div>;
  if (user.role !== "admin") return <div className="p-20 text-center text-destructive">Unauthorized Access</div>;

  const toggleElectionStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === "active" ? "ended" : "active";
    db.updateElection(id, { status: nextStatus as any });
    refreshData();
  };

  const handleUnlockUser = (voterId: string) => {
    const targetUser = users.find(u => u.voterId === voterId);
    if (targetUser) {
      db.updateUser(targetUser.id, { isLocked: false, failedAttempts: 0 });
      refreshData();
      toast({ title: "User Unlocked", description: `Access restored for ${targetUser.name}.` });
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary flex items-center gap-3">
            <ShieldIcon className="h-10 w-10" /> Admin Command Center
          </h1>
          <p className="text-muted-foreground">Manage elections, candidates, and security policies.</p>
        </div>
        <Button size="lg" asChild className="shadow-lg hover:shadow-primary/20 bg-secondary text-primary font-bold">
          <Link href="/admin/elections/new">
            <PlusCircle className="mr-2 h-5 w-5" /> Create New Election
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <StatsCard title="Total Voters" value={users.filter(u => u.role === "voter").length} icon={Users} color="text-blue-500" />
        <StatsCard title="Active Elections" value={elections.filter(e => e.status === "active").length} icon={Clock} color="text-green-500" />
        <StatsCard title="Votes Cast" value={votes.length} icon={TrendingUp} color="text-secondary" />
        <StatsCard title="System Integrity" value="100%" icon={Settings} color="text-purple-500" />
      </div>

      <Tabs defaultValue="elections" className="space-y-6">
        <TabsList className="bg-white border p-1 rounded-xl w-full md:w-fit grid grid-cols-3 md:flex">
          <TabsTrigger value="elections" className="gap-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Trophy className="h-4 w-4" /> Elections
          </TabsTrigger>
          <TabsTrigger value="results" className="gap-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <BarChart3 className="h-4 w-4" /> Results
          </TabsTrigger>
          <TabsTrigger value="voters" className="gap-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Users className="h-4 w-4" /> Voter Registry
          </TabsTrigger>
        </TabsList>

        <TabsContent value="elections">
          <Card>
            <CardHeader>
              <CardTitle>Election Management</CardTitle>
              <CardDescription>Start, stop or edit ongoing processes.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Election Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Candidates</TableHead>
                    <TableHead>Votes</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {elections.map((election) => (
                    <TableRow key={election.id}>
                      <TableCell className="font-bold">{election.title}</TableCell>
                      <TableCell>
                        <Badge variant={election.status === "active" ? "default" : "secondary"}>
                          {election.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{election.candidates.length}</TableCell>
                      <TableCell>{votes.filter(v => v.electionId === election.id).length}</TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="gap-2"
                          onClick={() => toggleElectionStatus(election.id, election.status)}
                        >
                          {election.status === "active" ? (
                            <><StopCircle className="h-4 w-4 text-destructive" /> Stop</>
                          ) : (
                            <><PlayCircle className="h-4 w-4 text-green-600" /> Start</>
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <div className="grid md:grid-cols-2 gap-8">
            {elections.map((election) => {
              const results = db.getResults(election.id);
              const totalVotes = votes.filter(v => v.electionId === election.id).length;
              
              return (
                <Card key={election.id} className="overflow-hidden">
                  <CardHeader className="bg-muted/30">
                    <CardTitle className="flex justify-between items-center">
                      {election.title}
                      <Badge variant="outline">{totalVotes} Total Votes</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    {election.candidates.map((candidate) => {
                      const count = results[candidate.id] || 0;
                      const percentage = totalVotes > 0 ? (count / totalVotes) * 100 : 0;
                      
                      return (
                        <div key={candidate.id} className="space-y-2">
                          <div className="flex justify-between text-sm font-medium">
                            <span>{candidate.name} ({candidate.party})</span>
                            <span className="text-primary">{count} votes ({percentage.toFixed(1)}%)</span>
                          </div>
                          <Progress value={percentage} className="h-3" />
                        </div>
                      );
                    })}
                    {totalVotes === 0 && (
                      <div className="text-center py-6 text-muted-foreground flex items-center justify-center gap-2">
                        <AlertTriangle className="h-4 w-4" /> No votes cast yet.
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="voters">
           <Card>
            <CardHeader>
              <CardTitle>Registered Voters</CardTitle>
              <CardDescription>Security status and account management.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Voter ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.filter(u => u.role === "voter").map((voter) => (
                    <TableRow key={voter.id}>
                      <TableCell className="font-medium">{voter.name}</TableCell>
                      <TableCell>{voter.email}</TableCell>
                      <TableCell><code className="bg-muted px-1 rounded">{voter.voterId}</code></TableCell>
                      <TableCell>
                        {voter.isLocked ? (
                          <Badge variant="destructive" className="gap-1"><Lock className="h-3 w-3" /> Locked</Badge>
                        ) : (
                          <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">Verified</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {voter.isLocked && (
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            className="gap-2"
                            onClick={() => handleUnlockUser(voter.voterId)}
                          >
                            <Unlock className="h-4 w-4" /> Unlock
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatsCard({ title, value, icon: Icon, color }: any) {
  return (
    <Card className="border-none shadow-md overflow-hidden relative group">
      <CardContent className="p-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
            <p className="text-3xl font-bold font-headline">{value}</p>
          </div>
          <div className={`${color} bg-current/10 p-3 rounded-2xl group-hover:scale-110 transition-transform`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
      <div className={`absolute bottom-0 left-0 h-1 bg-current w-full ${color}`} />
    </Card>
  );
}

const ShieldIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .52-.88l7-4a1 1 0 0 1 .96 0l7 4A1 1 0 0 1 20 6v7z" />
  </svg>
);