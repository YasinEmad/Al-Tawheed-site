import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-lg font-bold">
        Altawheed
      </Link>

      <div className="flex gap-4 text-sm">
        <Link href="/courses" className="hover:text-gray-300">
          Courses
        </Link>
        <Link href="/about" className="hover:text-gray-300">
          About
        </Link>
        <Link href="/admin" className="hover:text-gray-300">
          Admin
        </Link>
      </div>
    </nav>
  );
}
