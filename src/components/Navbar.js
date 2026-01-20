"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ShoppingCart, ChevronDown, Menu } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const navLink =
    "text-sm font-semibold text-slate-800 hover:text-red-600 transition"

  return (
    <nav className="sticky pb-1 top-0 z-50 w-full bg-white border-b">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-20 items-center justify-between">

          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/dawleyLogo.png"
              alt="Dawley Logo"
              width={250}
              height={250}
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">

            <Link href="/" className={`${navLink} text-red-600`}>
              Home
            </Link>

            <Link href="/inside-dawley" className={navLink}>
              Inside Dawley
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-semibold text-slate-800 hover:text-red-600">
                IT Courses <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Web Development</DropdownMenuItem>
                <DropdownMenuItem>App Development</DropdownMenuItem>
                <DropdownMenuItem>Graphic Design</DropdownMenuItem>
                <DropdownMenuItem>UI / UX</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/ielts" className={navLink}>
              IELTS
            </Link>

            <Link href="/faculty" className={navLink}>
              Faculty
            </Link>

            <Link href="/vlogs" className={navLink}>
              Vlogs
            </Link>

            <Link href="/contact" className={navLink}>
              Contact Us
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer">
              <ShoppingCart className="h-6 w-6 text-slate-800" />
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-xs text-white">
                0
              </span>
            </div>

            <Button className="bg-red-600 rounded-xs py-5.5 hover:bg-red-700 text-white px-4 text-lg">
              Enroll Now
            </Button>

            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>

                <SheetContent side="right" className="w-80 p-0">
                  <nav className="pt-16 text-sm font-medium text-slate-900">
                    {[
                      "Home",
                      "Inside Dawley",
                      "IT Courses",
                      "IELTS",
                      "Faculty",
                      "Vlogs",
                      "Contact Us",
                    ].map((item, i) => (
                      <Link
                        key={item}
                        href="/"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between px-6 py-4 border-b hover:bg-slate-50"
                      >
                        {item}
                        {item === "IT Courses" && (
                          <span className="text-xl font-light">+</span>
                        )}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>

          </div>
        </div>
      </div>
    </nav>
  )
}