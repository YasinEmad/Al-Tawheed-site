"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen, Home, Shield, GraduationCap } from "lucide-react";
import Button from "@/components/Ui/button";

const navLinks = [  
  { href: "/admin", label: "لوحة التحكم", icon: Shield },

  { href: "/courses", label: "الدورات", icon: BookOpen },
  { href: "/", label: "الرئيسية", icon: Home },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-green-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-18 md:h-20">
          {/* Action Buttons / Tabs - Left */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative group"
                >
                  <Button
                    variant="ghost"
                    className={`relative gap-2 px-4 py-2 transition-all duration-300 ${
                      isActive
                        ? "text-green-700 bg-green-50"
                        : "text-slate-600 hover:text-green-600 hover:bg-green-50/50"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${isActive ? "text-green-600" : ""}`}
                    />
                    <span className="font-medium">{link.label}</span>
                  </Button>
                  {/* Underline animation for active link */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Logo - Right */}
          <Link
            href="/"
            className="flex items-center gap-3 group transition-transform hover:scale-102"
          >
            <div className="flex flex-col text-right">
              <span className="text-xl md:text-2xl font-black bg-gradient-to-l from-green-700 to-green-500 bg-clip-text text-transparent">
                أكاديمية النور
              </span>
              <span className="text-[10px] md:text-xs font-medium text-slate-400 tracking-wide uppercase">
                للعلوم الشرعية والتعليم الإسلامي
              </span>
            </div>

            <div className="w-11 h-11 md:w-13 md:h-13 rounded-2xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-lg shadow-green-200 group-hover:rotate-3 transition-transform">
              <GraduationCap className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-green-700 hover:bg-green-50"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b border-green-50 shadow-xl"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
                      isActive
                        ? "bg-green-600 text-white shadow-md shadow-green-100"
                        : "text-slate-600 hover:bg-green-50 hover:text-green-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-lg font-semibold">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
