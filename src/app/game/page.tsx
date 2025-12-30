'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, Pause, Play, RotateCw } from 'lucide-react'
import { GameBoard } from '@/components/GameBoard'
import { NextPiece } from '@/components/NextPiece'
import { GameOverDialog } from '@/components/GameOverDialog'
import { useTetris } from '@/hooks/useTetris'

export default function GamePage() {
  const {
    board,
    currentPiece,
    nextPiece,
    score,
    level,
    linesCleared,
    isGameOver,
    isPaused,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
    movePiece,
    rotatePiece,
    dropPiece,
  } = useTetris()

  const [gameStarted, setGameStarted] = useState(false)

  // キーボード操作
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (!gameStarted || isGameOver || isPaused) return

    switch (event.code) {
      case 'ArrowLeft':
        movePiece(-1, 0)
        break
      case 'ArrowRight':
        movePiece(1, 0)
        break
      case 'ArrowDown':
        dropPiece()
        break
      case 'ArrowUp':
        rotatePiece()
        break
      case 'Space':
        event.preventDefault()
        if (isPaused) {
          resumeGame()
        } else {
          pauseGame()
        }
        break
    }
  }, [gameStarted, isGameOver, isPaused, movePiece, rotatePiece, dropPiece, pauseGame, resumeGame])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [handleKeyPress])

  const handleStartGame = () => {
    startGame()
    setGameStarted(true)
  }

  const handleRestartGame = () => {
    restartGame()
    setGameStarted(true)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <Link href="/">
          <Button variant="outline" className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            ホームに戻る
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-blue-400">TETRIS</h1>
        <div className="flex gap-2">
          {!gameStarted ? (
            <Button onClick={handleStartGame} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
              <Play className="w-4 h-4" />
              開始
            </Button>
          ) : (
            <>
              <Button
                onClick={isPaused ? resumeGame : pauseGame}
                variant="outline"
                className="flex items-center gap-2"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                {isPaused ? '再開' : '一時停止'}
              </Button>
              <Button
                onClick={handleRestartGame}
                variant="outline"
                className="flex items-center gap-2"
              >
                <RotateCw className="w-4 h-4" />
                リスタート
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* ゲームボード */}
        <div className="lg:col-span-2">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <GameBoard board={board} currentPiece={currentPiece} />
              {!gameStarted && (
                <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl text-white mb-4">ゲームを開始してください</p>
                    <Button onClick={handleStartGame} size="lg" className="bg-green-600 hover:bg-green-700">
                      <Play className="w-6 h-6 mr-2" />
                      ゲーム開始
                    </Button>
                  </div>
                </div>
              )}
              {isPaused && gameStarted && (
                <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl text-white mb-4">一時停止中</p>
                    <Button onClick={resumeGame} size="lg">
                      <Play className="w-6 h-6 mr-2" />
                      再開
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* サイドパネル */}
        <div className="lg:col-span-2 space-y-6">
          {/* スコア情報 */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">スコア</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-gray-400 text-sm">スコア</p>
                  <p className="text-2xl font-bold text-yellow-400">{score.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm">レベル</p>
                  <p className="text-2xl font-bold text-blue-400">{level}</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-sm">ライン</p>
                <p className="text-xl font-bold text-green-400">{linesCleared}</p>
              </div>
            </CardContent>
          </Card>

          {/* 次のピース */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">次のピース</CardTitle>
            </CardHeader>
            <CardContent>
              <NextPiece piece={nextPiece} />
            </CardContent>
          </Card>

          {/* 操作説明 */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">操作方法</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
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
      </div>

      <GameOverDialog
        isOpen={isGameOver}
        score={score}
        onRestart={handleRestartGame}
      />
    </div>
  )
}