import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Award,
  Globe,
  Heart,
  Shield,
  Users,
  Leaf,
  Star,
  Map,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const AboutSection = () => {
  const [showMore, setShowMore] = useState(false);

  const values = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Expert Guides",
      description:
        "Experienced local guides with deep regional knowledge and passion for nature.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Reasonable Prices",
      description:
        "We ensure transparent pricing without compromising quality or experience.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Lifetime Experiences",
      description:
        "Unforgettable moments that connect you to the heart of Africa’s wild beauty.",
    },
    {
      icon: <Map className="h-6 w-6" />,
      title: "Tailored Trips",
      description:
        "Every journey is customized to suit your preferences, comfort, and adventure level.",
    },
  ];

  const stats = [
    { number: "2+", label: "Years Experience" },
    { number: "250+", label: "Happy Travelers" },
    { number: "10+", label: "Destinations" },
    { number: "98%", label: "Satisfaction Rate" },
  ];

  const testimonials = [
    {
      name: "Emily Tan",
      country: "Singapore",
      feedback:
        "Savannah Lotus made our Tanzania safari absolutely unforgettable! The guides were incredibly knowledgeable, and every moment felt carefully planned.",
      rating: 5,
    },
    {
      name: "Ahmad Rizal",
      country: "Malaysia",
      feedback:
        "From booking to the trip itself, everything was seamless. The team provided exceptional service, and the wildlife experience was beyond words!",
      rating: 5,
    },
    {
      name: "Sarah Lee",
      country: "Hong Kong",
      feedback:
        "We loved how personalized our itinerary was. It truly felt like a trip crafted just for us — luxurious yet adventurous!",
      rating: 4,
    },
  ];

  const partners = [
    { name: "Beyond the Plains", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV9uGn1fBTJxOY9TS4qbb4RMv6PcVxe3LGFg&s" },
    { name: "Explore Kenya", logo: "https://media.licdn.com/dms/image/v2/D4D0BAQFIcQ9jRvyX7w/company-logo_200_200/company-logo_200_200/0/1710301255219/explorer_kenya_tours__travel_logo?e=2147483647&v=beta&t=rQ6dP2qaHOfdnRv24xkecgEk7IDA04141Fl5lxEgk7I" },
    { name: "Leopard Tours", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3aMWgcUV-M9yx9CXUCfJbMAgZV8gASUq4IQ&s" },
    { name: "Savannah Journeys", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtRNhmfhQbx8kdI7DD1J-906TTnqVvOG2AkQ&s" },
    { name: "Wildlife Adventures", logo: "https://img.freepik.com/premium-vector/wildlife-adventure-logo_71835-80.jpg" },
  ];

  // Auto-scroll for partners carousel
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % partners.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [partners.length]);

  return (
    <section id="about" className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                About Savannah Lotus
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Our journey began with a simple mission: to share the incredible
                wildlife, diverse cultures, and stunning landscapes of Tanzania,
                Kenya, Uganda, and beyond with travelers from Malaysia,
                Singapore, and across Southeast Asia.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We are a Southeast Asia–based travel company specializing in
                Tanzania and Kenya safaris, Zanzibar holidays, and joint
                Kenya–Tanzania packages through local partnerships. Our focus is
                curating unforgettable safari adventures that combine luxury,
                authenticity, and responsible tourism.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We aim to become the leading African specialist for Southeast
                and East Asia, evolving into a Destination Management Company
                with direct access to all markets we operate in.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => setShowMore(true)}
              className="gradient-safari text-primary-foreground"
            >
              Learn More About Us
            </Button>
          </div>

          {/* Values Cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-border/50 hover:shadow-safari transition-safari rounded-2xl"
                >
                  <CardContent className="p-6">
                    <div className="text-primary mb-4">{value.icon}</div>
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

            {/* Mission Card */}
            <Card className="gradient-earth text-luxury-foreground border-0 rounded-2xl shadow-md">
              <CardContent className="p-8 text-center">
                <Globe className="h-12 w-12 mx-auto mb-4 text-accent" />
                <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
                <p className="leading-relaxed">
                  To become the bridge between Africa and Asia, offering curated
                  safari adventures and cultural holidays that combine
                  authenticity, quality, and value.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-center mb-10 text-foreground">
            What Our Travelers Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card
                key={i}
                className="border-border/40 hover:shadow-lg transition-all duration-300 rounded-2xl"
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-4">
                    “{t.feedback}”
                  </p>
                  <h4 className="font-semibold text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.country}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Partners Section */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-bold mb-10 text-foreground">
            Our Trusted Partners
          </h3>
          <div className="overflow-hidden relative w-full">
            <div
              className="flex transition-transform duration-1000 ease-linear"
              style={{
                transform: `translateX(-${offset * 220}px)`,
              }}
            >
              {partners.concat(partners).map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-6 w-48 h-28 bg-white/5 rounded-xl shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-16 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Popup Modal for Learn More */}
      {showMore && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-fast">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-8 relative overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setShowMore(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-black transition"
            >
              <X className="h-6 w-6" />
            </button>
            <h3 className="text-3xl font-bold mb-4 text-gray-900">
              Learn More About Savannah Lotus
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              At Savannah Lotus, we believe travel should be more than just sightseeing — it
              should be a journey that changes how you see the world. Our team is made up of
              passionate explorers, cultural storytellers, and nature enthusiasts who are
              committed to crafting journeys filled with meaning and authenticity.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Every itinerary we design supports local communities, preserves wildlife, and
              encourages sustainable tourism. From sunrise over the Serengeti to sunset in
              Zanzibar, we’re here to help you experience Africa with purpose and wonder.
            </p>
            <p className="text-gray-700 leading-relaxed">
              As we grow, we aim to expand into eco-lodges and volunteer-based adventures,
              empowering travelers to give back while exploring. Because to us, luxury isn’t
              just comfort — it’s connection.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSection;
