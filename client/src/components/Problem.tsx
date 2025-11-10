import { Card } from "@/components/ui/card";
import { AlertCircle, Users, TrendingUp, AlertTriangle } from "lucide-react";

export function Problem() {
  const stats = [
    {
      icon: TrendingUp,
      value: "500%",
      label: "Increase in deepfakes since 2019",
      description: "Fake videos are spreading faster than ever",
    },
    {
      icon: Users,
      value: "96%",
      label: "Of deepfakes target regular people",
      description: "Not just celebrities, anyone can be a victim",
    },
    {
      icon: AlertTriangle,
      value: "$0",
      label: "Cost to create a deepfake",
      description: "Free tools make it accessible to anyone",
    },
    {
      icon: AlertCircle,
      value: "Hours",
      label: "Time to ruin a reputation",
      description: "Damage spreads before truth can catch up",
    },
  ];

  return (
    <section id="problem" className="py-16 md:py-24 lg:py-32 bg-muted/30" data-testid="section-problem">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-problem-headline">
            The Deepfake Crisis is Real
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-problem-description">
            Every day, fake videos surface online causing real harm. They ruin reputations, fuel harassment,
            and put innocent people in situations they never made. As these videos get harder to spot,
            the question becomes: what happens to someone who doesn't have the money or connections
            to set the record straight?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all duration-300"
                data-testid={`card-stat-${index}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-3xl md:text-4xl mb-2" data-testid={`text-stat-value-${index}`}>
                      {stat.value}
                    </div>
                    <div className="font-semibold text-sm md:text-base mb-1" data-testid={`text-stat-label-${index}`}>
                      {stat.label}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-stat-description-${index}`}>
                      {stat.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-8 md:p-12 bg-card border-l-4 border-l-primary" data-testid="card-quote">
          <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-center">
            "Right now, there isn't a simple way for most people to prove a video is fake,
            and that gap can ruin lives—especially for those who are already most vulnerable."
          </blockquote>
        </Card>
      </div>
    </section>
  );
}
