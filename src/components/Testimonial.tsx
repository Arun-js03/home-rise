"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Quote, ChevronUp, ChevronDown } from "lucide-react";

const testimonials = [
  {
    name: "Fatema XDoe",
    role: "CEO of Gogonti",
    image: "/images/testimonial-thumb1_1.webp",
    review:
      "Excellent coordination, skilled labor, and high safety standards. Our factory construction was a success thanks to them.",
  },
  {
    name: "Tariq Mahmood",
    role: "CEO of Gogonti",
    image: "/images/testimonial-thumb1_1.webp",
    review:
      "Professional, honest, and detail-oriented. Every step was clearly communicated, and the results exceeded our expectations.",
  },
  {
    name: "Masirul Brendon",
    role: "CEO of Gogonti",
    image: "/images/testimonial-thumb1_1.webp",
    review:
      "From the moment we arrived, every detail was flawless. The staff anticipated our every need.",
  },
  {
    name: "John Anderson",
    role: "Project Manager",
    image: "/images/testimonial-thumb1_1.webp",
    review:
      "Outstanding construction quality and excellent customer service. Their team delivered everything on time.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(1);

  const next = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const visibleItems = [
    testimonials[(active - 1 + testimonials.length) % testimonials.length],
    testimonials[active],
    testimonials[(active + 1) % testimonials.length],
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f5f5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 sm:gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-16">
        <div className="relative">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[3px] w-8 sm:w-10 bg-[#ff5717]" />
            <span className="text-lg sm:text-xl font-medium text-[#ff5717]">
              Testimonials
            </span>
          </div>

          <h2 className="max-w-[650px] text-3xl font-extrabold leading-tight text-[#111522] sm:text-4xl md:text-5xl lg:text-5xl">
            What Our Customers Says
          </h2>

          <p className="mt-4 sm:mt-6 max-w-[620px] text-sm leading-relaxed text-slate-600 sm:text-base sm:leading-7 md:text-lg">
            Present non enim sed velit malesuada consectetur id a justo. Fusce
            quis eros sit amet enim laoreet dignissim. Sed auctor massa non arcu
            posuere, id sodales metus interdum.
          </p>

          <a
            href="/reviews"
            className="mt-8 sm:mt-14 inline-flex w-full sm:w-auto justify-center items-center gap-4 bg-[#ff5717] px-6 sm:px-8 py-4 sm:py-5 font-bold text-white transition-all duration-300 hover:bg-[#111522]"
          >
            <span>ALL REVIEW</span>
            <ArrowUpRight size={22} />
          </a>

          <div className="pointer-events-none absolute -bottom-48 right-10 hidden rotate-45 text-[280px] font-bold leading-none text-[#e0e1e3] lg:block">
            ➜
          </div>
        </div>

        <div className="relative">
          <div className="relative flex flex-col gap-5 sm:gap-7 lg:pr-[70px]">
            {visibleItems.map((item, index) => {
              const isActive = index === 1;

              return (
                <div
                  key={`${item.name}-${active}`}
                  className={`relative flex min-h-[160px] flex-col justify-center p-5 sm:px-8 sm:py-7 md:px-10 transition-all duration-700 ease-in-out ${
                    isActive
                      ? "border-l-[5px] border-[#ff5717] bg-white shadow-sm"
                      : "border-l-[5px] border-transparent bg-transparent"
                  }`}
                  style={{
                    animation: "testimonialSlide .65s ease both",
                  }}
                >
                  <p className="mb-4 sm:mb-5 text-sm sm:text-base font-semibold italic leading-relaxed sm:leading-7 text-[#555965] md:text-lg">
                    {item.review}
                  </p>

                  <div className="flex items-center gap-3.5 sm:gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 sm:h-16 sm:w-16 rounded-full object-cover shrink-0"
                    />

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111522] md:text-2xl">
                        {item.name}
                      </h3>

                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-base text-gray-500">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`absolute right-4 sm:right-6 top-1/2 flex h-10 w-10 sm:h-14 sm:w-14 -translate-y-1/2 items-center justify-center ${
                      isActive ? "bg-[#ff5717] text-white" : "text-[#ff5717]/50"
                    }`}
                  >
                    <Quote
                      className="h-6 w-6 sm:h-9 sm:w-9"
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex justify-center gap-4 lg:absolute lg:-right-2 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:flex-col lg:gap-8">
            <button
              onClick={previous}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded bg-[#ff5717] text-white transition hover:bg-[#111522] sm:h-11 sm:w-11"
            >
              <ChevronUp size={24} />
            </button>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded bg-[#111522] text-white transition hover:bg-[#ff5717] sm:h-11 sm:w-11"
            >
              <ChevronDown size={24} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
  @keyframes testimonialSlide {
    from {
      opacity: 0;
      transform: translateY(35px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`}</style>
    </section>
  );
}
