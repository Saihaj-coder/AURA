import { Card } from "@/components/ui/card";
import { Shield, Users, Zap, Target } from "lucide-react";

export function Impact() {
  const values = [
    {
      icon: Shield,
      title: "Protect Your Identity",
      description: "Your reputation matters. Your digital identity matters. When fake videos threaten either one, you need proof. AURA gives you that proof quickly and clearly.",
    },
    {
      icon: Users,
      title: "Empower Everyone",
      description: "Verification shouldn't be a luxury. It should be available to everyone. Teachers, students, small business owners, regular people. That's who we're building for.",
    },
    {
      icon: Zap,
      title: "Fast & Simple",
      description: "Misinformation spreads in seconds. Your defense should be just as fast. Upload, analyze, get results. No complicated processes. No long waits.",
    },
    {
      icon: Target,
      title: "AI-Powered Accuracy",
      description: "Human eyes can be fooled. Our AI analyzes patterns humans can't see. It catches the tiny inconsistencies that reveal manipulation. It finds the truth.",
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32" data-testid="section-impact">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-impact-headline">
            Our Mission: Democratize Truth Verification
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-impact-description">
            Fake videos are getting better. They're getting more common. They're causing more damage. 
            We can't stop people from creating them, but we can make it easier to prove they're fake. 
            That's what AURA does. We're giving everyone the tools to fight back. We're making the internet a little more honest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all duration-300"
                data-testid={`card-value-${index}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-md bg-primary/10">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-3" data-testid={`text-value-title-${index}`}>
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground" data-testid={`text-value-description-${index}`}>
                      {value.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 via-background to-background border-primary/20" data-testid="card-vision">
            <div className="text-center space-y-4">
              <h3 className="font-display font-bold text-2xl md:text-3xl" data-testid="text-vision-headline">
                AURA: Trust what you see. Protect who you are.
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto" data-testid="text-vision-description">
                The problem is real. The damage is real. The need is real. AURA exists to give people a real solution. 
                Not tomorrow. Not when it's convenient. Now. Everyone deserves to protect themselves. Everyone deserves to prove the truth.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
