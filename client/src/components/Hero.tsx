import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/Concerned_woman_viewing_phone_94371846.png";

export function Hero() {
  const scrollToEarlyAccess = () => {
    const element = document.getElementById("early-access");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge
            variant="secondary"
            className="backdrop-blur-lg bg-background/40 border-border/50 text-sm font-medium px-4 py-1.5"
            data-testid="badge-yc"
          >
            Applying to Y Combinator
          </Badge>

          <h1
            className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight"
            data-testid="text-hero-headline"
          >
            Defend Truth in the
            <br />
            <span className="text-primary">Age of Deepfakes</span>
          </h1>

          <p
            className="text-base md:text-lg lg:text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-hero-subtitle"
          >
            AURA empowers anyone to verify video authenticity and stand up for the truth.
            Make checking if a video is real as easy as sharing it.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={scrollToEarlyAccess}
              className="group backdrop-blur-lg bg-primary/90 hover:bg-primary min-w-[200px]"
              data-testid="button-request-access"
            >
              Request Early Access
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="backdrop-blur-lg bg-background/40 border-border/50 min-w-[200px]"
              data-testid="button-watch-demo"
            >
              <Play className="w-4 h-4 mr-2" />
              Watch Demo
            </Button>
          </div>

          <div className="pt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span data-testid="text-mission-statement">
              Closing the gap between those who can afford to prove the truth, and those who cannot
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
