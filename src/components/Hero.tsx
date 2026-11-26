export default function BannerSec() {
  return (
    <section className="relative isolate h-[240px] w-full overflow-hidden sm:h-[300px] md:h-[370px]">
      <img
        src="/images/breadcumb-bg.webp"
        alt="Construction workers"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-[#080d18]/75" />

      <img
        src="/images/shape1.webp"
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-[2] h-2/3 sm:h-full w-auto max-w-[50%] object-contain object-left opacity-60 sm:opacity-100"
      />

      <img
        src="/images/shape2.webp"
        alt=""
        className="pointer-events-none absolute top-0 right-0 z-[2] h-2/3 sm:h-full w-auto max-w-[50%] object-contain object-right opacity-60 sm:opacity-100"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101522]/80 via-transparent to-[#101522]/60" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1700px] flex-col justify-center px-4 sm:px-6 md:px-10 lg:px-20">
        <h1 className="text-3xl font-bold text-white sm:text-5xl md:text-7xl">
          About Us
        </h1>

        <div className="mt-3 sm:mt-7 flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-white md:text-lg">
          <span className="text-gray-300">Home</span>
          <span className="text-xl sm:text-2xl">›</span>
          <span>About Us</span>
        </div>
      </div>
    </section>
  );
}
