import { posts } from '../../../constants/blog';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }) {
  const { slug } = params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen" style={{ paddingTop: '200px', paddingBottom: '80px' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6" style={{ position: 'relative', zIndex: 10 }}>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Post not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ paddingTop: '200px', paddingBottom: '80px' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6" style={{ position: 'relative', zIndex: 10 }}>
        {/* Blog Header */}
        <div className="mb-10 text-center">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-gn-primary dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 rounded-full">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4" style={{
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 20px rgba(139, 92, 246, 0.4)'
          }}>
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-gray-500 dark:text-gray-400 text-sm mb-2">
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
        </div>

        {/* Blog Thumbnail */}
        <div className="relative w-full h-64 mb-10 rounded-xl overflow-hidden shadow-lg group cursor-pointer">
          <Image 
            src={post.image} 
            alt={post.title} 
            fill 
            sizes="(max-width: 768px) 100vw, 700px" 
            priority 
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Blog Content */}
        <div>
          <article className="vibrant-blog prose prose-lg dark:prose-invert max-w-none text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </article>
        </div>
      </div>
    </div>
  );
}

