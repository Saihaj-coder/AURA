import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Linkedin } from "lucide-react";
import saihajImage from "@assets/generated_images/Saihajpreet_Singh_professional_headshot_cf9727a8.png";
import suzaneImage from "@assets/generated_images/Suzane_Fernandes_professional_headshot_ab4432f5.png";

export function Founders() {
  const founders = [
    {
      name: "Saihajpreet Singh",
      title: "Co-founder & CEO",
      image: saihajImage,
      bio: "Previously worked on AI safety and verification systems. Passionate about using technology to protect vulnerable communities from digital harm.",
      linkedin: "#",
    },
    {
      name: "Suzane Fernandes",
      title: "Co-founder & CTO",
      image: suzaneImage,
      bio: "ML engineer with expertise in computer vision and deepfake detection. Committed to making advanced AI accessible to everyone who needs it.",
      linkedin: "#",
    },
  ];

  return (
    <section id="founders" className="py-16 md:py-24 lg:py-32 bg-muted/30" data-testid="section-founders">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6" data-testid="text-founders-headline">
            The Team Behind AURA
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-founders-description">
            We're building AURA to close the gap between those who can afford to prove the truth and those who cannot.
            Our mission is to make video verification accessible to everyone, regardless of their resources or connections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {founders.map((founder, index) => (
            <Card
              key={index}
              className="p-8 md:p-10 hover-elevate transition-all duration-300"
              data-testid={`card-founder-${index}`}
            >
              <div className="flex flex-col items-center text-center gap-6">
                <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-primary/10">
                  <AvatarImage src={founder.image} alt={founder.name} />
                  <AvatarFallback className="text-2xl font-semibold">
                    {founder.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <h3 className="font-display font-bold text-2xl mb-1" data-testid={`text-founder-name-${index}`}>
                    {founder.name}
                  </h3>
                  <p className="text-primary font-medium mb-4" data-testid={`text-founder-title-${index}`}>
                    {founder.title}
                  </p>
                  <p className="text-sm md:text-base leading-relaxed text-muted-foreground mb-6" data-testid={`text-founder-bio-${index}`}>
                    {founder.bio}
                  </p>
                  
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors hover-elevate rounded-md px-4 py-2"
                    data-testid={`link-founder-linkedin-${index}`}
                  >
                    <Linkedin className="w-4 h-4" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
