import { ArrowRight, Lightbulb, FileText } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      className="relative overflow-hidden bg-white bg-cover bg-center bg-no-repeat py-16 sm:py-20 lg:py-24"
      style={{
        backgroundImage: "url('/images/about3-bg.02105951.jpg')",
      }}
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-16">
        <div className="relative">
          <div className="absolute -left-5 bottom-0 hidden h-[430px] w-px bg-[#ff5717] lg:block">
            <span className="absolute -left-[9px] bottom-0 h-5 w-5 rounded-full bg-[#ff5717]" />
          </div>

          <div className="relative flex items-start gap-5 lg:gap-8">
            <span className="absolute -left-[34px] top-0 hidden text-lg font-semibold tracking-widest text-[#ff5717] [writing-mode:vertical-rl] lg:block">
              ABOUT US
            </span>

            <div className="min-w-0 w-full lg:pl-5">
              <div className="mb-3 flex items-center gap-2 lg:hidden">
                <span className="h-[2px] w-8 bg-[#ff5717]" />
                <span className="text-sm font-bold uppercase tracking-wider text-[#ff5717]">
                  About Us
                </span>
              </div>

              <h2 className="max-w-[750px] text-3xl font-extrabold leading-[1.2] tracking-tight text-[#10131e] sm:text-4xl md:text-5xl lg:text-[58px]">
                Who We Are in the World of Construction
              </h2>

              <p className="mt-5 max-w-[750px] text-base leading-[1.8] text-gray-500 sm:text-lg">
                We are a dedicated team of builders, engineers, and visionaries
                committed to delivering exceptional construction solutions that
                combine quality, innovation, and trust — building homes that
                stand the test of time.
              </p>

              <div className="my-7 h-px w-full bg-gray-200 sm:my-9" />

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
                <div>
                  <div className="flex items-center gap-5">
                    <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center bg-[#f2f2f2] text-[#ff5717]">
                      <Lightbulb size={36} />
                    </span>

                    <h3 className="text-xl font-semibold leading-tight text-[#10131e] sm:text-2xl">
                      Design &<br /> Build
                    </h3>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-gray-600">
                    Integrated architectural design and construction for
                    seamless execution.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-5">
                    <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center bg-[#f2f2f2] text-[#ff5717]">
                      <FileText size={36} />
                    </span>

                    <h3 className="text-xl font-semibold leading-tight text-[#10131e] sm:text-2xl">
                      General
                      <br /> Contracting
                    </h3>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-gray-600">
                    Full-service project management and execution from start to
                    finish.
                  </p>
                </div>
              </div>

              <a
                href="/about"
                className="group mt-9 inline-flex h-[68px] w-full items-center justify-center gap-4 bg-[#ff5717] px-8 text-base font-bold text-white transition-all duration-300 hover:bg-[#10131e] sm:mt-12 sm:w-auto"
              >
                MORE ABOUT US
                <ArrowRight
                  size={21}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[680px]">
          <div className="relative aspect-square w-full">
            <svg
              className="absolute bottom-0 right-0 h-[78%] w-[88%]"
              viewBox="0 0 526 501"
              preserveAspectRatio="none"
            >
              <path
                d="M 525.677 500.438 L 133.137 500.438 L -0.000198647 355.585 L 426.926 -0.00000431704 L 525.677 140.452 L 525.677 500.438 Z"
                fill="rgb(255, 94, 20)"
              />
            </svg>

            <div className="absolute left-1/2 top-1/2 z-[1] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />

            <div className="absolute left-1/2 top-1/2 z-[2] aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
              <img
                src="/images/about3-main-thumb.webp"
                alt="Construction team working together"
                className="h-full w-full object-cover"
              />

              <div className="pointer-events-none absolute inset-0">
                <span className="absolute left-1/2 top-1/2 h-[145%] w-[13px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white" />
                <span className="absolute left-1/2 top-1/2 h-[145%] w-[13px] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-white" />
              </div>
            </div>

            <div className="absolute left-1/2 top-1/2 z-20 flex aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[8px] border-white bg-white shadow-xl sm:border-[10px]">
              <img
                src="/images/about3-play-video.png"
                alt="Play video"
                className="h-full w-full animate-[spin_12s_linear_infinite] rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
