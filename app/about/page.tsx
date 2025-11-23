"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Brain, Globe, Sparkles, Zap, Map, Compass } from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description:
        "Powered by Google's advanced Gemini models, our engine understands context, nuance, and travel logistics better than any human agent.",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
    {
      icon: Sparkles,
      title: "Hyper-Personalization",
      description:
        "No two travelers are alike. We craft unique itineraries that match your specific interests, budget, and travel style down to the finest detail.",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      border: "border-purple-400/20",
    },
    {
      icon: Globe,
      title: "Global Knowledge Base",
      description:
        "Access a vast database of global destinations, local customs, weather patterns, and cultural nuances instantly.",
      color: "text-green-400",
      bg: "bg-green-400/10",
      border: "border-green-400/20",
    },
    {
      icon: Zap,
      title: "Instant Generation",
      description:
        "Forget weeks of planning. Get a comprehensive, day-by-day travel plan complete with logistics in seconds.",
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      border: "border-yellow-400/20",
    },
    {
      icon: Map,
      title: "Hidden Gems Discovery",
      description:
        "Go beyond the tourist traps. Our AI identifies local favorites and secret spots that make your trip truly memorable.",
      color: "text-pink-400",
      bg: "bg-pink-400/10",
      border: "border-pink-400/20",
    },
    {
      icon: Compass,
      title: "Smart Logistics",
      description:
        "We optimize routes and schedules to ensure you spend less time commuting and more time exploring.",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
      border: "border-cyan-400/20",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black pointer-events-none" />
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              The Future of Exploration
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              We're building the world's most advanced travel companion. 
              By combining cutting-edge Generative AI with deep travel expertise, 
              we're turning the chaotic process of trip planning into a seamless, 
              inspiring journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 relative">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className={`p-8 rounded-3xl border ${feature.border} ${feature.bg} backdrop-blur-sm hover:bg-opacity-20 transition-all group`}
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-20 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-3xl p-12 backdrop-blur-md"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              "We believe that travel is the best way to understand the world. 
              Our mission is to lower the barrier to exploration by making 
              expert-level travel planning accessible to everyone, instantly."
            </p>
            <div className="flex justify-center gap-4">
              <div className="h-1 w-20 bg-blue-500 rounded-full" />
              <div className="h-1 w-20 bg-purple-500 rounded-full" />
              <div className="h-1 w-20 bg-pink-500 rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
