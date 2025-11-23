"use client";

import React from "react";
import { useFormik } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Wallet, Train, Plane, Bus, Car, Bike, Loader2 } from "lucide-react";
import ItineraryDisplay from "./ItineraryDisplay";
import type { Itinerary } from "@/app/api/travel-guide/route";

// Zod Schema
const travelSchema = z.object({
  from: z.string().min(2, "Start location is required"),
  to: z.string().min(2, "Destination is required"),
  startDate: z.string().refine((date) => {
    const selectedDate = new Date(date);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return selectedDate >= tomorrow;
  }, {
    message: "Start date must be at least 1 day from today",
  }),
  endDate: z.string(),
  people: z.string().min(1, "Please select number of people"),
  budget: z.string().min(1, "Please select a budget range"),
  transportation: z.string().min(1, "Please select transportation"),
}).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  const dayDiff = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return dayDiff >= 1;
}, {
  message: "End date must be at least 1 day after start date",
  path: ["endDate"],
});

type TravelFormValues = z.infer<typeof travelSchema>;

export default function TravelForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<Itinerary | null>(null);

  const formik = useFormik<TravelFormValues>({
    initialValues: {
      from: "",
      to: "",
      startDate: "",
      endDate: "",
      people: "1",
      budget: "medium",
      transportation: "flight",
    },
    validate: (values) => {
      try {
        travelSchema.parse(values);
        return {};
      } catch (error) {
        if (error instanceof z.ZodError) {
          return error.flatten().fieldErrors;
        }
        return {};
      }
    },
    onSubmit: async (values) => {
      setIsLoading(true);
      setResult(null);
      try {
        const response = await fetch("/api/travel-guide", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const data = await response.json();
        if (response.ok) {
          setResult(data.result);
        } else {
          alert("Error: " + data.error);
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Plan Your Journey</h2>
      
      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* From */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <MapPin size={16} className="text-blue-400" /> From
            </label>
            <input
              type="text"
              name="from"
              placeholder="Start Location"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.from}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            {formik.touched.from && formik.errors.from && (
              <p className="text-red-400 text-xs">{formik.errors.from}</p>
            )}
          </div>

          {/* To */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <MapPin size={16} className="text-purple-400" /> To
            </label>
            <input
              type="text"
              name="to"
              placeholder="Destination"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.to}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
            {formik.touched.to && formik.errors.to && (
              <p className="text-red-400 text-xs">{formik.errors.to}</p>
            )}
          </div>

          {/* Start Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Calendar size={16} className="text-green-400" /> Start Date
            </label>
            <input
              type="date"
              name="startDate"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.startDate}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all [color-scheme:dark]"
            />
            {formik.touched.startDate && formik.errors.startDate && (
              <p className="text-red-400 text-xs">{formik.errors.startDate}</p>
            )}
          </div>

          {/* End Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Calendar size={16} className="text-green-400" /> End Date
            </label>
            <input
              type="date"
              name="endDate"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.endDate}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all [color-scheme:dark]"
            />
            {formik.touched.endDate && formik.errors.endDate && (
              <p className="text-red-400 text-xs">{formik.errors.endDate}</p>
            )}
          </div>

          {/* People */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Users size={16} className="text-yellow-400" /> Travelers
            </label>
            <select
              name="people"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.people}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all appearance-none"
            >
              {[1, 2, 3, 4, 5, "6+"].map((num) => (
                <option key={num} value={num} className="bg-gray-900 text-white">
                  {num} Person{num === 1 ? "" : "s"}
                </option>
              ))}
            </select>
            {formik.touched.people && formik.errors.people && (
              <p className="text-red-400 text-xs">{formik.errors.people}</p>
            )}
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Wallet size={16} className="text-pink-400" /> Budget Range
            </label>
            <select
              name="budget"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.budget}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all appearance-none"
            >
              <option value="low" className="bg-gray-900 text-white">Low ($0 - $1000)</option>
              <option value="medium" className="bg-gray-900 text-white">Medium ($1000 - $3000)</option>
              <option value="high" className="bg-gray-900 text-white">High ($3000+)</option>
              <option value="luxury" className="bg-gray-900 text-white">Luxury ($10000+)</option>
            </select>
            {formik.touched.budget && formik.errors.budget && (
              <p className="text-red-400 text-xs">{formik.errors.budget}</p>
            )}
          </div>

          {/* Transportation */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-300 flex items-center gap-2 mb-2">
              <Plane size={16} className="text-cyan-400" /> Preferred Transportation
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { value: "flight", label: "Flight", icon: Plane },
                { value: "train", label: "Train", icon: Train },
                { value: "bus", label: "Bus", icon: Bus },
                { value: "car", label: "Car", icon: Car },
                { value: "bike", label: "Bike", icon: Bike },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border cursor-pointer transition-all ${
                    formik.values.transportation === option.value
                      ? "bg-blue-600 border-blue-500 text-white shadow-lg scale-105"
                      : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  <input
                    type="radio"
                    name="transportation"
                    value={option.value}
                    checked={formik.values.transportation === option.value}
                    onChange={formik.handleChange}
                    className="hidden"
                  />
                  <option.icon size={20} className="mb-1" />
                  <span className="text-xs font-medium">{option.label}</span>
                </label>
              ))}
            </div>
            {formik.touched.transportation && formik.errors.transportation && (
              <p className="text-red-400 text-xs">{formik.errors.transportation}</p>
            )}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all mt-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" /> Generating Itinerary...
            </>
          ) : (
            "Generate Travel Plan"
          )}
        </motion.button>
      </form>

      {result && (
        <ItineraryDisplay data={result} />
      )}
    </div>
  );
}
