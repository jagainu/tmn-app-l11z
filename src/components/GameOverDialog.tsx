'use client'

import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Trophy, RotateCw, Home } from 'lucide-react'
import Link from 'next/link'
import { HighScore } from '@/types/tetris'

interface GameOverDialogProps {
  isOpen: boolean
  score: number
  onRestart: () => void
}

export function GameOverDialog({ isOpen, score, onRestart }: GameOverDialogProps) {
  const [isNewRecord, setIsNewRecord] = useState(false)
  const [rank, setRank] = useState<number | null>(null)

  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('tetris-highscores')
        const highScores: HighScore[] = saved ? JSON.parse(saved) : []
        
        if (highScores.length === 0) {
          setIsNewRecord(true)
          setRank(1)
        } else {
          const sortedScores = highScores.sort((a, b) => b.score - a.score)
          const newRank = sortedScores.findIndex(s => score > s.score)
          
          if (newRank === -1) {
            // 最下位または10位以下
            if (sortedScores.length < 10) {
              setRank(sortedScores.length + 1)
              setIsNewRecord(true)
            } else {
              setRank(null)
              setIsNewRecord(false)
            }
          } else {
            setRank(newRank + 1)
            setIsNewRecord(true)
          }
        }
      } catch (error) {
        console.error('Failed to check high scores:', error)
      }
    }
  }, [isOpen, score])

  return (
    <Dialog open={isOpen}>
      <DialogContent className="bg-gray-800 border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center text-red-400">
            ゲームオーバー
          </DialogTitle>
          <DialogDescription className="text-center text-gray-300">
            お疲れ様でした！
          </DialogDescription>
        </DialogHeader>
        
        <div className="text-center py-4">
          <div className="mb-4">
            <p className="text-lg text-gray-300 mb-2">最終スコア</p>
            <p className="text-4xl font-bold text-yellow-400">{score.toLocaleString()}</p>
          </div>
          
          {isNewRecord && rank && (
            <div className="bg-gray-700 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center gap-2 text-yellow-400 mb-2">
                <Trophy className="w-6 h-6" />
                <span className="font-bold">新記録！</span>
              </div>
              <p className="text-white">
                第{rank}位にランクインしました！
              </p>
            </div>
          )}
        </div>
        
        <DialogFooter className="flex-col sm:flex-col gap-3">
          <Button
            onClick={onRestart}
            className="w-full bg-green-600 hover:bg-green-700"
            size="lg"
          >
            <RotateCw className="w-5 h-5 mr-2" />
            もう一度プレイ
          </Button>
          
          <Link href="/" className="w-full">
            <Button variant="outline" className="w-full" size="lg">
              <Home className="w-5 h-5 mr-2" />
              ホームに戻る
            </Button>
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}