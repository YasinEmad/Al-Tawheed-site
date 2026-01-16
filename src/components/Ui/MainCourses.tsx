"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import Button from "./button";
import CourseCard from "./CourseCard";

const courses = [
  {
    id: 1,
    title: "شرح كتاب التوحيد",
    instructor: "د. عبد الله المنصور",
    duration: "12 حصة",
    level: "مبتدئ",
    category: "عقيدة",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "فقه العبادات الميسر",
    instructor: "الشيخ محمد الفارس",
    duration: "20 حصة",
    level: "متوسط",
    category: "فقه",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "أصول التفسير وقواعده",
    instructor: "د. سارة الكريم",
    duration: "15 حصة",
    level: "متقدم",
    category: "علوم قرآن",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=500&auto=format&fit=crop",
  },
];

export default function MainCourses() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50/50 to-white overflow-hidden">
      
      {/* عناصر ديكور خلفية خفيفة */}
      <div className="absolute top-40 -left-20 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-green-50 rounded-full blur-3xl opacity-60" />

      <div className="container relative mx-auto px-6">
        
        {/* Header Section */}
       {/* Header Section */}
<div className="flex flex-col md:flex-row-reverse justify-between items-center md:items-end mb-16 gap-8 text-right w-full">
  
  {/* نصوص العنوان - الآن في جهة اليمين */}
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="space-y-4 flex flex-col items-center md:items-start"
  >
    {/* Badge */}
    <div className="flex items-center gap-2 text-green-600 font-bold text-sm tracking-widest uppercase md:flex-row-reverse">
      <Sparkles className="w-4 h-4" />
      <span>تعليم شرعي مؤصل</span>
    </div>
    
    <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
      اكتشف <span className="text-green-600 relative inline-block">
        دوراتنا
        <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M0 5 Q 25 0, 50 5 T 100 5" stroke="#16a34a" strokeWidth="2" fill="none" />
        </svg>
      </span> المميزة
    </h2>
    
    <p className="text-slate-500 max-w-xl text-lg md:text-xl font-medium leading-relaxed">
      ابدأ رحلتك العلمية مع مناهج مختارة بعناية لتناسب تطلعك لطلب العلم الشرعي.
    </p>
  </motion.div>

  {/* زر التنقل - الآن في جهة اليسار */}
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <Link href="/courses">
      <Button 
        variant="outline" 
        className="h-14 px-8 border-2 border-green-100 hover:border-green-600 hover:bg-green-50 text-green-700 font-bold rounded-2xl gap-3 group transition-all"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        تصفح كل الأقسام
      </Button>
    </Link>
  </motion.div>
</div>

        {/* شبكة الكروت (The Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>

        {/* Bottom CTA (اختياري) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-slate-400 font-medium">
            هل تبحث عن تخصص معين؟ <Link href="/contact" className="text-green-600 underline underline-offset-4 hover:text-green-700">تواصل معنا</Link>
          </p>
        </motion.div>

      </div>
    </section>
  );
}