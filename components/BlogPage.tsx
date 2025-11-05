import React, { useEffect } from 'react';
import { BLOG_POSTS } from '../constants';
import BlogPostCard from './BlogPostCard';

const BlogPage: React.FC<{ onPostSelect: (id: number) => void; }> = ({ onPostSelect }) => {
  useEffect(() => {
    // This component is rendered based on state, this ensures view starts at the top
    window.scrollTo(0, 0);
  }, []);

  return (
    <section id="blog-page" className="py-28 sm:py-36 bg-transparent min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold">
            <span className="text-white">Operis</span> <span className="text-[#76c4c9]">Insights</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-platinum tracking-wide">
            News, tips, and articles on AI, automation, and virtual assistance to help you scale your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
             <div
              key={post.id}
              className={`transition-all duration-700 ease-out opacity-0 translate-y-10 animate-fade-in-group`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <BlogPostCard post={post} onPostSelect={onPostSelect} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
