// app/page.tsx
import Hero from "@/components/Ui/Hero";
import MainCourses from "@/components/Ui/MainCourses";
// import MainCourses from "@/components/MainCourses";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* القسم الأول: الهيرو */}
      <Hero />

      {/* القسم الثاني: الدورات الرئيسية */}
      {/* أضفنا خلفية خفيفة جداً لتمييز القسم عن الهيرو */}
      <div className="bg-slate-50/30">
        <MainCourses />
      </div>

      {/* تقدر تضيف هنا أقسام ثانية مستقبلاً مثل "آراء الطلاب" أو "الأسئلة الشائعة" */}
    </main>
  );
}