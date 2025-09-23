import { Button } from "@/components/ui/button";
import { Camera, Play } from "lucide-react";
import wildlifeImage from "@/assets/wildlife-collage.jpg";
import safariCampImage from "@/assets/safari-camp.jpg";

const GallerySection = () => {
  const galleryItems = [
    {
      type: "image",
      src: wildlifeImage,
      title: "African Wildlife",
      category: "Wildlife"
    },
    {
      type: "image", 
      src: safariCampImage,
      title: "Luxury Safari Camp",
      category: "Accommodation"
    },
    {
      type: "video",
      src: "/api/placeholder/400/300",
      title: "Great Migration",
      category: "Experience"
    },
    {
      type: "image",
      src: "/api/placeholder/400/300", 
      title: "Maasai Culture",
      category: "Culture"
    },
    {
      type: "image",
      src: "/api/placeholder/400/300",
      title: "Ngorongoro Crater",
      category: "Landscape"
    },
    {
      type: "video",
      src: "/api/placeholder/400/300",
      title: "Safari Adventure",
      category: "Experience"
    }
  ];

  const categories = ["All", "Wildlife", "Landscape", "Culture", "Experience", "Accommodation"];

  return (
    <section id="gallery" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Photo & Video Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Witness the breathtaking beauty of Africa through our collection of stunning 
            photography and immersive videos from past safari adventures
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              className={category === "All" ? "gradient-safari text-primary-foreground" : "hover:bg-primary hover:text-primary-foreground"}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-muted cursor-pointer"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-safari group-hover:scale-110"
                />
              ) : (
                <div 
                  className="w-full h-full bg-cover bg-center transition-safari group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.src})` }}
                />
              )}
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-luxury/40 opacity-0 group-hover:opacity-100 transition-safari flex items-center justify-center">
                <div className="text-center text-white">
                  {item.type === "video" ? (
                    <Play className="h-12 w-12 mx-auto mb-2" />
                  ) : (
                    <Camera className="h-12 w-12 mx-auto mb-2" />
                  )}
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-white/80">{item.category}</p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-foreground">
                {item.category}
              </div>

              {/* Video Indicator */}
              {item.type === "video" && (
                <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm rounded-full p-2">
                  <Play className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;