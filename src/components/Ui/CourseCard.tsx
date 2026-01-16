"use client";

import { motion } from "framer-motion";
import { Clock, User, Star, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Ui/button";

interface CourseProps {
  course: {
    id: number;
    title: string;
    instructor: string;
    duration: string;
    level: string;
    category: string;
    image: string;
  };
  index: number;
}

export default function CourseCard({ course, index }: CourseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut" 
      }}
      whileHover={{ y: -8 }} // حركة خفيفة للأعلى عند الحوم بالماوس
      className="group relative bg-white rounded-[2rem] border border-green-50/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(22,163,74,0.1)] transition-all duration-500 overflow-hidden"
    >
      {/* قسم الصورة مع Overlay */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* التدرج اللوني فوق الصورة */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* شارة التصنيف - Glass effect */}
        <div className="absolute top-4 right-4 z-10">
          <span className="backdrop-blur-md bg-white/80 text-green-700 px-4 py-1.5 rounded-xl text-xs font-bold shadow-sm border border-white/20">
            {course.category}
          </span>
        </div>
      </div>

      {/* المحتوى */}
      <div className="p-7 text-right">
        {/* التقييم والمستوى */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-lg">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-amber-700 font-bold text-xs">4.9</span>
          </div>
          <span className="bg-slate-50 text-slate-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
            {course.level}
          </span>
        </div>

        {/* العنوان */}
        <h3 className="text-xl font-black text-slate-800 mb-5 group-hover:text-green-600 transition-colors leading-tight">
          {course.title}
        </h3>

        {/* المعلومات الفرعية */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50/50 group-hover:bg-green-50/50 transition-colors">
            <div className="p-1.5 bg-white rounded-lg shadow-sm">
              <User className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-slate-600 text-xs font-medium truncate">{course.instructor}</span>
          </div>
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50/50 group-hover:bg-green-50/50 transition-colors">
            <div className="p-1.5 bg-white rounded-lg shadow-sm">
              <Clock className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-slate-600 text-xs font-medium">{course.duration}</span>
          </div>
        </div>

        {/* الزرار السفلي */}
        <Link href={`/courses/${course.id}`} className="block">
          <Button className="w-full group/btn h-14 bg-slate-900 hover:bg-green-600 text-white border-none rounded-2xl transition-all duration-300 relative overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-2 font-bold">
              ابدأ التعلم الآن
              <ArrowLeft className="w-5 h-5 group-hover/btn:-translate-x-1 transition-transform" />
            </span>
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}