"use client"
import { useState, useRef, useEffect } from "react"
import { Home, MessageCircle, Plus, Grid, User, UserPlus, ChevronLeft, ChevronRight, Menu, Heart, Search, Bell, MessageCircle as ChatIcon, Camera } from "lucide-react"
import { useRouter } from "next/navigation"

interface Character {
  id: number
  name: string
  username: string
  description: string
  chats: string
  image: string
  route?: string
  isAd?: boolean
}

const characters: Character[] = [
  {
    id: 1,
    name: "GenZombie",
    username: "angiiirl",
    description: "Undead influencer spreading chaos and viral trends from beyond the grave",
    chats: "618.6k",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c.ai-7w4aRYUQ7VYEkwWcUlzzbu9s1Zex90.png",
    route: "/chat/genzombie",
  },
  {
    id: 2,
    name: "The Duke of San Fran",
    username: "darkempire",
    description: "Tech aristocrat ruling the Bay Area with code and coffee",
    chats: "132",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/6.png",
    route: "/chat/duke-of-san-fran",
  },
  {
    id: 3,
    name: "MONOPOLY WORLD",
    username: "Play Now",
    description: "Build your empire! Buy properties, collect rent, and dominate the board.",
    chats: "Ad",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/7.png",
    isAd: true,
  },
  {
    id: 4,
    name: "Gamer Guy",
    username: "pixelmaster",
    description: "Gaming enthusiast sharing tips, tricks, and epic gameplay moments",
    chats: "234.7k",
    image: "/gamer-guy-gaming-setup.jpg",
    route: "/chat/gamer-guy",
  },
]

const scenesCharacters: Character[] = [
  {
    id: 5,
    name: "Gunslinger: High Noon",
    username: "wildwest",
    description: "Face off in a dusty Western town where honor and quick draws decide fate",
    chats: "156.3k",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8fc14f9e0e1a34914462a6d2257c6fa9-zHdoDcCpKGVSnS5F0VQc7erkIzidG7.jpg",
    route: "/chat/gunslinger-high-noon",
  },
  {
    id: 6,
    name: "Monopoly World",
    username: "boardgame",
    description: "Build your empire, buy properties, and dominate the board in this classic game",
    chats: "203.7k",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/monop-ADG2dyFTUrtgP56FEFiLL8Dbm66wOY.png",
    route: "/chat/monopoly-world",
  },
  {
    id: 16,
    name: "The Dog Park",
    username: "pawsandplay",
    description: "Fetch, friends, and furry fun at the most popular dog park in town",
    chats: "184.2k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/8.png",
    route: "/chat/dog-park",
  },
  {
    id: 17,
    name: "Ape Tower Siege",
    username: "primatewars",
    description: "Lead the ape revolution in an epic skyscraper takeover",
    chats: "219.8k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/9.png",
    route: "/chat/ape-tower-siege",
  },
  {
    id: 8,
    name: "Halloween Costume Party",
    username: "spookyhost",
    description: "Join the wildest costume party of the year with tricks and treats",
    chats: "127.4k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/10.png",
  },
  {
    id: 9,
    name: "Cozy Halloween Evening",
    username: "autumnvibes",
    description: "Curl up with pumpkin spice and spooky stories by the fireplace",
    chats: "93.8k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/11.png",
  },
]

const featuredCharacters: Character[] = [
  {
    id: 18,
    name: "Untouched",
    username: "untouched",
    description: "Pure and innocent, waiting to be discovered",
    chats: "156.2k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/1.png",
    route: "/chat/untouched",
  },
  {
    id: 19,
    name: "Wonder Woman",
    username: "amazonian",
    description: "Warrior princess fighting for truth and justice",
    chats: "1.2m",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/ww.jpg",
    route: "/chat/ellies-embrace",
  },
  {
    id: 20,
    name: "Rainy Day Dares",
    username: "rainyday_dares",
    description: "Adventurous spirit seeking thrilling conversations",
    chats: "189.3k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/2.png",
    route: "/chat/rainy-day-dares",
  },
  {
    id: 21,
    name: "Forbidden Charm",
    username: "forbidden_charm",
    description: "Mysterious and intriguing, full of secrets",
    chats: "267.8k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/3.png",
    route: "/chat/forbidden-charm",
  },
  {
    id: 22,
    name: "Hand of the Queen",
    username: "royalhand",
    description: "A mysterious figure dealing in power and secrets",
    chats: "412.1k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/4.png",
    route: "/chat/hand-of-the-queen",
  },
  {
    id: 23,
    name: "Bonnie Bunny",
    username: "bonniebnny",
    description: "Playful and adventurous, always ready for excitement",
    chats: "524.3k",
    image: "https://storage.googleapis.com/simula-public/assets/mockups/5.png",
    route: "/chat/bonnie-bunny",
  },
]

interface HomePageProps {
  onCharacterSelect: () => void
}

export function HomePage({ onCharacterSelect }: HomePageProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("For You")
  const carouselRef = useRef<HTMLDivElement>(null)
  const [centerIndex, setCenterIndex] = useState(1)

  const handleCharacterClick = (character: Character) => {
    if (character.route) {
      router.push(character.route)
    } else if (!character.isAd) {
      onCharacterSelect()
    }
  }

  // Create infinite loop by repeating the array multiple times for seamless scrolling
  const loopedCharacters = Array(10)
    .fill(null)
    .flatMap(() => featuredCharacters)

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 260 // card width
      const currentScroll = carouselRef.current.scrollLeft
      const newScroll = direction === "left" ? currentScroll - scrollAmount : currentScroll + scrollAmount
      carouselRef.current.scrollTo({
        left: newScroll,
        behavior: "smooth",
      })
      // Update center index based on direction
      if (direction === "left") {
        setCenterIndex(prev => prev - 1)
      } else {
        setCenterIndex(prev => prev + 1)
      }
    }
  }

  const handleCarouselScroll = () => {
    // Don't update on scroll events, only on arrow clicks
  }

  useEffect(() => {
    const carousel = carouselRef.current
    if (carousel) {
      carousel.addEventListener("scroll", handleCarouselScroll)
      // Center third card on initial load, shifted right by 100px
      setTimeout(() => {
        // Calculate scroll to center third card: start at card 3
        const containerWidth = carousel.clientWidth
        const cardWidth = 260
        const gap = 16
        const cardWithGap = cardWidth + gap
        // Scroll to position the 3rd card (index 2) in the center, then shift right by 95px
        const scrollLeft = cardWithGap * 2 + (containerWidth / 2) - (cardWidth / 2) + 95
        carousel.scrollTo({
          left: scrollLeft,
          behavior: "auto",
        })
        // Card 2 (index 1) is already set as initially enlarged via useState(1)
      }, 0)
      return () => carousel.removeEventListener("scroll", handleCarouselScroll)
    }
  }, [])

  const getCardScale = (index: number) => {
    return index === centerIndex ? 1.2 : 1 // Enlarge center card to 120%
  }

  return (
    <div className="w-full h-full bg-[#121212] text-white flex flex-col relative overflow-hidden">
      {/* Fixed header */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 px-3 py-3 bg-white/10 backdrop-blur-md flex items-center justify-around rounded-[50px] w-[calc(100%-32px)] z-50" style={{ maxWidth: "343px" }}>
        <button className="text-white hover:text-gray-300 transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <button className="flex items-center justify-center w-8 h-8 bg-pink-500/20 rounded-full hover:bg-pink-500/30 transition-colors">
          <Heart className="w-5 h-5 text-pink-400" fill="currentColor" />
        </button>
        <button className="flex items-center justify-center w-8 h-8 hover:bg-white/10 rounded-full transition-colors">
          <Search className="w-5 h-5 text-white" />
        </button>
        <div className="relative">
          <button className="flex items-center justify-center w-8 h-8 hover:bg-white/10 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-white" />
          </button>
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">18</span>
        </div>
        <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold text-sm px-4 py-2 rounded-full transition-colors">
          Join Now
        </button>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto pb-20 relative z-10 pt-20">
        <div className="flex gap-2 px-4 py-4 overflow-x-auto scrollbar-hide">
          {["For You", "Male", "Female", "Dynamic"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                if (tab !== "For You" && tab !== "Voices") {
                  setActiveTab(tab)
                }
              }}
              className={`rounded-full font-medium whitespace-nowrap transition-colors text-sm px-6 py-2 ${
                activeTab === tab ? "bg-white/20 text-white" : "bg-transparent text-white hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="pt-4 w-full relative overflow-visible">
          {activeTab === "For You" && (
            <div className="w-full relative">
              <div className="overflow-x-auto overflow-y-hidden scrollbar-hide" ref={carouselRef} onScroll={handleCarouselScroll}>
                <div className="flex gap-0 px-[calc(50vw-150px)] py-4 min-w-fit">
                  {loopedCharacters.map((character, index) => {
                    const scale = getCardScale(index)
                    return (
                      <div
                        key={`${character.id}-${index}`}
                        className="flex-shrink-0 transition-transform duration-300 flex items-center justify-center p-4"
                        style={{
                          width: "260px",
                          transform: `scale(${scale})`,
                          transformOrigin: "center",
                        }}
                      >
                        {character.id === 18 ? (
                          <button
                            onClick={() => handleCharacterClick(character)}
                            className="relative rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:brightness-110 w-full h-full"
                          >
                            {/* Character image */}
                            <div className="aspect-[9/14] w-full">
                              <img
                                src={character.image || "/placeholder.svg"}
                                alt={character.name}
                                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110"
                              />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/90 to-transparent">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-white font-semibold text-base text-left">{character.name}</h4>
                                <div className="flex gap-2">
                                  <div className="flex items-center justify-center w-6 h-6 bg-pink-500 rounded-full hover:bg-pink-600 transition-colors cursor-pointer">
                                    <ChatIcon className="w-3.5 h-3.5 text-white" />
                                  </div>
                                  <div className="flex items-center justify-center w-6 h-6 bg-pink-500 rounded-full hover:bg-pink-600 transition-colors cursor-pointer">
                                    <Camera className="w-3.5 h-3.5 text-white" />
                                  </div>
                                </div>
                              </div>
                              <p className="text-gray-300 text-xs leading-tight line-clamp-2 text-left">{character.description}</p>
                            </div>
                          </button>
                        ) : (
                          <div className="relative">
                            {/* DC Dark Legion overlay for Wonder Woman */}
                            {character.id === 19 && (
                              <button
                                onClick={() => {
                                  // Handle DC Dark Legion button click
                                }}
                                className="absolute top-3 left-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-[10px] py-1 px-2 rounded-lg transition-colors whitespace-nowrap backdrop-blur-sm border border-yellow-500 z-10"
                                type="button"
                              >
                                Download DC Dark Legion
                              </button>
                            )}
                            <button
                              onClick={() => handleCharacterClick(character)}
                              className="relative rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:brightness-110 w-full h-full"
                            >
                              {/* Character image */}
                              <div className="aspect-[9/14] w-full">
                                <img
                                  src={character.image || "/placeholder.svg"}
                                  alt={character.name}
                                  className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110"
                                />
                              </div>

                              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/90 to-transparent">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="text-white font-semibold text-base text-left">{character.name}</h4>
                                  <div className="flex gap-2">
                                    <div className="flex items-center justify-center w-6 h-6 bg-pink-500 rounded-full hover:bg-pink-600 transition-colors cursor-pointer">
                                      <ChatIcon className="w-3.5 h-3.5 text-white" />
                                    </div>
                                    <div className="flex items-center justify-center w-6 h-6 bg-pink-500 rounded-full hover:bg-pink-600 transition-colors cursor-pointer">
                                      <Camera className="w-3.5 h-3.5 text-white" />
                                    </div>
                                  </div>
                                </div>
                                <p className="text-gray-300 text-xs leading-tight line-clamp-2 text-left">{character.description}</p>
                              </div>
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Carousel navigation arrows below */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  onClick={() => scrollCarousel("left")}
                  className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
                  aria-label="Scroll carousel left"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollCarousel("right")}
                  className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
                  aria-label="Scroll carousel right"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {activeTab === "Male" && (
            <div className="px-[20px]">
              <div className="grid grid-cols-2 gap-3">{/* Placeholder for Male tab content */}</div>
            </div>
          )}

          {activeTab === "Female" && (
            <div className="px-[20px]">
              <div className="grid grid-cols-2 gap-3">{/* Placeholder for Female tab content */}</div>
            </div>
          )}

          {activeTab === "Dynamic" && (
            <div className="px-[20px]">
              <div className="grid grid-cols-2 gap-3">{/* Placeholder for Dynamic tab content */}</div>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-[375px] bg-black border-t border-[#1a0f2e] z-1000">
        <div className="flex items-center justify-around py-3 px-4 bg-[#121212]">
          <button className="text-white">
            <Home className="w-6 h-6" />
          </button>
          <button className="text-gray-400">
            <MessageCircle className="w-6 h-6" />
          </button>
          <button className="text-gray-400">
            <Plus className="w-6 h-6" />
          </button>
          <button className="text-gray-400">
            <Grid className="w-6 h-6" />
          </button>
          <button className="text-gray-400">
            <User className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  )
}
