'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy, Play, Info } from 'lucide-react'

interface HighScore {
  score: number
  date: string
}

export default function Home() {
  const [highScores, setHighScores] = useState<HighScore[]>([])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('tetris-highscores')
      if (saved) {
        try {
          setHighScores(JSON.parse(saved))
        } catch (error) {
          console.error('Failed to parse high scores:', error)
        }
      }
    }
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-6xl font-bold mb-4 text-blue-400">TETRIS</h1>
        <p className="text-xl text-gray-300 mb-8">
          クラシックなテトリスゲームをお楽しみください
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {/* ゲーム開始 */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <Play className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <CardTitle className="text-white">ゲーム開始</CardTitle>
            <CardDescription className="text-gray-400">
              新しいゲームを始めましょう
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/game">
              <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                プレイする
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* ハイスコア */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
            <CardTitle className="text-white">ハイスコア</CardTitle>
            <CardDescription className="text-gray-400">
              あなたの最高記録
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {highScores.length > 0 ? (
                highScores.slice(0, 5).map((score, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-700">
                    <span className="text-gray-300">#{index + 1}</span>
                    <span className="font-bold text-yellow-400">{score.score.toLocaleString()}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-4">まだスコアがありません</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 操作説明 */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <Info className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <CardTitle className="text-white">操作方法</CardTitle>
            <CardDescription className="text-gray-400">
              ゲームの基本操作
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-300">移動:</span>
                <span className="text-white">← →</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">回転:</span>
                <span className="text-white">↑</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">落下:</span>
                <span className="text-white">↓</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">一時停止:</span>
                <span className="text-white">Space</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-12">
        <div className="bg-gray-800 rounded-lg p-6 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4 text-blue-400">ゲームルール</h3>
          <ul className="text-left text-gray-300 space-y-2">
            <li>• 落下するテトロミノを操作してラインを揃えよう</li>
            <li>• 横一列が揃うとラインが消えてスコアが入ります</li>
            <li>• 複数ライン同時消去でボーナススコア</li>
            <li>• レベルが上がるごとに落下速度が速くなります</li>
            <li>• テトロミノが頂上に達するとゲームオーバー</li>
          </ul>
        </div>
      </div>
    </div>
  )
}