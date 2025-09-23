import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Star, Users } from "lucide-react";

const PackagesSection = () => {
  const packages = [
    {
      title: "Classic Serengeti Safari",
      description: "5-day adventure through Tanzania's most famous national park",
      duration: "5 Days / 4 Nights",
      price: "$2,850",
      location: "Serengeti National Park",
      rating: 4.9,
      image: "/api/placeholder/400/250",
      highlights: [
        "Witness the Great Migration",
        "Big Five wildlife encounters", 
        "Luxury tented camp",
        "Professional guide"
      ],
      badge: "Most Popular"
    },
    {
      title: "Kenya-Tanzania Combo",
      description: "Cross-border safari combining Masai Mara and Serengeti",
      duration: "8 Days / 7 Nights", 
      price: "$4,200",
      location: "Kenya & Tanzania",
      rating: 4.8,
      image: "/api/placeholder/400/250",
      highlights: [
        "Masai Mara game drives",
        "Serengeti expedition",
        "Cultural village visits",
        "Hot air balloon ride"
      ],
      badge: "Premium"
    },
    {
      title: "Gorilla Trekking Uganda",
      description: "Ultimate primate experience in Bwindi Impenetrable Forest",
      duration: "4 Days / 3 Nights",
      price: "$3,500", 
      location: "Bwindi, Uganda",
      rating: 4.9,
      image: "/api/placeholder/400/250",
      highlights: [
        "Mountain gorilla encounter",
        "Forest nature walks",
        "Community projects visit",
        "Luxury eco-lodge"
      ],
      badge: "Exclusive"
    },
    {
      title: "Zanzibar Beach Extension",
      description: "Relax on pristine beaches after your safari adventure",
      duration: "3 Days / 2 Nights",
      price: "$1,200",
      location: "Zanzibar Island",
      rating: 4.7,
      image: "/api/placeholder/400/250", 
      highlights: [
        "White sand beaches",
        "Spice plantation tour",
        "Stone Town exploration",
        "Sunset dhow cruise"
      ],
      badge: "Add-on"
    },
    {
      title: "Kilimanjaro Adventure",
      description: "Conquer Africa's highest peak with expert guides",
      duration: "7 Days / 6 Nights",
      price: "$3,800",
      location: "Mount Kilimanjaro",
      rating: 4.8,
      image: "/api/placeholder/400/250",
      highlights: [
        "Machame route ascent",
        "Professional mountain guides", 
        "All camping equipment",
        "Summit certificate"
      ],
      badge: "Challenge"
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
      price: "$1,950",
      location: "Ngorongoro Crater",
      rating: 4.9,
      image: "/api/placeholder/400/250",
      highlights: [
        "Crater floor game drives",
        "Black rhino sightings",
        "Maasai cultural center",
        "Luxury crater lodge"
      ],
      badge: "Nature Wonder"
    }
  ];

  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Safari Packages
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Carefully curated safari experiences designed for adventure seekers, 
            wildlife enthusiasts, and luxury travelers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card key={index} className="group hover:shadow-luxury transition-safari overflow-hidden border-border/50">
              <div className="relative">
                <div className="h-48 bg-muted bg-gradient-sunset"></div>
                {pkg.badge && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                    {pkg.badge}
                  </Badge>
                )}
                <div className="absolute top-4 right-4 flex items-center bg-background/90 backdrop-blur-sm rounded-full px-2 py-1">
                  <Star className="h-4 w-4 text-accent fill-accent mr-1" />
                  <span className="text-sm font-semibold">{pkg.rating}</span>
                </div>
              </div>

              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-safari">
                  {pkg.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {pkg.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {pkg.duration}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {pkg.location}
                  </div>
                </div>

                <div className="space-y-2">
                  {pkg.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {highlight}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-2xl font-bold text-primary">{pkg.price}</div>
                    <div className="text-sm text-muted-foreground">per person</div>
                  </div>
                  <Button className="gradient-safari text-primary-foreground">
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Packages
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;