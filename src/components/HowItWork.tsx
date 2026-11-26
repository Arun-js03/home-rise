const steps = [
  {
    number: "01",
    title: "Request Booking",
    description:
      "Customers submit shipment details and receive a tailored quote.",
    icon: "💡",
  },
  {
    number: "02",
    title: "Finished Work",
    description: "Getting on for web iterate process before meta services",
    icon: "📋",
  },
  {
    number: "03",
    title: "Starting Work",
    description: "Of setting for web iterate process before meta services",
    icon: "🚀",
  },
];

export default function ConstructionProcess() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 sm:mb-20 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 sm:gap-3">
            <span className="h-px w-6 sm:w-8 bg-[#ff5717]" />
            <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full border border-[#ff5717]" />

            <span className="text-base sm:text-lg font-medium tracking-wide text-[#ff5717]">
              HOW IT WORKS
            </span>

            <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full border border-[#ff5717]" />
            <span className="h-px w-6 sm:w-8 bg-[#ff5717]" />
          </div>

          <h2 className="text-3xl font-extrabold text-[#111522] sm:text-4xl md:text-5xl lg:text-5xl">
            Our Construction Process
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-20 pt-8 sm:grid-cols-2 sm:gap-14 md:grid-cols-3 md:gap-8 md:pt-0">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="relative flex min-h-[220px] w-full max-w-[360px] sm:max-w-[400px] items-end justify-center rounded-t-full bg-gradient-to-b from-[#ffd0bc] via-[#ffe5da] to-white px-4 pb-4 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="absolute -top-12 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-[8px] sm:border-[10px] border-white bg-[#f2f2f2] shadow-sm">
                  <span className="text-4xl sm:text-5xl transition-transform duration-500 group-hover:scale-110">
                    {step.icon}
                  </span>
                </div>

                <div className="relative z-10 w-full pb-2 pt-14">
                  <p className="mb-1 sm:mb-2 text-lg sm:text-xl font-medium text-[#ff5717]">
                    STEP - {step.number}
                  </p>

                  <h3 className="mb-1 text-xl sm:text-2xl font-bold text-[#111522] md:text-2xl xl:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mx-auto max-w-[320px] text-sm leading-relaxed text-slate-600 sm:text-base sm:leading-7">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
