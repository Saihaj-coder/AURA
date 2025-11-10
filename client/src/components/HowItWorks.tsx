import { Card } from "@/components/ui/card";
import { Upload, ScanSearch, FileCheck, Share2 } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: Upload,
      title: "Upload Suspicious Video",
      description: "Drop your video file directly into AURA or paste a link. We work with all the major video formats so compatibility isn't a concern.",
    },
    {
      number: "02",
      icon: ScanSearch,
      title: "AI Analyzes Thousands of Markers",
      description: "Our system examines every frame looking for signs of manipulation. We check how faces move, how light behaves, how sounds sync. We find the clues that reveal fakes.",
    },
    {
      number: "03",
      icon: FileCheck,
      title: "Receive Detailed Report",
      description: "You get a complete breakdown of our findings. See exactly what we analyzed. Understand why we reached our conclusion. Have confidence in the results.",
    },
    {
      number: "04",
      icon: Share2,
      title: "Share Verified Results",
      description: "Download your verification report. Share it with anyone who needs to see it. Use it to clear your name. Use it to protect others from the same fake.",
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30" data-testid="section-how-it-works">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-how-headline">
            How AURA Works
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-how-description">
            Using AURA is straightforward. Four simple steps from upload to proof. 
            Here's exactly what happens when you verify a video with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative" data-testid={`step-container-${index}`}>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-border -translate-x-1/2 z-0">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
                  </div>
                )}
                
                <Card className="p-6 md:p-8 relative z-10 h-full hover-elevate transition-all duration-300">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <span className="font-display font-bold text-5xl text-primary/20" data-testid={`text-step-number-${index}`}>
                        {step.number}
                      </span>
                      <div className="flex items-center justify-center w-12 h-12 rounded-md bg-primary/10">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-3" data-testid={`text-step-title-${index}`}>
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground" data-testid={`text-step-description-${index}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
