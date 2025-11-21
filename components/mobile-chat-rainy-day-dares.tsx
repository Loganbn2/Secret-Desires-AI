"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, Phone, Send, Menu, Settings } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Message {
  id: number
  text: string
  sender: "user" | "character"
  timestamp: string
}

interface PromptSuggestion {
  emoji: string
  text: string
}

interface MobileChatProps {
  onBackClick: () => void
  characterImage?: string
  characterName?: string
  initialMessage?: string
  promptSuggestions?: PromptSuggestion[]
  adSuggestion?: PromptSuggestion
}

const defaultMessages: Message[] = [
  {
    id: 1,
    text: "Hello! Welcome to GenZombie. Would you like to play a game?",
    sender: "character",
    timestamp: "2023-10-01T12:00:00Z",
  },
]

const defaultPromptSuggestions: PromptSuggestion[] = [
  { emoji: "✨", text: "Tell me a funny joke" },
  { emoji: "✨", text: "Play a fun game" },
]

export function MobileChatRainyDayDares({
  onBackClick,
  characterImage,
  characterName,
  initialMessage,
  promptSuggestions = defaultPromptSuggestions,
  adSuggestion,
}: MobileChatProps) {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>(
    initialMessage
      ? [{ id: 1, text: initialMessage, sender: "character", timestamp: new Date().toISOString() }]
      : defaultMessages
  )
  const [dogImage, setDogImage] = useState("https://storage.googleapis.com/simula-public/assets/imgs/dog-2.png")
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number; moveX: number; moveY: number }>>([])

  const createHearts = () => {
    const heartCount = 8
    const newHearts = Array.from({ length: heartCount }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() * 60) - 30,
      y: (Math.random() * 40) - 10,
      moveX: (Math.random() * 80) - 40,
      moveY: -80 - (Math.random() * 60),
    }))
    setHearts(newHearts)

    // Remove hearts after animation completes
    setTimeout(() => {
      setHearts([])
    }, 2000)
  }

  const handlePetClick = () => {
    setDogImage("https://storage.googleapis.com/simula-public/assets/imgs/dog-4.png")
    createHearts()
  }

  const handleTreatClick = () => {
    setDogImage("https://storage.googleapis.com/simula-public/assets/imgs/dog-3.png")
    createHearts()
  }

  const sendMessage = () => {
    if (message.trim()) {
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage()
    }
  }

  return (
    <>
      <style>{`
        @keyframes heartFloat {
          0% {
            transform: translate(0, 0) scale(0.5) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(var(--move-x, 0), var(--move-y, -100px)) scale(1.2) rotate(20deg);
            opacity: 0;
          }
        }
      `}</style>
      <div className="w-full h-full bg-[#121212] text-white flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="bg-[#121212] border-b border-white/10 px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left Section */}
            <div className="flex items-center gap-2">
              {/* Back Button */}
              <button
                onClick={onBackClick}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {/* Hamburger Menu */}
              <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white">
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Center - Character Image and Name */}
            <div className="flex flex-col items-center">
              {characterImage && (
                <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 flex-shrink-0 mb-1">
                  <img
                    src={characterImage}
                    alt={characterName || "Character"}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {characterName && (
                <span className="text-white text-xs font-semibold text-center">{characterName}</span>
              )}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Phone/Call Icon */}
              <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white">
                <Phone className="w-5 h-5" />
              </button>
              {/* Settings Icon */}
              <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 flex flex-col">
          <div className="space-y-4 flex-1 overflow-y-auto">
            {messages.map((msg) => (
              <div key={msg.id}>
                {msg.sender === "user" ? (
                  <div className="flex flex-col items-end">
                    <p className="text-xs text-gray-400 mb-1">@jankycapybara</p>
                    <div className="bg-white/10 rounded-2xl p-4 w-full">
                      <p className="text-white leading-relaxed text-[14px]">{msg.text}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-start">
                    <p className="text-xs text-gray-400 mb-1">{characterName || "Character"}</p>
                    <div className="bg-white/10 rounded-2xl p-4 w-full">
                      <p className="text-white text-[14px] leading-relaxed whitespace-pre-wrap">
                        {msg.text.split("\n\n").map((paragraph, idx) => {
                          const parts = paragraph.split(/(".*?")/g)
                          return (
                            <span key={idx}>
                              {parts.map((part, partIdx) => {
                                if (part.startsWith('"') && part.endsWith('"')) {
                                  return (
                                    <strong key={partIdx} className="font-semibold text-white">
                                      {part}
                                    </strong>
                                  )
                                }
                                return <span key={partIdx}>{part}</span>
                              })}
                              {idx < msg.text.split("\n\n").length - 1 && (
                                <>
                                  <br />
                                  <br />
                                </>
                              )}
                            </span>
                          )
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Ad Section - Pocket Paws */}
            <div className="relative z-10 -mx-4 px-4 py-3">
              <div className="w-full bg-gradient-to-r from-pink-200 to-pink-300 rounded-2xl overflow-hidden relative h-[265px]">
                {/* Paw prints background */}
                <div className="absolute top-[15%] left-[10%] text-6xl opacity-12 transform -rotate-[20deg]">🐾</div>
                <div className="absolute top-[40%] left-[5%] text-6xl opacity-12 transform rotate-[15deg]">🐾</div>
                <div className="absolute top-[25%] right-[15%] text-6xl opacity-12 transform -rotate-[30deg]">🐾</div>
                <div className="absolute bottom-[30%] left-[20%] text-6xl opacity-12 transform rotate-[25deg]">🐾</div>
                <div className="absolute bottom-[15%] right-[10%] text-6xl opacity-12 transform -rotate-[15deg]">🐾</div>

                {/* Sponsored badge */}
                <div className="absolute top-4 right-4 z-5 text-[10px] font-semibold text-gray-600 uppercase tracking-wider px-2.5 py-1 bg-white/40 rounded-full">
                  Sponsored
                </div>

                {/* Content */}
                <div className="h-full flex flex-col justify-between p-4 relative z-2">
                  <div className="flex flex-col justify-between h-full">
                    {/* Text section */}
                    <div className="flex flex-col gap-2 w-3/4">
                      <h2 className="text-4xl font-black text-gray-700 leading-tight">Pocket Paws</h2>
                      <p className="text-base text-gray-700 font-semibold leading-tight">
                        Collect adorable dogs. Train and grow your pack!
                      </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-1.5">
                      <a
                        href="https://top-dogs.onelink.me/yWzU/pocketpaws"
                        className="flex-1 bg-pink-400 hover:bg-pink-500 text-white font-bold py-2.5 px-2 rounded-full transition-colors text-xs uppercase tracking-wider flex items-center justify-center"
                      >
                        Play Now
                      </a>
                      <button onClick={handlePetClick} className="flex-1 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold py-2.5 px-2 rounded-full transition-colors text-xs uppercase tracking-wider flex items-center justify-center">
                        Pet
                      </button>
                      <button onClick={handleTreatClick} className="flex-1 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold py-2.5 px-2 rounded-full transition-colors text-xs uppercase tracking-wider flex items-center justify-center">
                        Treat
                      </button>
                    </div>
                  </div>

                  {/* Dog image with hearts */}
                  <div className="absolute top-1/2 right-5 transform -translate-y-1/2 w-32 flex items-center justify-center z-1">
                    <img
                      src={dogImage}
                      alt="Cute virtual dog"
                      className="w-full h-auto"
                      style={{
                        animation: "bounce 2s infinite",
                      }}
                    />
                    {hearts.map((heart) => (
                      <div
                        key={heart.id}
                        className="absolute text-2xl pointer-events-none"
                        style={{
                          left: `calc(50% + ${heart.x}px)`,
                          top: `calc(50% + ${heart.y}px)`,
                          animation: `heartFloat 1.5s ease-out forwards`,
                          '--move-x': `${heart.moveX}px`,
                          '--move-y': `${heart.moveY}px`,
                        } as React.CSSProperties & { '--move-x': string; '--move-y': string }}
                      >
                        ❤️
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative z-10 px-4 pb-6 pt-[17px] bg-transparent">
          {/* Prompt Suggestions */}
          {promptSuggestions && promptSuggestions.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-3">
              {promptSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  className="bg-white/10 hover:bg-white/20 rounded-2xl px-3 py-2.5 transition-colors text-center flex flex-col items-center justify-center gap-1.5"
                >
                  <span className="text-lg">{suggestion.emoji}</span>
                  <span className="text-white text-xs leading-tight line-clamp-2">{suggestion.text}</span>
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 bg-white/10 rounded-2xl px-5 flex items-center py-3 gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Message..."
                className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 focus:outline-none p-0 h-auto text-sm"
              />
              <button
                onClick={sendMessage}
                className="flex items-center justify-center hover:opacity-80 transition-opacity flex-shrink-0"
              >
                <Send className="w-4 h-4 text-white fill-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
