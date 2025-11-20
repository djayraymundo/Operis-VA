
import React from 'react';
import type { BlogPost } from '../types';

const BlogPostCard: React.FC<{ post: BlogPost; onPostSelect: (id: number) => void; }> = ({ post, onPostSelect }) => {
  return (
    <button 
      onClick={() => onPostSelect(post.id)}
      className="group relative bg-gradient-to-br from-oxford-blue/80 to-oxford-blue/60 rounded-2xl border border-oxford-blue/50 shadow-lg transition-all duration-300 ease-in-out hover:border-baby-blue/80 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:shadow-baby-blue/20 flex flex-col overflow-hidden h-full w-full text-left"
      aria-label={`Read more about ${post.title}`}
    >
      <div className="relative">
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" 
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-sm font-semibold text-french-bistre mb-2">{post.category}</p>
        <h3 className="font-montserrat text-xl font-bold text-white mb-3 flex-grow">{post.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{post.excerpt}</p>
        <div className="mt-auto flex items-center pt-4 border-t border-oxford-blue/50">
          <img 
            src={post.authorImageUrl} 
            alt={post.author} 
            className="w-10 h-10 rounded-full object-cover mr-3" 
            loading="lazy"
            width="40"
            height="40"
          />
          <div>
            <p className="font-semibold text-white text-sm">{post.author}</p>
            <p className="text-gray-500 text-xs">{post.date}</p>
          </div>
        </div>
      </div>
    </button>
  );
};

export default BlogPostCard;
