"use client";

import React, { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import {
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
  FacebookIcon,
} from "./SocialIcons";

const quickLinks = ["Home", "About Us", "Services", "Articles & Blog"];

const services = [
  "Residential Construction",
  "Industrial Construction",
  "Renovation & Remodeling",
  "Civil Infrastructure",
];

const gallery = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=300&q=80",
];

const socials = [
  { Icon: LinkedinIcon, label: "LinkedIn" },
  { Icon: TwitterIcon, label: "Twitter" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: FacebookIcon, label: "Facebook" },
];

function BlockArrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`hidden h-[70px] w-[70px] shrink-0 fill-[#ff5717] md:block lg:h-[125px] lg:w-[125px] ${
        flip ? "-scale-x-100" : ""
      }`}
    >
      <polygon points="0,26 26,0 64,38 64,0 100,0 100,100 0,100 0,64 38,64" />
    </svg>
  );
}

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2" aria-label="HomeRise">
      <svg
        width="46"
        height="46"
        viewBox="0 0 54 52"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 50V14L16 2v48M16 50V20l14-8v38M30 50V24h16a6 6 0 0 1 6 6v20"
          stroke="#ff5717"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-4xl font-bold tracking-tight">HomeRise</span>
    </a>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#0e121e] font-[Exo_2,sans-serif] text-white">
      <div className="pointer-events-none absolute -right-20 top-0 h-[800px] w-64 -rotate-[35deg] bg-white/[0.025]" />
      <div className="pointer-events-none absolute right-[18%] top-0 h-[800px] w-28 -rotate-[35deg] bg-white/[0.03]" />
      <div className="pointer-events-none absolute -left-24 top-[450px] h-96 w-32 -rotate-[30deg] bg-[#ff5717]/[0.07]" />
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[82%] w-[6px] bg-[#ff5717] lg:block" />

      <div className="relative mx-auto max-w-[1700px] px-4 sm:px-8 md:px-10 lg:px-[130px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_0.9fr]">
          <div>
            <div className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:gap-10 lg:h-[240px] lg:gap-14 lg:py-0">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="flex h-16 w-16 sm:h-[90px] sm:w-[90px] shrink-0 items-center justify-center rounded-lg bg-[#292e3a] text-[#ff5717]">
                  <MapPin
                    className="h-8 w-8 sm:h-10 sm:w-10"
                    fill="currentColor"
                  />
                </div>
                <div className="text-sm sm:text-base lg:text-[18px] font-medium leading-relaxed sm:leading-8 text-gray-200">
                  <p>3891 Ranchview Dr.</p>
                  <p>Richardson, California 6263</p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <div className="flex h-16 w-16 sm:h-[90px] sm:w-[90px] shrink-0 items-center justify-center rounded-lg bg-[#292e3a] text-[#ff5717]">
                  <Phone
                    className="h-8 w-8 sm:h-10 sm:w-10"
                    fill="currentColor"
                  />
                </div>
                <div className="text-sm sm:text-base lg:text-[18px] font-medium leading-relaxed sm:leading-9 text-gray-200">
                  <p>(954) 468 - 4326</p>
                  <p>(438) 222 - 5612</p>
                </div>
              </div>
            </div>

            <hr className="border-white/10" />

            <div className="grid gap-10 py-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[auto_auto_auto] lg:gap-x-12 lg:pb-0 lg:pr-10 lg:pt-[52px]">
              <div>
                <h3 className="mb-6 sm:mb-9 text-lg sm:text-[22px] font-bold uppercase leading-none">
                  Quick Links
                </h3>
                <ul className="space-y-4 sm:space-y-[26px]">
                  {quickLinks.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm sm:text-base text-gray-300 transition hover:text-[#ff5717]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-6 sm:mb-9 text-lg sm:text-[22px] font-bold uppercase leading-none">
                  Services
                </h3>
                <ul className="space-y-4 sm:space-y-[26px]">
                  {services.map((service) => (
                    <li key={service}>
                      <a
                        href="#"
                        className="text-sm sm:text-base text-gray-300 transition hover:text-[#ff5717]"
                      >
                        {service}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <h3 className="mb-6 text-lg sm:text-[22px] font-bold uppercase leading-none">
                  Gallery Posts
                </h3>
                <div className="grid max-w-[310px] grid-cols-3 gap-3 sm:gap-[15px]">
                  {gallery.map((image, index) => (
                    <a
                      key={index}
                      href={image}
                      className="block aspect-square overflow-hidden rounded-xs"
                    >
                      <img
                        src={image}
                        alt={`Construction gallery ${index + 1}`}
                        className="h-full w-full object-cover transition duration-500 hover:scale-110"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="hidden bg-white/10 lg:block" />

          <div className="lg:pl-[60px]">
            <div className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:h-[240px] lg:py-0">
              <Logo />

              <div>
                <h3 className="mb-3 sm:mb-4 text-xl sm:text-[26px] font-bold uppercase leading-none sm:text-center">
                  Follow Us
                </h3>
                <div className="flex gap-2.5 sm:gap-3">
                  {socials.map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center bg-[#292e3a] transition hover:bg-[#ff5717]"
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <hr className="w-full border-0 border-t border-white/10" />
            <div className="flex flex-col justify-between pb-8 pt-10 sm:pb-10 sm:pt-12 lg:h-[340px] lg:pb-0 lg:pt-[52px]">
              <div>
                <h3 className="mb-4 sm:mb-6 text-xl sm:text-[24px] font-bold uppercase leading-none">
                  Our Newsletter
                </h3>
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row min-h-[56px] sm:h-20 w-full items-stretch bg-white p-1.5 gap-2 sm:gap-0"
                >
                  <input
                    type="email"
                    required
                    placeholder="Your Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-w-0 flex-1 px-4 sm:px-5 py-3 sm:py-0 text-base sm:text-lg text-gray-800 outline-none placeholder:text-gray-500"
                  />
                  <button
                    type="submit"
                    className="bg-[#ff5717] px-5 py-3 sm:py-0 text-sm sm:text-lg font-semibold uppercase text-white transition hover:bg-[#e04a0b] sm:px-[25px] shrink-0"
                  >
                    Subscribe Now
                  </button>
                </form>
              </div>

              <p className="mt-8 sm:mt-10 text-sm sm:text-base lg:text-lg font-medium text-gray-300/80 lg:mt-0 lg:pb-5">
                Copyright©2026 All Rights Reserved HomeRise
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 sm:gap-5 pb-8 pt-8 sm:pb-6 sm:pt-10 lg:gap-8 lg:pt-[85px]">
          <BlockArrow />
          <a
            href="/contact"
            className="text-center text-4xl sm:text-6xl md:text-7xl font-extrabold font-menu-font leading-[0.95] tracking-tight transition hover:text-[#ff5717] lg:text-[100px]"
          >
            LET'S TALK!
          </a>
          <BlockArrow flip />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
