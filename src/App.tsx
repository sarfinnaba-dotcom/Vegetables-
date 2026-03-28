/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { Phone, MapPin, CheckCircle, Briefcase, TrendingUp, Calendar, ShoppingBag } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#2D3436] font-sans selection:bg-[#27AE60] selection:text-white">
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[#27AE60]">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1920" 
            alt="Fresh Vegetables" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 mb-6 text-xs font-semibold tracking-widest text-white uppercase bg-[#E67E22] rounded-full">
              জরুরি নিয়োগ বিজ্ঞপ্তি
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              আপনি কি একজন পরিশ্রমী এবং সৎ ব্যক্তি?
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium italic">
              নিজের ক্যারিয়ার শুরু করার জন্য একটি ভালো সুযোগ খুঁজছেন?
            </p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20">
        {/* Main Announcement */}
        <section className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6 text-[#27AE60]">
              <ShoppingBag size={32} />
              <h2 className="text-2xl font-bold uppercase tracking-wider">মূল ঘোষণা</h2>
            </div>
            <p className="text-2xl md:text-3xl leading-relaxed text-[#2D3436] font-medium">
              আমাদের নতুন সবজি সাপ্লাই ব্যবসায় জরুরি ভিত্তিতে কিছু দক্ষ <span className="text-[#27AE60]">সেলসম্যান বা বিক্রয় প্রতিনিধি</span> নিয়োগ দেওয়া হচ্ছে।
            </p>
            <div className="mt-8 flex items-start gap-4 p-6 bg-white rounded-2xl border-l-4 border-[#27AE60] shadow-sm">
              <CheckCircle className="text-[#27AE60] shrink-0 mt-1" />
              <p className="text-lg text-[#636E72]">
                আপনার কাজ হবে আমাদের তাজা সবজিগুলো নির্দিষ্ট এলাকায় গ্রাহকদের কাছে পৌঁছে দেওয়া এবং বিক্রি করা।
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800" 
              alt="Sales Representative" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </section>

        {/* Benefits Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">সুযোগ-সুবিধা</h2>
            <div className="h-1 w-20 bg-[#E67E22] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard 
              icon={<Briefcase className="text-[#27AE60]" />}
              title="ফিক্সড স্যালারি"
              value="১৫,০০০ টাকা"
              description="প্রতি মাসে নিশ্চিত আকর্ষণীয় বেতন।"
              delay={0.1}
            />
            <BenefitCard 
              icon={<TrendingUp className="text-[#27AE60]" />}
              title="অতিরিক্ত বোনাস"
              value="পারফরম্যান্স ভিত্তিক"
              description="ভালো কাজের ভিত্তিতে থাকছে বিশেষ বোনাস।"
              delay={0.2}
            />
            <BenefitCard 
              icon={<Calendar className="text-[#27AE60]" />}
              title="ছুটির সুযোগ"
              value="মাসিক ছুটি"
              description="প্রতি মাসে ছুটির সুবর্ণ সুযোগ থাকছে।"
              delay={0.3}
            />
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-[#2D3436] rounded-[2rem] p-10 md:p-20 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#27AE60] rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E67E22] rounded-full blur-[100px] opacity-20 -ml-32 -mb-32"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">দেরি না করে আজই আমাদের সাথে যোগাযোগ করুন!</h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
              বিস্তারিত জানতে স্ক্রিনে দেওয়া নাম্বারে কল করুন অথবা সরাসরি আমাদের অফিসে চলে আসুন। মনে রাখবেন, সুযোগ সীমিত!
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <a 
                href="tel:+880123456789" 
                className="flex items-center gap-3 bg-[#27AE60] hover:bg-[#219150] transition-colors px-8 py-4 rounded-full text-xl font-bold shadow-lg group"
              >
                <Phone className="group-hover:rotate-12 transition-transform" />
                কল করুন: +৮৮০ ১২৩৪ ৫৬৭৮৯
              </a>
              <div className="flex items-center gap-3 bg-white/10 px-8 py-4 rounded-full text-xl border border-white/20 backdrop-blur-sm">
                <MapPin />
                সরাসরি অফিসে আসুন
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-12 border-t border-gray-200 text-center text-gray-500 text-sm">
        <p>© ২০২৬ সবজি সাপ্লাই নিয়োগ কেন্দ্র। সর্বস্বত্ব সংরক্ষিত।</p>
      </footer>
    </div>
  );
}

function BenefitCard({ icon, title, value, description, delay }: { icon: ReactNode, title: string, value: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group"
    >
      <div className="w-14 h-14 bg-[#F0F9F4] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-500 mb-2 uppercase tracking-wider">{title}</h3>
      <div className="text-3xl font-bold text-[#2D3436] mb-4">{value}</div>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}
