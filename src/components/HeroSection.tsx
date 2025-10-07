import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Play,
  X,
  MessageCircle,
  Send,
  Mail,
  Plus,
  Minus,
  PhoneCall,
  Users,
  Loader,
} from "lucide-react";
import heroImage from "@/assets/hero-safari.jpg";


const HeroSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [travelers, setTravelers] = useState<number>(0);
  const [showTravelers, setShowTravelers] = useState(false);
  const [messages, setMessages] = useState<{ text: string; sender: string }[]>([
    { text: "👋 Hi there! Need help with booking your safari?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [videoLoaded, setVideoLoaded] = useState(false);

  const whatsappLink = "https://wa.me/601162454385";
  const email = "contact@safariadventures.com";

  // 🎥 Show intro video once per session
  useEffect(() => {
    const hasSeenVideo = sessionStorage.getItem("hasSeenVideo");
    if (!hasSeenVideo) {
      const timer = setTimeout(() => {
        setShowVideo(true);
        sessionStorage.setItem("hasSeenVideo", "true");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  // 🌍 Randomize live travelers count every 20 minutes
  useEffect(() => {
    const updateTravelers = () => {
      const randomCount = Math.floor(Math.random() * 91) + 10; // 10–100
      setTravelers(randomCount);
    };
    updateTravelers();
    const interval = setInterval(updateTravelers, 20 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleExploreClick = () => {
    const packagesSection = document.querySelector("#packages");
    packagesSection?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Thanks for your message! We'll get back to you soon.", sender: "bot" },
      ]);
    }, 1000);
  };

  const handleTravelersClick = () => {
    setShowTravelers(true);
    setTimeout(() => setShowTravelers(false), 4000);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden text-white"
    >
      {/* 🖼️ Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 hover:scale-110 transition-transform duration-700"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>
      </div>

      {/* 🧭 Main Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-xl">
            Discover the
            <span className="block text-accent drop-shadow-xl">Wild Beauty</span>
            of Africa
          </h1>

          <p className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Embark on extraordinary safari adventures through Tanzania, Kenya, and beyond.
            Experience luxury, wildlife, and authentic African culture like never before.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              onClick={handleExploreClick}
              className="gradient-safari text-primary-foreground px-8 py-6 text-lg font-semibold shadow-safari transition-transform hover:scale-105"
            >
              Explore Packages
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              onClick={() => setShowVideo(true)}
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:scale-105 hover:from-amber-400 hover:to-orange-500 transition-transform"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Video
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
            {[
              { value: "250+", label: "Happy Travelers" },
              { value: "10+", label: "Safari Destinations" },
              { value: "2+", label: "Years Experience" },
            ].map((stat, i) => (
              <div key={i} className="text-center transform hover:scale-105 transition-all">
                <div className="text-3xl md:text-4xl font-bold text-accent drop-shadow-lg">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🎬 Video Popup */}
      {showVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-fast">
          <div className="relative max-w-4xl w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
            {!videoLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                <Loader className="h-8 w-8 animate-spin text-amber-400" />
              </div>
            )}
            <video
              src="/zanzibar-cinematic.mp4"
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
              poster="/29424_1600x1200-wallpaper-cb1291150939.jpg" // Optional: add a poster image
              className="w-full h-full object-cover"
              onLoadedData={() => setVideoLoaded(true)}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white z-10"
              onClick={() => setShowVideo(false)}
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>
      )}

      {/* 🔴 LIVE Travelers Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={handleTravelersClick}
          className="relative flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white py-2 px-4 rounded-full font-semibold shadow-lg hover:scale-110 transition-all duration-300"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="uppercase tracking-wide text-sm">LIVE Travelers</span>
        </button>

        {showTravelers && (
          <div className="absolute bottom-full mb-3 left-0 bg-white text-gray-800 rounded-2xl shadow-xl px-5 py-3 w-48 animate-pop-up">
            <div className="flex flex-col items-center">
              <Users className="h-8 w-8 text-red-500 mb-2 animate-pulse" />
              <p className="text-3xl font-bold text-red-600">{travelers}</p>
              <p className="text-xs text-gray-500">Currently traveling</p>
            </div>
          </div>
        )}
      </div>

      {/* 💬 Floating Action Button Menu */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {menuOpen && (
          <div className="flex flex-col items-end gap-3 mb-2 animate-fade-in-fast">
            <button
              onClick={() => {
                setChatOpen(true);
                setMenuOpen(false);
              }}
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-3 rounded-full shadow-md hover:scale-105 transition"
              title="Chat Support"
            >
              <MessageCircle className="h-5 w-5" />
            </button>

            <button
              onClick={() => window.open(whatsappLink.trim(), "_blank")}
              className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-md hover:scale-105 transition"
              title="Chat on WhatsApp"
            >
              <PhoneCall className="h-5 w-5" />
            </button>

            <button
              onClick={() => (window.location.href = `mailto:${email}`)}
              className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-md hover:scale-105 transition"
              title="Email Us"
            >
              <Mail className="h-5 w-5" />
            </button>
          </div>
        )}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
        >
          {menuOpen ? <Minus className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
        </button>
      </div>

      {/* 💬 Chat Widget */}
      {chatOpen && (
        <div className="fixed bottom-20 right-6 z-50 bg-white text-gray-800 w-80 rounded-2xl shadow-xl overflow-hidden animate-fade-in-fast">
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-semibold text-lg">Safari Support</h3>
            <button
              onClick={() => setChatOpen(false)}
              className="text-white hover:text-gray-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-sm max-h-72 overflow-y-auto">
            {messages.map((msg, index) => (
              <p
                key={index}
                className={`p-3 rounded-lg max-w-[80%] ${
                  msg.sender === "user"
                    ? "bg-amber-100 text-right ml-auto"
                    : "bg-gray-100"
                }`}
              >
                {msg.text}
              </p>
            ))}
          </div>

          <div className="p-3 border-t flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
            />
            <button
              onClick={handleSendMessage}
              className="bg-amber-500 p-2 rounded-full text-white hover:bg-amber-600 transition"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* 🌀 Animations */}
      <style>{`
        @keyframes pop-up {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-up {
          animation: pop-up 0.25s ease-out;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;