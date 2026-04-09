import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, Shield, MousePointer2, Bug } from "lucide-react";

export default function TestingDocsPage() {
  return (
    <div className="container mx-auto py-12 px-4 space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl font-headline font-bold">Software Testing PBL Documentation</h1>
        <p className="text-muted-foreground text-lg">
          Comprehensive test plan, test cases, and quality assurance artifacts for the VoterLink Online Election System.
        </p>
      </div>

      {/* Test Plan Section */}
      <section className="space-y-6">
        <h2 className="text-3xl font-headline font-bold border-l-4 border-primary pl-4">1. Test Plan</h2>
        <Card>
          <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2 text-primary">
                <CheckCircle2 className="h-5 w-5" /> Objectives
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Verify all functional requirements (Login, Voting, Admin).</li>
                <li>Ensure data integrity (1 User = 1 Vote).</li>
                <li>Test cross-browser compatibility and responsiveness.</li>
                <li>Validate security measures against unauthorized access.</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2 text-secondary">
                <Shield className="h-5 w-5" /> Scope
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Voter module: Registration to Confirmation.</li>
                <li>Admin module: CRUD for elections and results.</li>
                <li>In-scope: UI, Functional, Security Testing.</li>
                <li>Out-scope: Performance testing with 1M+ concurrent users.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Test Cases Table */}
      <section className="space-y-6">
        <h2 className="text-3xl font-headline font-bold border-l-4 border-secondary pl-4">2. Test Cases</h2>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>Test Scenario</TableHead>
                  <TableHead>Input Data</TableHead>
                  <TableHead>Expected Result</TableHead>
                  <TableHead>Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: "TC01", scenario: "Successful Login", input: "Valid Email & VoterID", result: "Redirected to Dashboard", type: "Positive" },
                  { id: "TC02", scenario: "Login with invalid ID", input: "Correct Email, Wrong ID", result: "ErrorMessage displayed", type: "Negative" },
                  { id: "TC03", scenario: "Duplicate Voting Attempt", input: "Already voted user", result: "Vote button disabled", type: "Boundary" },
                  { id: "TC04", scenario: "Empty Registration", input: "Null fields", result: "Validation triggers", type: "Functional" },
                  { id: "TC05", scenario: "Admin Unauthorized access", input: "Voter accessing /admin", result: "Access Denied screen", type: "Security" },
                  { id: "TC06", scenario: "Election Creation", input: "Title, desc, 2 cand.", result: "Saved in DB correctly", type: "Functional" },
                  { id: "TC07", scenario: "Mobile responsiveness", input: "iPhone 12 viewport", result: "Layout stacks correctly", type: "UI" },
                ].map((tc) => (
                  <TableRow key={tc.id}>
                    <TableCell className="font-mono text-xs font-bold">{tc.id}</TableCell>
                    <TableCell>{tc.scenario}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{tc.input}</TableCell>
                    <TableCell className="font-medium">{tc.result}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{tc.type}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      {/* Bugs & Defects */}
      <section className="space-y-6">
        <h2 className="text-3xl font-headline font-bold border-l-4 border-destructive pl-4">3. Sample Bugs / Defects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "ID Mismatch", desc: "Voter ID casing sensitivity (VOTER01 vs voter01) allowing potential dupes.", severity: "High" },
            { title: "Race Condition", desc: "Rapid double-clicking on 'Submit Vote' bypasses client-side disable.", severity: "Critical" },
            { title: "Layout Overflow", desc: "Long election titles break the card header layout on small screens.", severity: "Low" },
            { title: "Session Timeout", desc: "Users not redirected to login after local storage session clear.", severity: "Medium" },
            { title: "Empty Candidates", desc: "Admin can save an election with zero candidates.", severity: "Medium" }
          ].map((bug, idx) => (
            <Card key={idx} className="border-destructive/20 bg-destructive/5">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                   <Bug className="h-5 w-5 text-destructive" />
                   <Badge variant="destructive">{bug.severity}</Badge>
                </div>
                <h4 className="font-bold mb-2">{bug.title}</h4>
                <p className="text-sm text-muted-foreground">{bug.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testing Methodology */}
      <section className="space-y-6">
        <h2 className="text-3xl font-headline font-bold border-l-4 border-indigo-500 pl-4">4. Testing Types</h2>
        <div className="grid md:grid-cols-2 gap-8">
           <div className="space-y-4">
              <div className="flex gap-4 p-4 border rounded-xl bg-white shadow-sm">
                <div className="bg-blue-100 p-3 rounded-lg"><MousePointer2 className="text-blue-600" /></div>
                <div>
                  <h4 className="font-bold">Functional Testing</h4>
                  <p className="text-sm text-muted-foreground">Checking every feature against specified requirements.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 border rounded-xl bg-white shadow-sm">
                <div className="bg-yellow-100 p-3 rounded-lg"><AlertTriangle className="text-yellow-600" /></div>
                <div>
                  <h4 className="font-bold">Boundary Value Testing</h4>
                  <p className="text-sm text-muted-foreground">Testing inputs at the edges (e.g., min/max candidate bio length).</p>
                </div>
              </div>
           </div>
           <div className="space-y-4">
              <div className="flex gap-4 p-4 border rounded-xl bg-white shadow-sm">
                <div className="bg-red-100 p-3 rounded-lg"><Shield className="text-red-600" /></div>
                <div>
                  <h4 className="font-bold">Security Testing</h4>
                  <p className="text-sm text-muted-foreground">Simulating unauthorized access to admin endpoints.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 border rounded-xl bg-white shadow-sm">
                <div className="bg-green-100 p-3 rounded-lg"><CheckCircle2 className="text-green-600" /></div>
                <div>
                  <h4 className="font-bold">UI/UX Testing</h4>
                  <p className="text-sm text-muted-foreground">Verifying color contrast, font readability, and Inter spacing.</p>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Viva Prep */}
      <section className="bg-primary/5 p-8 lg:p-12 rounded-[2rem] border border-primary/10">
        <h2 className="text-3xl font-headline font-bold mb-6">Viva Preparation Guide</h2>
        <div className="space-y-6 max-w-4xl">
           <div className="space-y-2">
             <h4 className="font-bold text-primary">Q: How do you prevent duplicate voting?</h4>
             <p className="text-muted-foreground">A: We implement a check in the database (`db.hasVoted`) that maps unique Voter IDs to Election IDs. If a record exists, the UI disables the vote button and the server-side logic rejects the submission.</p>
           </div>
           <div className="space-y-2">
             <h4 className="font-bold text-primary">Q: Why did you choose 'Inter' font and Deep Blue colors?</h4>
             <p className="text-muted-foreground">A: Inter provides maximum readability for text-heavy election data. Deep Blue creates a sense of stability and institutional trust, which is critical for a voting application.</p>
           </div>
           <div className="space-y-2">
             <h4 className="font-bold text-primary">Q: What is Negative Testing in this context?</h4>
             <p className="text-muted-foreground">A: It involves testing how the system handles invalid data, such as entering a non-existent Voter ID or trying to vote in an 'Ended' election via API manipulation.</p>
           </div>
        </div>
      </section>
    </div>
  );
}