import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Globe, Heart, Shield, Users, Leaf } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Passion for Africa",
      description: "Deep love and respect for African wildlife, cultures, and landscapes"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Safety First",
      description: "Uncompromising commitment to traveler safety and security"
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainability",
      description: "Eco-friendly practices that protect wildlife and support communities"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Expert Guides",
      description: "Experienced local guides with intimate knowledge of the regions"
    }
  ];

  const stats = [
    { number: "10+", label: "Years Experience" },
    { number: "500+", label: "Happy Travelers" },
    { number: "25+", label: "Destinations" },
    { number: "98%", label: "Satisfaction Rate" }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                About Savannah Lotus
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Born from a passion for Africa's wild beauty, Savannah Lotus bridges 
                Southeast Asian travelers with authentic East African safari experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our journey began with a simple mission: to share the incredible wildlife, 
                diverse cultures, and stunning landscapes of Tanzania, Kenya, Uganda, and beyond 
                with travelers from Malaysia, Singapore, and across Southeast Asia.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We specialize in curating unforgettable safari adventures that combine luxury, 
                authenticity, and responsible tourism. From witnessing the Great Migration 
                in Serengeti to tracking mountain gorillas in Uganda's forests, every journey 
                is crafted with meticulous attention to detail.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <Button size="lg" className="gradient-safari text-primary-foreground">
              Learn More About Us
            </Button>
          </div>

          {/* Values Cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="border-border/50 hover:shadow-safari transition-safari">
                  <CardContent className="p-6">
                    <div className="text-primary mb-4">
                      {value.icon}
                    </div>
                    <h3 className="font-semibold text-card-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Mission Statement */}
            <Card className="gradient-earth text-luxury-foreground border-0">
              <CardContent className="p-8 text-center">
                <Globe className="h-12 w-12 mx-auto mb-4 text-accent" />
                <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
                <p className="leading-relaxed">
                  To create transformative African safari experiences that foster deep 
                  connections with wildlife, cultures, and nature while supporting 
                  conservation and local communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;