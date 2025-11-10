import { Card } from "@/components/ui/card";
import { Clock, DollarSign, Shield } from "lucide-react";

export function Solution() {
  const differentiators = [
    {
      icon: Clock,
      title: "Minutes, Not Weeks",
      description: "Traditional verification takes weeks and costs thousands. AURA gives you answers in minutes. The faster you can prove something is fake, the less damage it causes.",
    },
    {
      icon: DollarSign,
      title: "Accessible to Everyone",
      description: "You don't need money. You don't need connections. You don't need to be famous. If you have internet access, you can verify videos. That's how it should be.",
    },
    {
      icon: Shield,
      title: "Built for Real People",
      description: "We're not building for celebrities or corporations. We're building for teachers, students, small business owners, and anyone who needs to protect their reputation without breaking the bank.",
    },
  ];

  return (
    <section id="solution" className="py-16 md:py-24 lg:py-32" data-testid="section-solution">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-solution-headline">
            Why AURA is Different
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-solution-description">
            Video verification shouldn't be complicated. It shouldn't be expensive. It shouldn't be slow. 
            AURA exists to change that. We're making verification fast, affordable, and accessible to everyone who needs it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {differentiators.map((differentiator, index) => {
            const Icon = differentiator.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all duration-300 group"
                data-testid={`card-differentiator-${index}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl md:text-2xl mb-3" data-testid={`text-differentiator-title-${index}`}>
                      {differentiator.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground" data-testid={`text-differentiator-description-${index}`}>
                      {differentiator.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
