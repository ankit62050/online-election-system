"use client";

// Simple in-memory storage for college-level PBL.
export type Role = "voter" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  voterId: string;
  role: Role;
  failedAttempts?: number;
  isLocked?: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  electionId: string;
  bio: string;
}

export interface Election {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: "upcoming" | "active" | "ended";
  candidates: Candidate[];
}

export interface Vote {
  id: string;
  voterId: string;
  electionId: string;
  candidateId: string;
  timestamp: string;
}

class StorageManager {
  private users: User[] = [
    { id: "u1", name: "Admin User", email: "admin@voterlink.com", voterId: "ADMIN001", role: "admin", failedAttempts: 0, isLocked: false },
    { id: "u2", name: "John Doe", email: "john@voterlink.com", voterId: "VOTER001", role: "voter", failedAttempts: 0, isLocked: false }
  ];
  private elections: Election[] = [
    {
      id: "e1",
      title: "Student Council 2024",
      description: "Annual election to choose the student representatives for the next academic year.",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      status: "active",
      candidates: [
        { id: "c1", name: "Alice Johnson", party: "Unity Party", electionId: "e1", bio: "Passionate about student welfare." },
        { id: "c2", name: "Bob Smith", party: "Action Group", electionId: "e1", bio: "Focused on infrastructure improvements." }
      ]
    }
  ];
  private votes: Vote[] = [];

  constructor() {
    if (typeof window !== "undefined") {
      const savedUsers = localStorage.getItem("voterlink_users");
      const savedElections = localStorage.getItem("voterlink_elections");
      const savedVotes = localStorage.getItem("voterlink_votes");
      
      if (savedUsers) this.users = JSON.parse(savedUsers);
      if (savedElections) this.elections = JSON.parse(savedElections);
      if (savedVotes) this.votes = JSON.parse(savedVotes);
    }
  }

  private save() {
    if (typeof window !== "undefined") {
      localStorage.setItem("voterlink_users", JSON.stringify(this.users));
      localStorage.setItem("voterlink_elections", JSON.stringify(this.elections));
      localStorage.setItem("voterlink_votes", JSON.stringify(this.votes));
    }
  }

  getUsers() { return this.users; }
  getElections() { return this.elections; }
  getVotes() { return this.votes; }

  addUser(user: User) {
    this.users.push({ ...user, failedAttempts: 0, isLocked: false });
    this.save();
  }

  updateUser(id: string, updates: Partial<User>) {
    this.users = this.users.map(u => u.id === id ? { ...u, ...updates } : u);
    this.save();
  }

  addElection(election: Election) {
    this.elections.push(election);
    this.save();
  }

  updateElection(id: string, updates: Partial<Election>) {
    this.elections = this.elections.map(e => e.id === id ? { ...e, ...updates } : e);
    this.save();
  }

  addOrUpdateVote(vote: Vote) {
    const existingIdx = this.votes.findIndex(v => v.voterId === vote.voterId && v.electionId === vote.electionId);
    if (existingIdx > -1) {
      this.votes[existingIdx] = vote;
    } else {
      this.votes.push(vote);
    }
    this.save();
  }

  hasVoted(voterId: string, electionId: string) {
    return this.votes.find(v => v.voterId === voterId && v.electionId === electionId);
  }

  getResults(electionId: string) {
    const electionVotes = this.votes.filter(v => v.electionId === electionId);
    const results: Record<string, number> = {};
    electionVotes.forEach(v => {
      results[v.candidateId] = (results[v.candidateId] || 0) + 1;
    });
    return results;
  }
}

export const db = new StorageManager();