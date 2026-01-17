import { prisma } from "@/lib/prisma";
import CoursesClientPage from "./CoursesClientPage";

export default async function Page() {
  // جلب البيانات حية من PostgreSQL
  const courses = await prisma.course.findMany({
    include: {
      lessons: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return <CoursesClientPage initialCourses={courses} />;
}