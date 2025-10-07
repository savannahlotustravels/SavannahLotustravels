import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Binoculars,
  Camera,
  Compass,
  Mountain,
  Sunset,
  Users,
  X,
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: <Binoculars className="h-8 w-8" />,
      title: "Wildlife Safaris",
      subtitle: "Experience the Big Five up close",
      description:
        "Journey through Tanzania’s vast savannahs to witness lions, elephants, rhinos, and more in their natural habitat. Our guided safaris ensure both safety and excitement.",
      features: ["Game drives", "Professional guides", "All-terrain vehicles"],
      image:
        "https://iso.500px.com/wp-content/uploads/2020/09/Playful-Leopard-Cub-By-Will-Burrard-Lucas.jpeg",
    },
    {
      icon: <Mountain className="h-8 w-8" />,
      title: "Gorilla Trekking",
      subtitle: "Meet gentle giants in Uganda’s wild",
      description:
        "Hike through misty forests and encounter majestic mountain gorillas in their natural sanctuary. Perfect for nature lovers seeking awe-inspiring encounters.",
      features: ["Uganda expeditions", "Small groups", "Conservation focus"],
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnNMV8HZANoXNN30GnsaC3Yrey9dYowAPuiQ&s",
    },
    {
      icon: <Sunset className="h-8 w-8" />,
      title: "Cultural Tours",
      subtitle: "Connect with Africa’s soul",
      description:
        "Immerse yourself in authentic traditions, dances, and cuisines while visiting Maasai villages and other indigenous communities across East Africa.",
      features: ["Maasai villages", "Local artisans", "Traditional ceremonies"],
      image:
        "https://turkanawildlifesafaris.com/wp-content/uploads/2025/02/culture.jpg",
    },
    {
      icon: <Compass className="h-8 w-8" />,
      title: "Adventure Expeditions",
      subtitle: "For the thrill seekers",
      description:
        "Scale Africa’s tallest peaks, explore ancient craters, and embark on daring off-road adventures that test both your endurance and spirit.",
      features: ["Kilimanjaro treks", "Crater tours", "Off-the-beaten-path"],
      image:
        "https://www.heleninwonderlust.co.uk/wp-content/uploads/2016/01/Rock-My-Adventure-Tours-1.jpg",
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Photography Safaris",
      subtitle: "Capture Africa’s golden light",
      description:
        "Perfect for photographers of all levels. We’ll take you to iconic landscapes and wildlife-rich areas during the most photogenic hours of the day.",
      features: ["Professional tips", "Best locations", "Golden hour shoots"],
      image:
        "https://www.lakenakurukenya.com/wp-content/uploads/2023/10/shutterstock_1182620896-750x450.jpg",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Luxury Camping",
      subtitle: "Sleep under a million stars",
      description:
        "Enjoy the beauty of the wild in comfort and elegance. From gourmet dining to cozy tents, experience the wilderness without giving up luxury.",
      features: ["Luxury tents", "Gourmet dining", "Campfire experiences"],
      image:
        "https://cf.bstatic.com/xdata/images/hotel/max1024x768/303270339.jpg?k=d7887bf5d5b5a845f5aa31903f6fda7eeb4ea974e5a44fd43b7a5e84b309f93d&o=&hp=1",
    },
  ];

  const [selected, setSelected] = useState(null);

  return (
    <section id="services" className="py-20 bg-muted/30 relative">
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

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-luxury transition-safari border-border/50 bg-card rounded-2xl"
            >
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
                    <li
                      key={idx}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-safari"
                  onClick={() => setSelected(service)}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popup Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
            <div className="bg-background rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden relative animate-fadeIn">
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-8 space-y-4">
                <h3 className="text-3xl font-bold text-foreground">
                  {selected.title}
                </h3>
                <h4 className="text-lg font-semibold text-accent">
                  {selected.subtitle}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {selected.description}
                </p>
                <ul className="grid grid-cols-2 gap-3 pt-4">
                  {selected.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
