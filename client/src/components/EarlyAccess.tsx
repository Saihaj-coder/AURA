import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, ArrowRight, Lock, Loader2, AlertCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest("POST", "/api/early-access", { email });
      return response;
    },
    onSuccess: () => {
      setIsSubmitted(true);
      setEmail("");
    },
    onError: (error: any) => {
      const message = error?.message || "Something went wrong. Please try again.";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    mutation.mutate(email);
  };

  return (
    <section id="early-access" className="py-16 md:py-24 lg:py-32" data-testid="section-early-access">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <Card className="max-w-3xl mx-auto p-8 md:p-12 lg:p-16 text-center bg-gradient-to-br from-primary/5 via-background to-background border-primary/20">
          {!isSubmitted ? (
            <>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-cta-headline">
                Be Part of the Solution
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
                AURA is coming soon. Join our waitlist to be among the first to use it. Help us build something that matters. 
                Help us create tools that protect real people from real harm. Be part of making the internet more honest.
              </p>

              <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-6" data-testid="form-early-access">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={mutation.isPending}
                    className="flex-1 h-12 text-base"
                    data-testid="input-email"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    disabled={mutation.isPending || !email}
                    className="h-12 px-8 group"
                    data-testid="button-join-waitlist"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Join Waitlist
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </div>
              </form>

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Lock className="w-4 h-4" />
                <span data-testid="text-privacy">We respect your privacy. No spam, ever.</span>
              </div>
            </>
          ) : (
            <div className="py-8" data-testid="container-success">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-display font-bold text-2xl md:text-3xl mb-4" data-testid="text-success-headline">
                You're on the list!
              </h3>
              <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto" data-testid="text-success-message">
                You're on the list. We'll let you know the moment AURA is ready. Thank you for believing in what we're building.
              </p>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
