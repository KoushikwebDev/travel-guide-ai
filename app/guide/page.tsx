import Navbar from "@/components/Navbar";
import TravelForm from "@/components/TravelForm";

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <Navbar />
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Design Your Perfect Trip
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Tell us your preferences, and our AI will craft a personalized itinerary just for you.
          </p>
        </div>
        
        <TravelForm />
      </div>
    </main>
  );
}
