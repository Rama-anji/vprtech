"use client";

import Link from "next/link";
import { Calendar, Clock, ArrowRight, TrendingUp, Lightbulb, Award, Cloud } from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeader } from "@/components/common/SectionHeader";

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "The Future of Enterprise AI: Trends and Predictions for 2024",
    excerpt: "Explore the latest AI trends shaping enterprise technology and learn how to leverage them for business growth.",
    category: "AI & ML",
    author: "Sarah Chen",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    featured: true,
    icon: TrendingUp
  },
  {
    id: 2,
    title: "Cloud Migration Best Practices: A Comprehensive Guide",
    excerpt: "Learn the essential strategies and best practices for successful cloud migration in enterprise environments.",
    category: "Cloud",
    author: "Michael Roberts",
    date: "March 12, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    featured: false,
    icon: Cloud
  },
  {
    id: 3,
    title: "DevOps Transformation: From Theory to Practice",
    excerpt: "Discover how to implement DevOps practices effectively and transform your organization's development culture.",
    category: "DevOps",
    author: "David Kim",
    date: "March 10, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726a?auto=format&fit=crop&w=800&q=80",
    featured: false,
    icon: Award
  }
];

const categories = [
  { name: "AI & ML", count: 15, color: "from-purple-500 to-indigo-500" },
  { name: "Cloud", count: 23, color: "from-blue-500 to-cyan-500" },
  { name: "DevOps", count: 18, color: "from-green-500 to-emerald-500" },
  { name: "Security", count: 12, color: "from-red-500 to-orange-500" }
];

type BlogInsightsProps = {
  background?: "white" | "light";
};

export function BlogInsights({ background = "white" }: BlogInsightsProps) {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section className={`${background === "light" ? "gradient-light" : "bg-white"} section-padding`}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Insights & Blog"
            title="Expert Perspectives on Technology and Business"
            description="Stay updated with the latest trends, best practices, and insights from our team of technology experts and industry leaders."
          />
        </motion.div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="premium-card overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Featured Image */}
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Featured Badge */}
                  <div className="absolute top-6 left-6">
                    <span className="inline-flex items-center gap-2 rounded-full bg-yellow-400 text-yellow-900 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider">
                      <Lightbulb className="w-3 h-3" />
                      Featured
                    </span>
                  </div>
                </div>

                {/* Featured Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 border border-blue-200">
                      {featuredPost.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors duration-300">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center">
                        <span className="text-sm font-bold text-white">
                          {featuredPost.author.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{featuredPost.author}</p>
                        <p className="text-xs text-gray-500">Expert Contributor</p>
                      </div>
                    </div>
                    
                    <Link
                      href={`/blog/${featuredPost.id}`}
                      className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all duration-300"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Latest Articles</h3>
          <div className="grid gap-8 md:grid-cols-2">
            {regularPosts.map((post, index) => {
              const Icon = post.icon;
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                >
                  <Link href={`/blog/${post.id}`} className="group block">
                    <div className="premium-card overflow-hidden">
                      {/* Post Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-gray-700">
                            <Icon className="w-3 h-3" />
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Post Content */}
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                          {post.title}
                        </h4>
                        
                        <p className="text-gray-600 leading-relaxed mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {post.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              {post.readTime}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                            <span>Read More</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Categories Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Explore by Category</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                className="premium-card p-6 text-center cursor-pointer group"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white font-bold text-xl">
                    {category.count}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">{category.name}</h4>
                <p className="text-sm text-gray-600">Articles</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <p className="text-gray-600 mb-6">Stay updated with our latest insights and expert analysis.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Subscribe to Newsletter
            </button>
            <Link href="/blog" className="btn-secondary">
              View All Articles
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
