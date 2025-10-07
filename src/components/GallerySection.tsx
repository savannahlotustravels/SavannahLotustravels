import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Camera, Play, X } from "lucide-react";

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [videoModal, setVideoModal] = useState<{ show: boolean; src: string; title: string }>(
    { show: false, src: "", title: "" }
  );

  const galleryItems = [
    {
      type: "image",
      src: "https://cdn.sanity.io/images/y0jkjygh/production/f248955986addb83c4eea6b156a0311689161bc2-1450x872.jpg?w=3840&q=85&fit=clip&auto=format",
      title: "African Wildlife",
      category: "Wildlife",
    },
    {
      type: "image",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL57SaPDTyNp5FxdZI9tV2hJecWC6awjCaUA&s",
      title: "Luxury Safari Camp",
      category: "Accommodation",
    },
    {
      type: "video",
      src: "/ZANZIBAR.mp4",
      title: "Great Migration",
      category: "Experience",
      poster: "https://www.masaimara.com/assets/img/great-migration-kenya-aerial-small.jpg",
    },
    {
      type: "image",
      src: "https://artofsafari.travel/wp-content/uploads/2016/08/Kenya_MasaiMara_AngamaMaasaiCulture5.jpg",
      title: "Maasai Culture",
      category: "Culture",
    },
    {
      type: "image",
      src: "https://mufasatoursandtravels.com/wp-content/uploads/2022/03/Ngorongoro-Crater.jpg",
      title: "Ngorongoro Crater",
      category: "Landscape",
    },
    {
      type: "image",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzPXzwxNBnFLq2f1B2MqJnOVI40ltiZ5uo4A&s",
      title: "Serengeti Plains",
      category: "Landscape",
    },
    {
      type: "video",
      src: "https://www.w3schools.com/html/movie.mp4",
      title: "Safari Adventure",
      category: "Experience",
      poster: "https://www.nationalgeographic.com/content/dam/expeditions/destinations/africa/journeys/Tanzania-Safari-Experience/tanzania-safari-experience-lead-lion-cubs.jpg",
    },
  ];

  const categories = [
    "All",
    "Wildlife",
    "Landscape",
    "Culture",
    "Experience",
    "Accommodation",
  ];

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Photo & Video Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Witness the breathtaking beauty of Africa through our collection of
            stunning photography and immersive videos from past safari
            adventures.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              variant={activeCategory === category ? "default" : "outline"}
              className={
                activeCategory === category
                  ? "gradient-safari text-primary-foreground"
                  : "hover:bg-primary hover:text-primary-foreground"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                item.type === "video"
                  ? setVideoModal({ show: true, src: item.src, title: item.title })
                  : null
              }
              className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-muted cursor-pointer"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-safari group-hover:scale-110"
                />
              ) : (
                <video
                  src={item.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster={item.poster}
                  className="w-full h-full object-cover rounded-lg transition-safari group-hover:scale-110"
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                {item.type === "video" ? (
                  <Play className="h-14 w-14 text-white" />
                ) : (
                  <Camera className="h-12 w-12 text-white" />
                )}
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-foreground">
                {item.category}
              </div>
            </div>
          ))}
        </div>

        {/* View Full Gallery Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowFullGallery(true)}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View Full Gallery
          </Button>
        </div>
      </div>

      {/* 📺 Video Modal */}
      {videoModal.show && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in-fast">
          <div className="relative max-w-4xl w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <video
              src={videoModal.src}
              controls
              autoPlay
              className="w-full h-full object-cover"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white"
              onClick={() => setVideoModal({ show: false, src: "", title: "" })}
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>
      )}

      {/* Full Gallery Popup */}
      {showFullGallery && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-background p-6 rounded-2xl shadow-lg max-w-6xl w-full mx-4 relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3"
              onClick={() => setShowFullGallery(false)}
            >
              ✕
            </Button>

            <h3 className="text-2xl font-bold mb-6 text-center text-foreground">
              Full Photo & Video Gallery
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[70vh] overflow-y-auto pr-2">
              {galleryItems.map((item, index) => (
                <div
                  key={index}
                  onClick={() =>
                    item.type === "video"
                      ? setVideoModal({ show: true, src: item.src, title: item.title })
                      : null
                  }
                  className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-muted cursor-pointer"
                >
                  {item.type === "image" ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-safari group-hover:scale-110"
                    />
                  ) : (
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster={item.poster}
                      preload="auto"
                      className="w-full h-full object-cover rounded-lg transition-safari group-hover:scale-110"
                    />
                  )}

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    {item.type === "video" ? (
                      <Play className="h-10 w-10 mx-auto mb-2 text-white" />
                    ) : (
                      <Camera className="h-10 w-10 mx-auto mb-2 text-white" />
                    )}
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/80">{item.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
