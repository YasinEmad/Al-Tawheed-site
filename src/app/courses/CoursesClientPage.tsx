"use client";

import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CourseCard from "@/components/Ui/CourseCard";
import Button from "@/components/Ui/button";

const CATEGORIES = ["الكل", "عقيدة", "فقه", "علوم قرآن", "حديث"];

// بنعرف الـ props اللي جاية من السيرفر
export default function CoursesClientPage({ initialCourses }: { initialCourses: any[] }) {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  // الفلترة دلوقتي بتتم على الـ initialCourses اللي جاية من الداتابيز
  const filteredCourses = initialCourses.filter(course => {
    const matchesCategory = activeCategory === "الكل" || course.category === activeCategory;
    const matchesSearch = course.title.includes(searchQuery) || course.instructor.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white pt-32 pb-24 text-right" dir="rtl">
      <div className="container mx-auto px-6">
        
        <header className="max-w-4xl mx-auto mb-20 text-center space-y-8">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-green-50 border border-green-100/50 shadow-sm">
            <Sparkles className="w-4 h-4 text-green-600" />
            <span className="text-green-700 font-bold text-xs">أكاديمية النور العلمية</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.2]">
            مكتبة <span className="text-green-600">الدورات الشرعية</span> <br /> المؤصلة والميسرة
          </motion.h1>
        </header>

        {/* قسم البحث والفلترة */}
        <div className="relative py-6 mb-16 border-b border-slate-50">
          <div className="flex flex-col items-center gap-8">
            <div className="relative w-full max-w-2xl group">
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 w-6 h-6" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="عن ماذا تود أن تتعلم اليوم؟" 
                className="w-full h-16 pr-14 pl-8 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-green-600/20 focus:bg-white transition-all text-lg font-medium text-green-600 shadow-sm"
              />
            </div>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-2xl font-bold transition-all ${
                    activeCategory === cat ? "bg-green-600 text-white shadow-xl" : "bg-white text-slate-500 border border-slate-100 hover:bg-green-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* عرض الكروت */}
        <AnimatePresence mode="popLayout">
          {filteredCourses.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredCourses.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </motion.div>
          ) : (
            <div className="py-32 text-center">
              <h3 className="text-2xl font-bold text-slate-800">عذراً، لم نجد نتائج</h3>
              <button 
                onClick={() => {setSearchQuery(""); setActiveCategory("الكل")}} 
                className="mt-4 bg-green-600 text-white px-8 py-3 rounded-xl font-bold"
              >
                عرض الكل
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}