// components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { Star, ArrowLeft } from "lucide-react";
import Button from "@/components/Ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* عناصر جمالية للخلفية */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-green-50/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-green-50/80 rounded-full blur-2xl" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-medium mb-8"
          >
            <Star className="w-4 h-4 fill-green-600" />
            <span>نحو فهم صحيح للكتاب والسنة</span>
          </motion.div>

          {/* العنوان الرئيسي */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-tight mb-6"
          >
            دورات <span className="text-green-600">أكاديمية النور</span> <br /> 
            بمسجد التوحيد
          </motion.h1>

          {/* الوصف */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mb-10"
          >
            نهدف إلى بناء جيل واعٍ متفقه في دينه من خلال دورات شرعية منهجية في العقيدة، الفقه، والقرآن الكريم تحت إشراف نخبة من المتخصصين.
          </motion.p>

          {/* أزرار التحكم */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center"
          >
            <Link href="/courses">
              <Button className="w-full sm:w-auto h-14 px-8 text-lg bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg shadow-green-200 gap-2">
                تصفح الدورات الآن
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost" className="w-full sm:w-auto h-14 px-8 text-lg border-2 border-transparent hover:bg-slate-50 text-slate-700 rounded-2xl transition-colors">
                تعرف علينا
              </Button>
            </Link>
          </motion.div>     
        </div>
      </div>
    </section>
  );
}