"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    safari: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xeorzola", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          safari: formData.safari,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          safari: "",
          message: "",
        });
      } else throw new Error("Failed");
    } catch (error) {
      setStatus("error");
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Phone",
      details: ["+60 11-6245 4385"],
      description: "Call us for immediate assistance",
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      details: ["savannahlotustravels@gmail.com"],
      description: "Send us your safari inquiries",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Office",
      details: ["Marina Bay, Singapore", "KLCC, Kuala Lumpur"],
      description: "Visit our Southeast Asian offices",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Contact Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to embark on your African adventure? Get in touch with our
            safari experts to plan your perfect wildlife experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">
                  Send us a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24
                  hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        First Name
                      </label>
                      <Input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Last Name
                      </label>
                      <Input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Email
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Phone
                      </label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+65 9123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Safari Interest
                    </label>
                    <select
                      name="safari"
                      value={formData.safari}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                      required
                    >
                      <option value="">Select your preferred safari</option>
                      <option value="Tanzania Safari">Tanzania Safari</option>
                      <option value="Kenya-Tanzania Combo">
                        Kenya-Tanzania Combo
                      </option>
                      <option value="Uganda Gorilla Trekking">
                        Uganda Gorilla Trekking
                      </option>
                      <option value="Kilimanjaro Climbing">
                        Kilimanjaro Climbing
                      </option>
                      <option value="Custom Safari Package">
                        Custom Safari Package
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Message
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us about your dream safari experience..."
                      rows={5}
                    />
                  </div>

                  <Button
                    size="lg"
                    type="submit"
                    className="w-full gradient-safari text-primary-foreground"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>Sending...</>
                    ) : status === "success" ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" /> Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" /> Send Message
                      </>
                    )}
                  </Button>

                  {status === "error" && (
                    <p className="text-red-500 text-center mt-2">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info + WhatsApp */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="border-border/50 hover:shadow-safari transition-safari"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="text-primary mt-1">{info.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground mb-1">
                        {info.title}
                      </h3>
                      {info.details.map((detail, i) => (
                        <div
                          key={i}
                          className="text-sm text-foreground font-medium"
                        >
                          {detail}
                        </div>
                      ))}
                      <p className="text-sm text-muted-foreground mt-1">
                        {info.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/601162454385"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                Chat with us on WhatsApp
              </Button>
            </a>

            {/* Business Hours */}
            <Card className="gradient-earth text-luxury-foreground border-0">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Clock className="h-5 w-5 mt-1 text-accent" />
                  <div>
                    <h3 className="font-semibold mb-3">Business Hours</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Mon - Fri</span>
                        <span>9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday</span>
                        <span>10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                    <p className="text-xs mt-3 opacity-90">
                      *Emergency support available 24/7 for travelers
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
