"use client";

import { motion } from "framer-motion";
import { Clock, User, Star, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Ui/button";
import { Course } from "@/data/courses";

interface CourseProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-[2rem] border border-green-50/50 shadow-sm hover:shadow-xl transition-all overflow-hidden"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image src={course.image} alt={course.title} fill className="object-cover transition-transform group-hover:scale-110" />
        <div className="absolute top-4 right-4 z-10">
          <span className="backdrop-blur-md bg-white/80 text-green-700 px-4 py-1.5 rounded-xl text-xs font-bold">{course.category}</span>
        </div>
      </div>

      <div className="p-7 text-right">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-lg">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-amber-700 font-bold text-xs">4.9</span>
          </div>
          <span className="bg-slate-50 text-slate-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase">{course.level}</span>
        </div>

        <h3 className="text-xl font-black text-slate-800 mb-5 group-hover:text-green-600 transition-colors">{course.title}</h3>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50">
            <User className="w-4 h-4 text-green-600" />
            <span className="text-slate-600 text-xs truncate">{course.instructor}</span>
          </div>
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50">
            <Clock className="w-4 h-4 text-green-600" />
            <span className="text-slate-600 text-xs">{course.duration}</span>
          </div>
        </div>

        <Link href={`/courses/${course.id}`} className="block">
          <Button className="w-full h-14 bg-slate-900 hover:bg-green-600 text-white rounded-2xl">
            ابدأ التعلم الآن
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}