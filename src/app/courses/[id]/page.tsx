// src/app/courses/[id]/page.tsx
import { Clock, User, BookOpen, ChevronRight, PlayCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Ui/button";

// دالة محاكية لجلب البيانات (مستقبلاً ستكون من قاعدة البيانات)
async function getCourseData(id: string) {
  return {
    id,
    title: "شرح كتاب التوحيد",
    instructor: "د. عبد الله المنصور",
    description: "دورة تأصيلية شاملة تتناول قضايا العقيدة الإسلامية من خلال شرح مفصل لكتاب التوحيد، مع التركيز على التطبيقات المعاصرة وفهم السلف الصالح.",
    image: "https://images.unsplash.com/photo-1585036156171-3839efc229b7",
    duration: "12 حصة",
    students: "540 طالب",
    lessons: [
      { title: "مقدمة في علم التوحيد", duration: "45 دقيقة" },
      { title: "فضل التوحيد وما يكفر من الذنوب", duration: "60 دقيقة" },
      { title: "من حقق التوحيد دخل الجنة بغير حساب", duration: "55 دقيقة" },
    ]
  };
}

export default async function CourseDetailsPage({ params }: { params: { id: string } }) {
  const course = await getCourseData(params.id);

  return (
    <main className="min-h-screen bg-white pt-24 pb-12 text-right" dir="rtl">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumbs - مسار التنقل */}
        <nav className="flex items-center gap-2 text-slate-400 text-sm mb-8">
          <Link href="/" className="hover:text-green-600">الرئيسية</Link>
          <ChevronRight className="w-4 h-4 rotate-180" />
          <Link href="/courses" className="hover:text-green-600">الدورات</Link>
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-slate-900 font-medium">{course.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* العمود الأيمن: تفاصيل الدورة */}
          <div className="lg:col-span-2 space-y-8">
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
              {course.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-green-600" />
                <span>الشيخ: {course.instructor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                <span>مدة الدورة: {course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-green-600" />
                <span>المنهج: تأصيلي</span>
              </div>
            </div>

            <div className="relative aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100">
              <Image 
                src={course.image} 
                alt={course.title} 
                fill 
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">عن الدورة</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                {course.description}
              </p>
            </div>

            {/* خطة الدورة (Curriculum) */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">محتوى الدورة</h2>
              <div className="space-y-3">
                {course.lessons.map((lesson, idx) => (
                  <div key={idx} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-green-200 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-green-600 font-bold shadow-sm">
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

          {/* العمود الأيسر: بطاقة الاشتراك (Sidebar) */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-8 rounded-[2.5rem] bg-white border border-green-50 shadow-xl shadow-green-900/5 space-y-6">
              <div className="text-center space-y-2">
                <span className="text-slate-400 text-sm">رسوم الدورة</span>
                <div className="text-4xl font-black text-green-600">مجانية</div>
              </div>

              <Button className="w-full h-16 text-lg bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg shadow-green-100">
                سجل الآن في الدورة
              </Button>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <span>شهادة معتمدة عند الإتمام</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <User className="w-5 h-5 text-green-500" />
                  <span>انضم لـ {course.students} طالب</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}