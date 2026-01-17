// src/app/courses/[id]/page.tsx
import { prisma } from "@/lib/prisma"; 
import { notFound } from "next/navigation";
import { Clock, User, ChevronRight, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Ui/button";
// استيراد نوع Lesson من Prisma لضمان دقة البيانات
import { Lesson } from "@prisma/client";

export default async function CourseDetailsPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  
  // 1. انتظار الـ params واستخراج الـ id
  const resolvedParams = await params;
  const courseId = parseInt(resolvedParams.id);

  // 2. سحب الكورس مع الدروس التابعة له
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: { lessons: true }
  });

  // إذا الكورس مش موجود في قاعدة البيانات
  if (!course) notFound();

  return (
    <main className="min-h-screen bg-white pt-24 pb-12 text-right" dir="rtl">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumbs - مسار التنقل */}
        <nav className="flex items-center gap-2 text-slate-400 text-sm mb-8">
          <Link href="/courses" className="hover:text-green-600 transition-colors">الدورات</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 font-medium">{course.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* العمود الأيمن: محتوى الكورس */}
          <div className="lg:col-span-2 space-y-8">
            <h1 className="text-4xl font-black text-slate-900">{course.title}</h1>
            
            <div className="flex gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-green-600" />
                <span>الشيخ: {course.instructor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                <span>المدة: {course.duration}</span>
              </div>
            </div>

            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src={course.image} 
                alt={course.title} 
                fill 
                className="object-cover"
                priority // عشان الصورة تحمل بسرعة لأنها أهم عنصر بصري
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">عن الدورة</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{course.description}</p>
            </div>

            {/* عرض الدروس */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">محتوى الدورة</h2>
              <div className="space-y-3">
                {course.lessons.map((lesson: Lesson, idx: number) => (
                  <div 
                    key={lesson.id} 
                    className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-green-200 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-green-600 font-bold shadow-sm group-hover:bg-green-600 group-hover:text-white transition-colors">
                        {idx + 1}
                      </div>
                      <span className="font-bold text-slate-700">{lesson.title}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400 text-sm">
                      <span>{lesson.duration}</span>
                      <PlayCircle className="w-5 h-5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - القائمة الجانبية */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-8 rounded-[2.5rem] bg-white border border-green-50 shadow-xl space-y-6">
              <div className="text-center space-y-2">
                <span className="text-slate-400 text-sm">رسوم الدورة</span>
                <div className="text-4xl font-black text-green-600">مجانية</div>
              </div>
              <Button className="w-full h-16 text-lg bg-green-600 hover:bg-green-700 text-white rounded-2xl transition-all shadow-lg shadow-green-100">
                سجل الآن
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}