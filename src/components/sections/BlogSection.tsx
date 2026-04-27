import { BLOG_POSTS } from "@/lib/constants";

export default function BlogSection() {
  return (
    <section id="rehber" className="py-16 md:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-2">
            Diş Sağlığı Rehberi
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-[family-name:var(--font-playfair)]">
            Tedaviniz Hakkında{" "}
            <span className="text-primary-700 italic">Bilgilenin</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Her rehber, alanında uzman hekimimiz tarafından hazırlanmıştır.
            Doğru bilgiyle doğru kararlar verin.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              className="group bg-cream-dark rounded-2xl border border-gray-200/60 overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all"
            >
              <div className="h-40 bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center">
                <span className="text-5xl">{post.icon}</span>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center text-primary-700 font-semibold text-sm group-hover:gap-2 transition-all">
                  Devamını Oku
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
