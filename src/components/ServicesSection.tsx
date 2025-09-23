import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Binoculars, Camera, Compass, Mountain, Sunset, Users } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: <Binoculars className="h-8 w-8" />,
      title: "Wildlife Safaris",
      description: "Experience the Big Five in their natural habitat across Tanzania's renowned national parks.",
      features: ["Game drives", "Professional guides", "All-terrain vehicles"]
    },
    {
      icon: <Mountain className="h-8 w-8" />,
      title: "Gorilla Trekking",
      description: "Encounter mountain gorillas in Uganda's pristine forests with expert local guides.",
      features: ["Uganda expeditions", "Small groups", "Conservation focus"]
    },
    {
      icon: <Sunset className="h-8 w-8" />,
      title: "Cultural Tours",
      description: "Immerse yourself in authentic African cultures and traditional communities.",
      features: ["Maasai villages", "Local artisans", "Traditional ceremonies"]
    },
    {
      icon: <Compass className="h-8 w-8" />,
      title: "Adventure Expeditions",
      description: "Climb Kilimanjaro, explore Ngorongoro Crater, and discover hidden gems.",
      features: ["Kilimanjaro treks", "Crater tours", "Off-the-beaten-path"]
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Photography Safaris",
      description: "Capture stunning wildlife and landscapes with specialized photography tours.",
      features: ["Professional tips", "Best locations", "Golden hour shoots"]
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Luxury Camping",
      description: "Sleep under the stars in premium safari camps with world-class amenities.",
      features: ["Luxury tents", "Gourmet dining", "Campfire experiences"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Safari Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From thrilling wildlife encounters to cultural immersions, 
            we offer unforgettable experiences across East Africa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-luxury transition-safari border-border/50 bg-card">
              <CardHeader className="pb-4">
                <div className="text-primary mb-4 group-hover:text-accent transition-safari">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-semibold text-card-foreground">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-safari">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;