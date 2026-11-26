const features = [
  {
    number: "01",
    title: "Experienced Professionals",
    description:
      "A skilled team with years of industry experience in residential .",
  },
  {
    number: "02",
    title: "High-Quality Workmanship",
    description:
      "We use premium materials and proven techniques to ensure long.",
  },
  {
    number: "03",
    title: "Reliable Support",
    description: "We provide ongoing support even after project completion.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative overflow-hidden bg-[#111722] bg-cover bg-center py-16 sm:py-20 lg:py-24 text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(13,18,29,.94), rgba(13,18,29,.94)), url('/images/wcu3-bg.webp')",
      }}
    >
      <div className="absolute right-0 top-0 h-full w-[4px] sm:w-[7px] bg-[#ff5717]" />

      <div className="pointer-events-none absolute right-[10%] sm:right-[20%] top-20 h-28 w-28 sm:h-40 sm:w-40 rotate-45 border-[20px] sm:border-[35px] border-white/5" />

      <div className="relative mx-auto grid max-w-[1450px] grid-cols-1 gap-12 sm:gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-12">
        <div className="relative pl-8 sm:pl-10 md:pl-14">
          <div className="absolute left-0 top-0 flex h-full flex-col items-center">
            <span className="[writing-mode:vertical-rl] font-bold tracking-widest text-[#ff5717] text-xs sm:text-base">
              WHY CHOOSE US
            </span>
            <div className="mt-3 sm:mt-5 h-[200px] sm:h-[340px] w-[2px] bg-[#ff5717]" />
            <div className="-mt-1 h-3.5 w-3.5 sm:h-5 sm:w-5 rounded-full bg-[#ff5717]" />
          </div>

          <h2 className="mb-4 sm:mb-6 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-[50px]">
            Your Reliable
            <br />
            Construction Partner
          </h2>

          <p className="mb-8 sm:mb-14 max-w-[650px] text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7 md:text-lg">
            We deliver quality construction with integrity, on-time execution,
            and expert craftsmanship — making us the trusted choice.
          </p>

          <div className="relative space-y-8 sm:space-y-10">
            <div className="absolute left-[18px] sm:left-[22px] top-6 h-[75%] w-[2px] bg-[#ff5717]" />

            {features.map((item, index) => (
              <div key={item.number} className="relative flex gap-4 sm:gap-6">
                <div
                  className={`z-10 flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full text-sm sm:text-base font-bold ${
                    index === 1
                      ? "bg-[#ff5717] ring-2 ring-[#ff5717] ring-offset-2 sm:ring-offset-4 ring-offset-[#111722]"
                      : "bg-[#292f3b]"
                  }`}
                >
                  {item.number}
                </div>

                <div className="min-w-0">
                  <h3 className="mb-1 sm:mb-2 text-lg sm:text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="max-w-[550px] text-xs leading-relaxed text-slate-300 sm:text-sm sm:leading-7 md:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="/about"
            className="mt-10 sm:mt-14 inline-flex items-center justify-center w-full sm:w-auto gap-4 bg-[#ff5717] px-6 sm:px-8 py-4 sm:py-5 font-bold transition-all duration-300 hover:bg-white hover:text-[#ff5717]"
          >
            <span>MORE ABOUT US</span>
            <span className="text-xl">↗</span>
          </a>
        </div>

        <div className="border-t border-white/20 pt-10 sm:pt-14 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-20">
          <span className="text-lg sm:text-xl font-bold">SINCE</span>

          <h2 className="my-2 sm:my-3 text-6xl font-black text-[#ff5717] sm:text-7xl md:text-8xl">
            2003
          </h2>

          <p className="mb-6 sm:mb-9 text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7 md:text-lg">
            Power of choice is untrammelled and when nothing prevent our being
            able to do what we like best every pleasure.
          </p>

          <a
            href="/about"
            className="inline-block text-base sm:text-lg font-bold text-[#ff5717] underline underline-offset-4 transition hover:text-white"
          >
            Read Our History ↗
          </a>

          <div className="mt-12 sm:mt-16 border-t border-white/20 pt-8 sm:pt-12">
            <div className="flex gap-4 sm:gap-7">
              <span className="text-5xl sm:text-7xl font-black leading-none text-[#ff5717]">
                “
              </span>

              <div>
                <h3 className="mb-4 sm:mb-7 text-base font-bold leading-7 sm:text-lg sm:leading-8 md:text-xl">
                  "Excellent service, on-time delivery, and top-quality work—our
                  dream home became a reality!"
                </h3>

                <p className="text-sm sm:text-base text-slate-300">
                  [ Lucas Theodore, Founder ]
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
