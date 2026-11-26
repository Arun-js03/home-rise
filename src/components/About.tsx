import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";

export const About: React.FC = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const features = [
    "Project Management",
    "30 Years Experience",
    "Resources 24/7 Service",
    "Smart Technologies",
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-8 sm:py-12 lg:py-15"
    >
      <div className="relative overflow-hidden bg-gradient-to-r from-white via-[#fafafa] to-white py-8 sm:py-12 lg:py-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[48.2%_1fr] lg:gap-8">
          <div className="relative mx-auto w-full max-w-[650px] lg:max-w-none">
            <svg
              viewBox="0 0 910 877"
              className="block h-auto w-full"
              role="img"
              aria-label="Construction workers on site"
            >
              <defs>
                <clipPath id="about-clip-left">
                  <polygon points="75,85 455,132 448,710 -15,572" />
                </clipPath>

                <clipPath id="about-clip-right">
                  <polygon points="492,103 858,165 905,617 488,693" />
                </clipPath>
              </defs>

              <polygon
                points="210,88 607,100 690,672 245,707"
                fill="none"
                stroke="#ff5e15"
                strokeWidth="3"
                className="transition-all duration-700 ease-out hover:stroke-[#ff6b2b] hover:[filter:drop-shadow(0_0_8px_rgba(255,94,21,0.65))]"
              />

              <polygon points="60,57 455,132 448,718 -15,580" fill="#ff5e15" />

              <g className="group/about-img-left cursor-pointer">
                <image
                  href="/images/about-thumb1_1.webp"
                  x="-15"
                  y="85"
                  width="470"
                  height="625"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#about-clip-left)"
                  className="origin-center transition-all duration-700 ease-out md:group-hover/about-img-left:scale-[1.05] md:group-hover/about-img-left:brightness-105"
                  style={{ transformBox: "fill-box" }}
                />
                <polygon
                  points="75,85 455,132 448,710 -15,572"
                  fill="#ff5e15"
                  className="pointer-events-none opacity-0 transition-opacity duration-700 ease-out md:group-hover/about-img-left:opacity-15"
                  style={{ mixBlendMode: "multiply" }}
                />
              </g>

              <g className="group/about-img-right cursor-pointer">
                <image
                  href="/images/about-thumb1_2.webp"
                  x="488"
                  y="103"
                  width="417"
                  height="590"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#about-clip-right)"
                  className="origin-center transition-all duration-700 ease-out md:group-hover/about-img-right:scale-[1.05] md:group-hover/about-img-right:brightness-105"
                  style={{ transformBox: "fill-box" }}
                />
                <polygon
                  points="492,103 858,165 905,617 488,693"
                  fill="#ff5e15"
                  className="pointer-events-none opacity-0 transition-opacity duration-700 ease-out md:group-hover/about-img-right:opacity-15"
                  style={{ mixBlendMode: "multiply" }}
                />
              </g>

              <g fill="#d5d5d5">
                <polygon points="644,91 658,101 644,111" />
                <polygon points="686,91 700,101 686,111" />
                <polygon points="728,91 742,101 728,111" />
                <polygon points="201,670 211,656 221,670" />
                <polygon points="201,712 211,698 221,712" />
              </g>
            </svg>
          </div>

          <div className="min-w-0 space-y-6 px-5 sm:px-8 lg:px-6">
            <div className="flex items-center gap-2">
              <span className="relative bottom-[-5px] block h-[2px] w-8 bg-[#ff5e15]" />

              <span className="text-xs font-semibold tracking-wide text-[#ff5e15] sm:text-sm">
                About Company
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[#0d1e38] sm:text-4xl lg:text-[40px] xl:text-[46px]">
              Meet the Team That Builds
              <br className="hidden sm:inline" />
              Your Dreams
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
              Our skilled and focused professionals coordinate smoothly with
              customers and project delivery partners in communicating quality,
              safety and environment preservation.
            </p>

            <div className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:gap-5 xl:gap-7">
              <div
                className="relative flex min-w-0 flex-1 items-center justify-between gap-4 pr-5
  after:absolute after:bottom-0 after:right-0
  after:h-full after:w-2
  after:rounded-[16px]
  after:bg-[#ff5e15] after:content-['']"
              >
                <div className="space-y-3.5 sm:space-y-4">
                  {features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-[#ff5e15]">
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white stroke-[2.5]" />
                      </span>

                      <span className="text-xs sm:text-sm font-semibold text-[#0d1e38] xl:text-base">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label="Play construction project video"
                className="group relative h-[180px] w-full shrink-0 overflow-hidden rounded-sm sm:h-[175px] sm:w-[220px] lg:w-[190px] xl:w-[300px]"
              >
                <img
                  src="/images/about-video-thumb1_1.webp"
                  alt="Construction project video preview"
                  className="h-full w-full object-cover brightness-90 transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/40" />

                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff5e15] text-sm font-semibold text-white shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16 sm:text-base">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#ff5e15]/60" />
                  <span className="relative z-10">PLAY</span>
                </span>
              </button>
            </div>

            <div className="my-6 h-px bg-gray-200" />

            <div className="flex flex-col justify-between gap-6 pt-1 sm:flex-row sm:items-center">
              <div className="space-y-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/images/about-thumb-profile1_1.webp"
                    alt="John Rexford - CEO Founder"
                    className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-[#ff5e15]/20"
                  />

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide text-[#0d1e38]">
                      John Rexford
                    </h4>

                    <p className="text-xs font-medium text-gray-500">
                      CEO Founder
                    </p>
                  </div>
                </div>

                <a
                  href="#about"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded bg-[#ff5e15] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e04f0e] hover:shadow-lg"
                >
                  <span>More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-center self-start sm:self-end sm:pr-8 lg:pr-14">
                <span
                  className="select-none text-2xl tracking-wide text-gray-700 sm:text-3xl"
                  style={{
                    fontFamily: "'Kapakana', cursive",
                  }}
                >
                  Masirul Doe
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isVideoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative aspect-video w-full max-w-3xl overflow-hidden rounded-lg bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-[#ff5e15]"
              aria-label="Close video"
            >
              <X className="h-5 w-5" />
            </button>

            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/FyS_zcvmUr4?autoplay=1"
              title="Construction Company Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};
