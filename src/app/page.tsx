import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, ShieldCheck, Zap, Users, BarChart3, Clock } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-white py-20 lg:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
              <h1 className="text-4xl lg:text-6xl font-headline font-bold leading-tight">
                Secure, Transparent & Reliable Elections.
              </h1>
              <p className="text-lg lg:text-xl text-primary-foreground/80 max-w-lg">
                VoterLink provides a seamless online voting experience for student councils, organizations, and corporate boards with absolute integrity.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" variant="secondary" asChild className="text-primary font-bold">
                  <Link href="/register">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10" asChild>
                  <Link href="/testing-docs">View Testing Docs</Link>
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4 border-t border-white/20">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium">Encrypted Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium">Verified ID</span>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block animate-in fade-in zoom-in duration-700">
              <div className="bg-white/10 backdrop-blur-xl p-4 rounded-3xl border border-white/20 shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/voterlink-hero/800/600"
                  alt="VoterLink Platform Preview"
                  width={800}
                  height={600}
                  className="rounded-2xl shadow-lg"
                  data-ai-hint="digital voting dashboard"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-secondary p-4 rounded-2xl shadow-xl flex items-center gap-3 text-primary animate-bounce">
                <Zap className="h-6 w-6" />
                <span className="font-bold">Real-time Counting</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/10 to-transparent pointer-events-none" />
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4">Why Choose VoterLink?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built with security and simplicity in mind, our platform handles the complexities of election management so you can focus on the results.
          </p>
        </div>
        <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Secure Authentication",
              desc: "Register with unique Voter IDs and secure credentials to ensure one person, one vote.",
              icon: ShieldCheck,
              color: "bg-blue-50 text-blue-600"
            },
            {
              title: "Transparent Results",
              desc: "Admins can monitor statistics in real-time, ensuring absolute transparency throughout the process.",
              icon: BarChart3,
              color: "bg-cyan-50 text-cyan-600"
            },
            {
              title: "Manage Elections",
              desc: "Create and manage multiple elections simultaneously with specific start and end times.",
              icon: Clock,
              color: "bg-indigo-50 text-indigo-600"
            },
            {
              title: "AI Description Tool",
              desc: "Generate professional election descriptions using our integrated GenAI engine.",
              icon: Zap,
              color: "bg-orange-50 text-orange-600"
            },
            {
              title: "User Experience",
              desc: "A clean, responsive interface designed for voters on mobile, tablet, or desktop devices.",
              icon: Users,
              color: "bg-green-50 text-green-600"
            },
            {
              title: "PBL Ready",
              desc: "Designed as a reference for Software Testing students, with complete test case documentation.",
              icon: ClipboardList,
              color: "bg-purple-50 text-purple-600"
            }
          ].map((feature, idx) => (
            <div key={idx} className="p-8 rounded-2xl border bg-card hover:shadow-xl transition-all group border-transparent hover:border-primary/10">
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="bg-primary p-12 lg:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden text-center text-white">
            <h2 className="text-3xl lg:text-5xl font-headline font-bold mb-6 relative z-10">Ready to Host Your Election?</h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto relative z-10">
              Join thousands of users who trust VoterLink for their civic participation needs. Simple to set up, impossible to compromise.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Button size="lg" variant="secondary" asChild className="px-10 h-14 text-lg">
                <Link href="/register">Create Account</Link>
              </Button>
            </div>
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          </div>
        </div>
      </section>
    </div>
  );
}

const ClipboardList = ({ className }: { className?: string }) => (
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
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 12h6" />
    <path d="M9 16h6" />
    <path d="M9 8h6" />
  </svg>
);