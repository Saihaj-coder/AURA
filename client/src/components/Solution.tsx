import { Card } from "@/components/ui/card";
import { Upload, Cpu, CheckCircle2 } from "lucide-react";

export function Solution() {
  const capabilities = [
    {
      icon: Upload,
      title: "Upload & Analyze",
      description: "Simply upload any suspicious video. Our platform accepts all major video formats and processes them in seconds.",
    },
    {
      icon: Cpu,
      title: "AI-Powered Detection",
      description: "Advanced machine learning algorithms analyze thousands of markers, inconsistencies, and digital artifacts that humans can't detect.",
    },
    {
      icon: CheckCircle2,
      title: "Instant Verification",
      description: "Get a detailed authenticity report with confidence scores, evidence highlights, and shareable proof to protect yourself.",
    },
  ];

  return (
    <section id="solution" className="py-16 md:py-24 lg:py-32" data-testid="section-solution">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-solution-headline">
            Verification Made Simple
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-solution-description">
            AURA exists to close the gap. Our goal is to make it just as easy for someone to verify a video
            as it is to spread one. We're building a tool that empowers anyone to check authenticity and
            stand up for the truth on their own—no expensive help required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all duration-300 group"
                data-testid={`card-capability-${index}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl md:text-2xl mb-3" data-testid={`text-capability-title-${index}`}>
                      {capability.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground" data-testid={`text-capability-description-${index}`}>
                      {capability.description}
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
