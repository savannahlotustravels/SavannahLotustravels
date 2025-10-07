import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Star } from "lucide-react";

const PackagesSection = () => {
  const [showAll, setShowAll] = useState(false);
  const whatsappLink = "https://wa.me/601162454385";
  const packages = [
    {
      title: "Classic Serengeti Safari",
      description: "5-day adventure through Tanzania's most famous national park",
      duration: "5 Days / 4 Nights",
      location: "Serengeti National Park",
      rating: 4.9,
      image: "https://serengetinationalparksafaris.com/wp-content/uploads/2022/11/210129_5ff4834f8a750-750x450.jpg",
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
      location: "Kenya & Tanzania",
      rating: 4.8,
      image: "https://whileinafrica.com/wp-content/uploads/2019/05/Why-Kenya-1.jpg",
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
      location: "Bwindi, Uganda",
      rating: 4.9,
      image: "https://www.andbeyond.com/wp-content/uploads/sites/5/gorilla-tracking-uganda.jpg",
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
      location: "Zanzibar Island",
      rating: 4.7,
      image: "https://images1.bovpg.net/r/back/uk/sale/d86a26f5b51ad8.jpg",
      highlights: [
        "White sand beaches",
        "Spice plantation tour",
        "Stone Town exploration",
        "Sunset dhow cruise"
      ],
      badge: "Add-on"
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
      location: "Ngorongoro Crater",
      rating: 4.9,
      image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/11/da/4d/ad.jpg",
      highlights: [
        "Crater floor game drives",
        "Black rhino sightings",
        "Maasai cultural center",
        "Luxury crater lodge"
      ],
      badge: "Nature Wonder"
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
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
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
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
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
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
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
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
    },
    {
      title: "Ngorongoro Crater Safari",
      description: "Explore the world's largest inactive volcanic caldera",
      duration: "3 Days / 2 Nights",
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
    },
    
    
    
    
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

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.slice(0, 3).map((pkg, index) => (
            <Card
              key={index}
              className="group hover:shadow-luxury transition-safari overflow-hidden border-border/50"
            >
              <div className="relative">
  <img
    src={pkg.image}
    alt={pkg.title}
    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
  />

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
                    <div
                      key={idx}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {highlight}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    onClick={() => window.open(whatsappLink, "_blank")}
                    className="gradient-safari text-primary-foreground"
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll(true)}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All Packages
          </Button>
        </div>

        {/* Popup Modal */}
        {showAll && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-background p-6 rounded-2xl shadow-lg max-w-5xl w-full mx-4 relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3"
                onClick={() => setShowAll(false)}
              >
                ✕
              </Button>
              <h3 className="text-2xl font-bold mb-6 text-center text-foreground">
                All Safari Packages
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[70vh] overflow-y-auto pr-2">
                {packages.map((pkg, index) => (
  <Card
    key={index}
    className="hover:shadow-md border-border/40 transition overflow-hidden"
  >
    <div className="relative">
      <img
        src={pkg.image}
        alt={pkg.title}
        className="h-40 w-full object-cover"
      />
      {pkg.badge && (
        <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
          {pkg.badge}
        </Badge>
      )}
    </div>

    <CardHeader>
      <CardTitle>{pkg.title}</CardTitle>
      <CardDescription>{pkg.description}</CardDescription>
    </CardHeader>

    <CardContent>
      <div className="text-sm text-muted-foreground mb-2 flex items-center">
        <Calendar className="h-4 w-4 mr-2" />
        {pkg.duration}
      </div>
      <div className="text-sm text-muted-foreground mb-2 flex items-center">
        <MapPin className="h-4 w-4 mr-2" />
        {pkg.location}
      </div>

      <Button
        onClick={() => window.open(whatsappLink, "_blank")}
        className="gradient-safari text-primary-foreground mt-4"
      >
        Book Now
      </Button>
    </CardContent>
  </Card>
))}

              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PackagesSection;
