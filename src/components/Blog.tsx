import { UserRound, MessageCircle, ArrowUpRight } from "lucide-react";

const blogs = [
  {
    image: "/images/blog-thumb1_1.webp",
    date: "28",
    month: "June",
    title: "Sustainable Building Practices for Modern Projects",
    author: "John Doe",
    comments: "04",
    slug: "sustainable-building-practices",
  },
  {
    image: "/images/blog-thumb1_2.webp",
    date: "28",
    month: "June",
    title: "The Role of Architects in Building Design",
    author: "John Doe",
    comments: "04",
    slug: "role-of-architects",
  },
  {
    image: "/images/blog-thumb1_3.webp",
    date: "28",
    month: "June",
    title: "Best Materials for Long-Lasting Structures",
    author: "John Doe",
    comments: "04",
    slug: "best-building-materials",
  },
];

export default function NewsBlog() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:py-28">
      <div className="mx-auto max-w-[1700px]">
        <div className="mb-12 sm:mb-16 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="relative block h-[2px] w-8 sm:w-10 bg-[#ff5717]" />
            <span className="text-lg sm:text-xl font-medium text-[#ff5717]">
              News & Blog
            </span>
            <span className="relative block h-[2px] w-8 sm:w-10 bg-[#ff5717]" />
          </div>

          <h2 className="text-3xl font-extrabold text-[#111522] sm:text-4xl md:text-5xl lg:text-5xl">
            Our Latest News update
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="group overflow-hidden relative bg-[#f1f1f1] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col"
            >
              <div className="relative h-[220px] sm:h-[260px] md:h-[270px] overflow-visible">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="absolute -bottom-4 left-5 sm:-bottom-5 sm:left-[30px] z-20 flex h-[56px] w-[60px] sm:h-[65px] sm:w-[70px] flex-col items-center justify-center bg-[#ff5717] text-white shadow-md">
                  <span className="text-lg sm:text-xl font-bold leading-none">
                    {blog.date}
                  </span>

                  <span className="mt-1 text-xs sm:text-sm font-semibold uppercase leading-none">
                    {blog.month}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between px-5 sm:px-[30px] pb-7 pt-8 sm:pb-10 sm:pt-9">
                <div>
                  <h3 className="mb-4 sm:mb-6 min-h-[auto] sm:min-h-[60px] text-xl sm:text-2xl font-bold leading-[1.3] text-[#111522] transition-colors group-hover:text-[#ff5717]">
                    {blog.title}
                  </h3>

                  <a
                    href={`#${blog.slug}`}
                    className="inline-flex items-center gap-1 text-sm sm:text-base font-bold text-[#ff5717] transition-all group-hover:gap-2.5"
                  >
                    <span>READ MORE</span>
                    <ArrowUpRight size={20} strokeWidth={3} />
                  </a>
                </div>

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-2 rounded-full border border-[#d9d9d9] bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <UserRound size={16} className="text-[#ff5717]" />
                    <span className="font-medium">By {blog.author}</span>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <MessageCircle size={16} className="text-[#ff5717]" />
                    <span className="font-medium">
                      Comments ({blog.comments})
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
