
import React, { useEffect, useState } from 'react';
import { BLOG_POSTS } from '../constants';
import type { BlogPost } from '../types';

const BlogPostDetail: React.FC<{ postId: number; onBack: () => void }> = ({ postId, onBack }) => {
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const foundPost = BLOG_POSTS.find(p => p.id === postId);
    setPost(foundPost || null);
    window.scrollTo(0, 0);
  }, [postId]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center py-28 sm:py-36">
        <div className="text-center">
            <h1 className="text-white text-2xl mb-4">Post not found.</h1>
            <button
              onClick={onBack}
              className="group flex items-center mx-auto text-baby-blue hover:text-white transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to all articles
            </button>
        </div>
      </div>
    );
  }

  // Simple renderer for paragraphs separated by newlines
  const renderContent = (content: string) => {
    return content.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
      <p key={index} className="mb-6 leading-relaxed text-lg">
        {paragraph}
      </p>
    ));
  };

  return (
    <section id="blog-post-detail" className="py-28 sm:py-36 bg-transparent min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <button
              onClick={onBack}
              className="group flex items-center text-baby-blue hover:text-white transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to all articles
            </button>
          </div>

          <article>
            <header className="mb-12 text-center">
              <p className="text-base font-semibold text-french-bistre mb-4 uppercase tracking-wider">{post.category}</p>
              <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">{post.title}</h1>
              <div className="flex items-center justify-center text-gray-400">
                <img 
                  src={post.authorImageUrl} 
                  alt={post.author} 
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-oxford-blue/50" 
                  loading="lazy"
                  width="48"
                  height="48"
                />
                <div>
                  <p className="font-semibold text-white">{post.author}</p>
                  <p className="text-sm">{post.date}</p>
                </div>
              </div>
            </header>

            <img 
              src={post.imageUrl} 
              alt={post.title} 
              className="w-full h-64 md:h-96 object-cover rounded-2xl mb-12 shadow-lg border border-baby-blue/20" 
              loading="lazy"
              decoding="async"
            />

            <div className="max-w-none text-gray-300">
              {renderContent(post.content)}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default BlogPostDetail;
