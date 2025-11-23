"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Lightbulb,
  Shield,
  Package,
  Car,
  ExternalLink,
  Sparkles,
  Sun,
  Cloud,
} from "lucide-react";
import type { Itinerary } from "@/app/api/travel-guide/route";

interface ItineraryDisplayProps {
  data: Itinerary;
}

export default function ItineraryDisplay({ data }: ItineraryDisplayProps) {
  const [activeDay, setActiveDay] = React.useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-6xl mx-auto space-y-8 mt-20"
    >
      {/* Overview Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-8 h-8" />
          <h2 className="text-3xl font-bold">Your Journey Awaits</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="flex items-start gap-3">
            <Sun className="w-6 h-6 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg">Season</h3>
              <p className="text-white/90">{data.overview.season}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Cloud className="w-6 h-6 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg">Weather</h3>
              <p className="text-white/90">{data.overview.weather}</p>
            </div>
          </div>
        </div>
        <p className="mt-6 text-lg leading-relaxed text-white/95">
          {data.overview.introduction}
        </p>
      </motion.div>

      {/* Daily Itinerary Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-7 h-7 text-blue-400" />
          <h2 className="text-2xl font-bold text-white">Daily Itinerary</h2>
        </div>

        {/* Day Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {data.dailyItinerary.map((day, index) => (
            <button
              key={day.day}
              onClick={() => setActiveDay(index)}
              className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeDay === index
                  ? "bg-blue-600 text-white shadow-lg scale-105"
                  : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              Day {day.day}
            </button>
          ))}
        </div>

        {/* Active Day Content */}
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold text-white">
            {data.dailyItinerary[activeDay].title}
          </h3>
          <ul className="space-y-3">
            {data.dailyItinerary[activeDay].activities.map((activity, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-300">
                <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{activity}</span>
              </li>
            ))}
          </ul>
          {data.dailyItinerary[activeDay].meals && (
            <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-gray-400 mb-1">Meal Recommendations</p>
              <p className="text-white">{data.dailyItinerary[activeDay].meals}</p>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Hidden Gems Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-7 h-7 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">Hidden Gems</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.hiddenGems.map((gem, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-purple-400/50 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-white">{gem.name}</h3>
                <span className="text-xs px-2 py-1 bg-purple-600 rounded-full text-white">
                  {gem.category}
                </span>
              </div>
              <p className="text-sm text-gray-300">{gem.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Travel Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="w-7 h-7 text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Travel Tips</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Transportation */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Car className="w-5 h-5 text-blue-400" />
              <h3 className="font-semibold text-white">Transportation</h3>
            </div>
            <ul className="space-y-2">
              {data.tips.transportation.map((tip, idx) => (
                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-green-400" />
              <h3 className="font-semibold text-white">Safety</h3>
            </div>
            <ul className="space-y-2">
              {data.tips.safety.map((tip, idx) => (
                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Packing */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Package className="w-5 h-5 text-pink-400" />
              <h3 className="font-semibold text-white">Packing</h3>
            </div>
            <ul className="space-y-2">
              {data.tips.packing.map((tip, idx) => (
                <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-pink-400 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Reference Links Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <ExternalLink className="w-7 h-7 text-cyan-400" />
          <h2 className="text-2xl font-bold text-white">Helpful Resources</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {data.referenceLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 rounded-xl p-5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/10 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">{link.description}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-cyan-400 flex-shrink-0 ml-2 group-hover:scale-110 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
