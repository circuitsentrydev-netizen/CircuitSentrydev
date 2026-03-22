import { Link } from "wouter";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8 animate-pulse">
          <Zap className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-6xl font-display font-bold text-white mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Power disconnected. This page cannot be found.</p>
        <Link href="/">
          <Button size="lg">Return to Base</Button>
        </Link>
      </div>
    </div>
  );
}
