"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Container from "@/components/common/Container";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      alert("Message sent successfully!");
      setLoading(false);
      e.currentTarget.reset();
    }, 1200);
  };

  return (
    <Container className="py-12">

      {/* Heading */}

      <div className="mb-12 text-center">

        <h1 className="text-4xl font-black">
          Contact Us
        </h1>

        <p className="mt-3 text-gray-500">
          We'd love to hear from you. Feel free to reach out anytime.
        </p>

      </div>

      <div className="grid gap-10 lg:grid-cols-2">

        {/* Left */}

        <div className="space-y-6 rounded-3xl bg-gradient-to-br from-green-700 to-green-500 p-10 text-white">

          <h2 className="text-3xl font-bold">
            Get In Touch
          </h2>

          <p className="text-white/90">
            Whether you have a question about products, orders,
            delivery, or anything else, our team is ready to answer all your questions.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6" />
              <div>
                <p className="font-semibold">Email</p>
                <p>support@ecommerce.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6" />
              <div>
                <p className="font-semibold">Phone</p>
                <p>+91 9876543210</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6" />
              <div>
                <p className="font-semibold">Address</p>
                <p>Patna, Bihar, India</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="h-6 w-6" />
              <div>
                <p className="font-semibold">Working Hours</p>
                <p>Mon - Sat (9:00 AM - 7:00 PM)</p>
              </div>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="rounded-3xl border bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-bold">
            Send us a Message
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <Input
              type="text"
              placeholder="Full Name"
              required
            />

            <Input
              type="email"
              placeholder="Email Address"
              required
            />

            <Input
              type="text"
              placeholder="Subject"
              required
            />

            <Textarea
              rows={6}
              placeholder="Write your message..."
              required
            />

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-shop_light_green hover:bg-black"
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </>
              )}
            </Button>

          </form>

        </div>

      </div>

      {/* Google Map */}

      <div className="mt-12 overflow-hidden rounded-3xl border">

        <iframe
          src="https://www.google.com/maps?q=Patna,Bihar&output=embed"
          className="h-[400px] w-full"
          loading="lazy"
        />

      </div>

    </Container>
  );
}