"use client"

import { useState } from "react"
import { MobileChat } from "@/components/mobile-chat"
import { GlobalHeader } from "@/components/global-header"
import { useRouter } from "next/navigation"
import { X } from "lucide-react"
import BlackjackGame from "@/components/blackjack-game"

export default function HandOfTheQueenChatPage() {
  const router = useRouter()
  const [showGameModal, setShowGameModal] = useState(false)
  const [selectedGame, setSelectedGame] = useState<string | null>(null)

  const handleBackClick = () => {
    router.push("/")
  }

  const handleGameClick = () => {
    setSelectedGame(null)
    setShowGameModal(true)
  }

  const handleGameSelection = (game: string) => {
    setSelectedGame(game)
  }

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
      <div className="w-[375px] h-[750px] overflow-hidden flex flex-col relative">
        <GlobalHeader />
        {showGameModal && selectedGame === null && (
          <>
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 z-40 backdrop-blur-sm"
              onClick={() => setShowGameModal(false)}
            />
            {/* Modal popup */}
            <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
              <div className="bg-[#0a0613] border border-yellow-500/40 rounded-2xl p-8 w-72 shadow-2xl pointer-events-auto">
                <h2 className="text-white font-bold text-2xl mb-8 text-center">Choose a Game</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => handleGameSelection("blackjack")}
                    className="w-full bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-100 font-semibold py-3 px-4 rounded-2xl transition-all duration-200 border border-yellow-500/40"
                  >
                    ♠️ Black Jack
                  </button>
                  <button
                    onClick={() => handleGameSelection("slots")}
                    className="w-full bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-100 font-semibold py-3 px-4 rounded-2xl transition-all duration-200 border border-yellow-500/40"
                  >
                    🎰 Slots
                  </button>
                  <button
                    onClick={() => handleGameSelection("uno")}
                    className="w-full bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-100 font-semibold py-3 px-4 rounded-2xl transition-all duration-200 border border-yellow-500/40"
                  >
                    🃏 Uno
                  </button>
                </div>
                <button
                  onClick={() => setShowGameModal(false)}
                  className="w-full mt-6 bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-xl transition-colors border border-white/20"
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        )}

        {showGameModal && selectedGame !== null && (
          <div className="absolute inset-0 z-50 bg-zinc-900 flex flex-col">
            <div className="flex justify-end p-4 py-[7px] flex-shrink-0">
              <button
                onClick={() => setShowGameModal(false)}
                className="bg-zinc-800 hover:bg-zinc-700 rounded-full p-2 transition-colors px-[3px] py-[3px]"
                aria-label="Close"
              >
                <X className="text-white size-3" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              {selectedGame === "blackjack" && (
                <BlackjackGame
                  characterImage="https://storage.googleapis.com/simula-public/assets/mockups/4.png"
                  characterName="Hand of the Queen"
                />
              )}
              {selectedGame === "slots" && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-white text-center">
                    <p className="text-2xl font-bold mb-4">🎰 Slots Game</p>
                    <p className="text-gray-300">Coming soon...</p>
                  </div>
                </div>
              )}
              {selectedGame === "uno" && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-white text-center">
                    <p className="text-2xl font-bold mb-4">🃏 Uno Game</p>
                    <p className="text-gray-300">Coming soon...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <MobileChat
          onBackClick={handleBackClick}
          characterImage="https://storage.googleapis.com/simula-public/assets/mockups/4.png"
          characterName="Hand of the Queen"
          initialMessage="I serve the crown with pride, but my heart belongs to someone worthy... Are you that person?"
          promptSuggestions={[
            { emoji: "✨", text: "Make me feel like royalty" },
            { emoji: "✨", text: "What's your deepest desire?" },
          ]}
          gameButtonText="Play a game with the Queen"
          onGameButtonClick={handleGameClick}
        />
      </div>
    </div>
  )
}
