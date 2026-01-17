import { PrismaClient } from '@prisma/client'
import * as dotenv from 'dotenv'

// تحميل الإعدادات من .env
dotenv.config()

const prisma = new PrismaClient()

async function main() {
  console.log('🧹 تنظيف قاعدة البيانات...')
  await prisma.lesson.deleteMany()
  await prisma.course.deleteMany()

  console.log('🌱 إدخال الدورات الجديدة...')

  const courses = [
    {
      title: "شرح كتاب التوحيد",
      instructor: "د. عبد الله المنصور",
      duration: "12 حصة",
      level: "مبتدئ",
      category: "عقيدة",
      image: "https://images.unsplash.com/photo-1585036156171-3839efc229b7",
      description: "دورة تأصيلية شاملة تتناول قضايا العقيدة الإسلامية من خلال شرح مفصل لكتاب التوحيد.",
      students: "540 طالب",
      lessons: {
        create: [
          { title: "مقدمة في علم التوحيد", duration: "45 دقيقة" },
          { title: "فضل التوحيد وما يكفر من الذنوب", duration: "60 دقيقة" },
        ]
      }
    },
    {
      title: "فقه العبادات الميسر",
      instructor: "الشيخ محمد الفارس",
      duration: "20 حصة",
      level: "متوسط",
      category: "فقه",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb",
      description: "تيسير أحكام العبادات الأساسية للمسلم المعاصر مع شرح الأدلة.",
      students: "320 طالب",
      lessons: {
        create: [
          { title: "كتاب الطهارة", duration: "40 دقيقة" },
          { title: "أحكام الصلاة", duration: "55 دقيقة" },
        ]
      }
    }
  ]

  for (const course of courses) {
    await prisma.course.create({ data: course })
  }

  console.log('✨ ✅ تمت عملية الـ Seed بنجاح!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })