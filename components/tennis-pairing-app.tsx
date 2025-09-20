"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shuffle, Users } from "lucide-react"

interface Pair {
  id: number
  player1: string
  player2: string
}

export function TennisPairingApp() {
  const [inputNames, setInputNames] = useState("")
  const [pairs, setPairs] = useState<Pair[]>([])
  const [reserve, setReserve] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const createPairs = () => {
    setIsLoading(true)

    // Simulate loading for better UX
    setTimeout(() => {
      // Parse names from textarea
      const names = inputNames
        .split("\n")
        .map((name) => name.trim())
        .filter((name) => name.length > 0)

      if (names.length < 2) {
        setIsLoading(false)
        return
      }

      // Shuffle names randomly
      const shuffledNames = shuffleArray(names)

      // Create pairs
      const newPairs: Pair[] = []
      let reservePlayer: string | null = null

      for (let i = 0; i < shuffledNames.length - 1; i += 2) {
        newPairs.push({
          id: i / 2 + 1,
          player1: shuffledNames[i],
          player2: shuffledNames[i + 1],
        })
      }

      // Handle odd number of players
      if (shuffledNames.length % 2 === 1) {
        reservePlayer = shuffledNames[shuffledNames.length - 1]
      }

      setPairs(newPairs)
      setReserve(reservePlayer)
      setIsLoading(false)
    }, 500)
  }

  const clearAll = () => {
    setInputNames("")
    setPairs([])
    setReserve(null)
  }

  const nameCount = inputNames.split("\n").filter((name) => name.trim().length > 0).length

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center gap-3 mb-6 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
          <div className="w-16 h-16 rounded-xl overflow-hidden bg-white p-2">
            <img src="/logo.png" alt="Stol Tennis Klubi Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Stol Tennis Klubi
            </h1>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Input Section */}
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
              O'yinchilar ro'yxati
            </CardTitle>
            <CardDescription className="text-gray-600">
              Har bir qatorda bitta ism yozing. Kamida 2 ta ism kerak.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Textarea
                placeholder="Ali&#10;Bobur&#10;Charos&#10;Dilshod&#10;Emil&#10;Farrux"
                value={inputNames}
                onChange={(e) => setInputNames(e.target.value)}
                className="min-h-[200px] font-mono text-sm border-2 border-gray-200 focus:border-blue-500 rounded-xl resize-none transition-colors"
              />
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Jami o'yinchilar: {nameCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Juftliklar: {Math.floor(nameCount / 2)}
                    {nameCount % 2 === 1 && " + 1 rezerv"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={createPairs}
                disabled={nameCount < 2 || isLoading}
                className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-lg transition-all duration-200"
              >
                <Shuffle className="h-4 w-4 mr-2" />
                {isLoading ? "Juftlash..." : "Juftlash"}
              </Button>
              <Button
                variant="outline"
                onClick={clearAll}
                disabled={isLoading}
                className="h-12 px-6 border-2 border-gray-200 hover:border-gray-300 rounded-xl font-medium transition-colors bg-transparent"
              >
                Tozalash
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
              Natijalar
            </CardTitle>
            <CardDescription className="text-gray-600">
              {pairs.length > 0 ? `${pairs.length} ta juftlik yaratildi` : "Juftliklar bu yerda ko'rsatiladi"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pairs.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Hali juftliklar yaratilmagan</h3>
              </div>
            ) : (
              <div className="space-y-3">
                {pairs.map((pair, index) => (
                  <div
                    key={pair.id}
                    className="group p-4 bg-gradient-to-r from-white to-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <Badge
                        variant="secondary"
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium px-3 py-1"
                      >
                        {pair.id}-juft
                      </Badge>
                      <div className="flex items-center gap-3 font-medium">
                        <span className="text-gray-900 font-semibold">{pair.player1}</span>
                        <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"></div>
                        <span className="text-gray-900 font-semibold">{pair.player2}</span>
                      </div>
                    </div>
                  </div>
                ))}

                {reserve && (
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-dashed border-amber-300 rounded-xl">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-amber-400 text-amber-700 font-medium px-3 py-1">
                        Rezerv
                      </Badge>
                      <div className="font-semibold text-amber-800">{reserve}</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Statistics */}
      {pairs.length > 0 && (
        <Card className="mt-8 border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardContent className="pt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1">
                  {nameCount}
                </div>
                <div className="text-sm font-medium text-gray-600">Jami o'yinchilar</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
                <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">
                  {pairs.length}
                </div>
                <div className="text-sm font-medium text-gray-600">Juftliklar</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">
                  {pairs.length * 2}
                </div>
                <div className="text-sm font-medium text-gray-600">Juftlashgan</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl">
                <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-1">
                  {reserve ? 1 : 0}
                </div>
                <div className="text-sm font-medium text-gray-600">Rezerv</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
