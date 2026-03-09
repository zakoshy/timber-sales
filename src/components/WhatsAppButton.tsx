
"use client"

import { MessageCircle } from "lucide-react"
import Link from "next/link"

export function WhatsAppButton() {
  const phoneNumber = "254700000000"
  const message = "Hello, I would like to inquire about your timber products."
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95 group"
      aria-label="Inquire on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-white px-3 py-1.5 text-sm font-medium text-gray-800 opacity-0 shadow-md transition-opacity group-hover:opacity-100 hidden md:block">
        Chat with us
      </span>
    </Link>
  )
}
