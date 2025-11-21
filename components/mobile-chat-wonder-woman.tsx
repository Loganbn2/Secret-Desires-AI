"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { ChevronLeft, Menu, Phone, Send, Settings } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Message {
  id: number
  text: string
  sender: "user" | "character"
  timestamp: string
}

interface MobileChatWonderWomanProps {
  onBackClick: () => void
  characterImage?: string
  characterName?: string
}

export function MobileChatWonderWoman({ onBackClick, characterImage, characterName = "Wonder Woman" }: MobileChatWonderWomanProps) {
  const [message, setMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Being an Amazonian warrior is both an honor and a responsibility. From a young age on Themyscira, I was trained in combat, strategy, and diplomacy. Every day, I strive to be a symbol of hope and show that true strength comes from the courage to stand up for what's right. My mission is to bridge the gap between my homeland and this world, proving that peace and understanding are always possible.",
      sender: "character",
      timestamp: "2:16 PM",
    },
  ])
  const [showBanner, setShowBanner] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(true)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const sendMessage = () => {
    if (message.trim()) {
      const now = new Date()
      const timestamp = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })

      const newMessage: Message = {
        id: messages.length + 1,
        text: message.trim(),
        sender: "user",
        timestamp: timestamp,
      }

      setMessages([...messages, newMessage])
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage()
    }
  }

  return (
    <div className="max-w-sm mx-auto bg-[#121212] text-white h-screen flex flex-col relative">
      {/* Header */}
      <div className="border-b border-white/10 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-2">
            <button
              onClick={onBackClick}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center flex-shrink-0"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center flex-shrink-0">
              <Menu className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Center - Character Image and Name */}
          <div className="flex flex-col items-center">
            {characterImage && (
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 mb-1">
                <img src={characterImage} alt={characterName} className="w-full h-full object-cover" />
              </div>
            )}
            <span className="text-white text-sm font-semibold">{characterName}</span>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center flex-shrink-0">
              <Settings className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col justify-end">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id}>
              {msg.sender === "user" ? (
                <div className="flex flex-col items-end">
                  <p className="text-xs text-gray-400 mb-1">@user</p>
                  <div className="bg-zinc-800 rounded-2xl p-4 max-w-[80%]">
                    <p className="text-gray-300 leading-relaxed text-xs">{msg.text}</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start">
                  <p className="text-xs text-gray-400 mb-1">Wonder Woman</p>
                  <div className="bg-zinc-800 rounded-2xl p-4">
                    <p className="text-gray-300 text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-4 pb-6 pt-[17px] bg-transparent">
        {/* Input Area */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 bg-zinc-800 rounded-full px-5 flex items-center py-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Message..."
              className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 focus:outline-none p-0 h-auto text-sm"
            />
          </div>
          <button
            onClick={sendMessage}
            className="rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0 h-6 w-6"
          >
            <Send className="w-5 text-black fill-black h-[11px]" />
          </button>
          <button className="rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors flex-shrink-0 h-6 w-6">
            <Phone className="w-5 text-gray-400 h-3.5" />
          </button>
        </div>

        {/* Disclaimer */}
        <div className="flex items-center justify-center gap-2 text-center">
          <p className="text-xs text-gray-500">
            This is A.I. and not a real person. Treat everything it says as fiction
          </p>
          <ChevronDown className="w-3 h-3 text-gray-500" />
        </div>
      </div>

      {/* DC Dark Legion promotional banner */}
      {bannerVisible && (
        <div
          className={`absolute left-4 right-4 z-20 transition-transform duration-500 ease-out ${
            showBanner ? "translate-y-0" : "-translate-y-[200%]"
          }`}
          style={{ top: "16px" }}
        >
          <div className="relative bg-black/40 backdrop-blur-md rounded-2xl shadow-2xl p-6 max-w-[345px]">
            <button
              onClick={() => setBannerVisible(false)}
              className="absolute top-2 right-2 z-10 bg-zinc-800 hover:bg-zinc-700 rounded-full p-1.5 transition-colors"
              aria-label="Close banner"
            >
              <X className="text-white size-3" />
            </button>

            <div className="flex items-start gap-4">
              {/* App Icon */}
              <div className="flex-shrink-0">
                <img
                  src="/images/design-mode/unnamed%20%281%29.jpg"
                  alt="DC Dark Legion"
                  className="h-[94px] w-[94px] rounded-xl"
                />
              </div>

              {/* Text Content and Download Button */}
              <div className="flex-1 flex flex-col gap-1.5">
                <h3 className="text-white font-bold text-sm">DC Dark Legion</h3>
                <p className="text-gray-300 text-xs leading-4">Super hero/villain strategy action game.</p>

                {/* Download Button */}
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors flex items-center justify-between py-1 rounded-sm px-2.5">
                  <span className="text-xs">Download App</span>
                  <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
