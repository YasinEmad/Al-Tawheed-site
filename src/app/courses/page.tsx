"use client";

import { useState } from "react";
import { Search, BookOpen, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CourseCard from "@/components/Ui/CourseCard";
import Button from "@/components/Ui/button";

const CATEGORIES = ["الكل", "عقيدة", "فقه", "علوم قرآن", "حديث"];

const ALL_COURSES = [
  { id: 1, title: "شرح كتاب التوحيد", instructor: "د. عبد الله المنصور", duration: "12 حصة", level: "مبتدئ", category: "عقيدة", image: "https://images.unsplash.com/photo-1585036156171-3839efc229b7" },
  { id: 2, title: "فقه العبادات الميسر", instructor: "الشيخ محمد الفارس", duration: "20 حصة", level: "متوسط", category: "فقه", image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb" },
  { id: 3, title: "أصول التفسير", instructor: "د. سارة الكريم", duration: "15 حصة", level: "متقدم", category: "علوم قرآن", image: "https://images.unsplash.com/photo-1590076215667-875d4ef2d97e" },
];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = ALL_COURSES.filter(course => {
    const matchesCategory = activeCategory === "الكل" || course.category === activeCategory;
    const matchesSearch = course.title.includes(searchQuery) || course.instructor.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-6">
        
        {/* Header - الآن موزع في المنتصف تماماً */}
        <header className="max-w-4xl mx-auto mb-20 text-center space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-green-50 border border-green-100/50 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-green-600" />
            <span className="text-green-700 font-bold text-xs tracking-wide">أكاديمية النور العلمية</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.2]"
          >
            مكتبة <span className="text-green-600">الدورات الشرعية</span> <br />
            المؤصلة والميسرة
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            استكشف مجموعة مختارة من المتون والشروحات العلمية، مقدمة لك بأسلوب يجمع بين الأصالة العلمية والحداثة التقنية.
          </motion.p>
        </header>

        {/* Search & Tabs - تم تحسين التوسيط والتفاعل */}
      {/* Search & Tabs - تم إلغاء التثبيت الآن */}
<div className="relative py-6 mb-16 border-b border-slate-50">
  <div className="flex flex-col items-center gap-8">
    
    {/* حقل البحث */}
    <div className="relative w-full max-w-2xl group">
      <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors w-6 h-6" />
   <input 
  type="text" 
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  placeholder="عن ماذا تود أن تتعلم اليوم؟" 
  // أضفنا text-green-600 هنا 👇
  className="w-full h-16 pr-14 pl-8 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-green-600/20 focus:bg-white focus:ring-4 focus:ring-green-600/5 transition-all text-lg font-medium text-right shadow-sm text-green-600"
/>
    </div>

    {/* الأقسام - Tabs */}
    <div className="flex items-center justify-center gap-3 flex-wrap">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => setActiveCategory(cat)}
          className={`px-8 py-3 rounded-2xl font-bold transition-all duration-300 ${
            activeCategory === cat 
            ? "bg-green-600 text-white shadow-xl shadow-green-200 scale-105" 
            : "bg-white text-slate-500 hover:bg-green-50 hover:text-green-700 border border-slate-100"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  </div>
</div>

        {/* شبكة الدورات */}
        <AnimatePresence mode="popLayout">
          {filteredCourses.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
            >
              {filteredCourses.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="py-32 text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-50 rounded-3xl mb-6">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">عذراً، لم نجد نتائج</h3>
              <p className="text-slate-500 mb-8">حاول البحث بكلمات أخرى أو تصفح الأقسام العامة</p>
              <Button 
                onClick={() => {setSearchQuery(""); setActiveCategory("الكل")}}
                className="bg-green-600 text-white rounded-xl px-8"
              >
                عرض كل الدورات
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}