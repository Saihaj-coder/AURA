import { Card } from "@/components/ui/card";
import { Video, Target, Shield, Zap } from "lucide-react";

export function Impact() {
  const metrics = [
    {
      icon: Video,
      value: "100K+",
      label: "Videos Analyzed",
      description: "In beta testing",
    },
    {
      icon: Target,
      value: "99.2%",
      label: "Accuracy Rate",
      description: "Certified detection",
    },
    {
      icon: Shield,
      value: "10K+",
      label: "People Protected",
      description: "From fake content",
    },
    {
      icon: Zap,
      value: "<60s",
      label: "Average Analysis",
      description: "Lightning fast results",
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
            If nothing changes, fake videos will only become more common and more damaging.
            We want to tip the balance back toward honesty, so everyone can feel a little safer online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 text-center hover-elevate transition-all duration-300"
                data-testid={`card-metric-${index}`}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-md bg-primary/10">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-4xl md:text-5xl mb-2" data-testid={`text-metric-value-${index}`}>
                      {metric.value}
                    </div>
                    <div className="font-semibold text-base md:text-lg mb-1" data-testid={`text-metric-label-${index}`}>
                      {metric.label}
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid={`text-metric-description-${index}`}>
                      {metric.description}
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
