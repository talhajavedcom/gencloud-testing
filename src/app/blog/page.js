import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { posts } from '../../constants/blog';
import blog from '../../assets/blog.jpg';

const BlogPage = () => (
  <div className="min-h-screen">
    <section className="relative  pt-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16" data-aos="fade-up">
          
          {/* Left Content */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Our <span className="text-gn-primary dark:text-purple-400">Blog</span>
            </h1>
            <p className="max-w-3xl mx-auto md:mx-0 text-lg text-gray-600 dark:text-gray-300">
              Explore insights, trends, and strategies shaping the future of business and technology.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative w-full md:w-auto md:ml-auto animate-fade-in">
            <Image
              src="/icons/blog.png"
              alt="Our Blog"
              width={500}
              height={500}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-20">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <div key={post.slug} className="relative group overflow-hidden">
            <Link
              href={`/blog/${post.slug}`}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 block h-full flex flex-col group-hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={index < 2}
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-sm font-medium text-gn-primary dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{post.date}</span>
                </div>
                <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white group-hover:text-gn-primary dark:group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h2>
                <p className="mb-4 text-gray-600 dark:text-gray-300 line-clamp-3 flex-1">{post.excerpt}</p>
                <div className="flex items-center text-gn-primary dark:text-purple-400 font-medium mt-auto">
                  <span className="mr-2">Read more</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
            <div className="absolute top-2 left-2 bg-black/80 text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 max-w-xs">
              <p className="text-sm font-semibold mb-1">By {post.author}</p>
              <p className="text-xs line-clamp-3">{post.content.substring(0, 150)}...</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default BlogPage;
