import { useState, useEffect, useCallback, useRef } from 'react'
import { GameState, Tetromino, HighScore } from '@/types/tetris'
import {
  createEmptyBoard,
  createRandomPiece,
  isValidPosition,
  placePiece,
  rotatePiece,
  findCompletedLines,
  clearLines,
  calculateScore,
  calculateLevel,
  calculateDropInterval,
} from '@/lib/tetris'

export function useTetris() {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    level: 1,
    linesCleared: 0,
    isGameOver: false,
    isPaused: false,
  })

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null)

  // ハイスコアの保存
  const saveHighScore = useCallback((score: number, level: number, linesCleared: number) => {
    if (typeof window === 'undefined') return

    const newScore: HighScore = {
      score,
      level,
      linesCleared,
      date: new Date().toISOString().split('T')[0],
    }

    try {
      const saved = localStorage.getItem('tetris-highscores')
      const highScores: HighScore[] = saved ? JSON.parse(saved) : []
      
      highScores.push(newScore)
      highScores.sort((a, b) => b.score - a.score)
      
      // 上位10位まで保持
      const topScores = highScores.slice(0, 10)
      
      localStorage.setItem('tetris-highscores', JSON.stringify(topScores))
    } catch (error) {
      console.error('Failed to save high score:', error)
    }
  }, [])

  // ゲーム開始
  const startGame = useCallback(() => {
    const currentPiece = createRandomPiece()
    const nextPiece = createRandomPiece()
    
    setGameState({
      board: createEmptyBoard(),
      currentPiece,
      nextPiece,
      score: 0,
      level: 1,
      linesCleared: 0,
      isGameOver: false,
      isPaused: false,
    })
  }, [])

  // ゲーム再開
  const resumeGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: false }))
  }, [])

  // ゲーム一時停止
  const pauseGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: true }))
  }, [])

  // ゲーム再開始
  const restartGame = useCallback(() => {
    startGame()
  }, [startGame])

  // ピース移動
  const movePiece = useCallback((deltaX: number, deltaY: number) => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev

      const newPosition = {
        x: prev.currentPiece.position.x + deltaX,
        y: prev.currentPiece.position.y + deltaY,
      }

      if (isValidPosition(prev.board, prev.currentPiece, newPosition)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            position: newPosition,
          },
        }
      }

      return prev
    })
  }, [])

  // ピース回転
  const rotatePiece = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev

      const rotated = rotatePiece(prev.currentPiece)
      
      if (isValidPosition(prev.board, rotated, rotated.position)) {
        return {
          ...prev,
          currentPiece: rotated,
        }
      }

      return prev
    })
  }, [])

  // ピース強制落下
  const dropPiece = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev

      let newY = prev.currentPiece.position.y
      while (
        isValidPosition(
          prev.board,
          prev.currentPiece,
          { x: prev.currentPiece.position.x, y: newY + 1 }
        )
      ) {
        newY++
      }

      return {
        ...prev,
        currentPiece: {
          ...prev.currentPiece,
          position: { ...prev.currentPiece.position, y: newY },
        },
      }
    })
  }, [])

  // ピース自動落下とゲームループ
  const gameLoop = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev

      const newPosition = {
        x: prev.currentPiece.position.x,
        y: prev.currentPiece.position.y + 1,
      }

      // 下に移動できる場合
      if (isValidPosition(prev.board, prev.currentPiece, newPosition)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            position: newPosition,
          },
        }
      }

      // 下に移動できない場合、ピースを固定
      const newBoard = placePiece(prev.board, prev.currentPiece)
      const completedLines = findCompletedLines(newBoard)
      const clearedBoard = clearLines(newBoard, completedLines)
      
      const newLinesCleared = prev.linesCleared + completedLines.length
      const newLevel = calculateLevel(newLinesCleared)
      const newScore = prev.score + calculateScore(completedLines.length, prev.level)

      // 次のピースを生成
      const newCurrentPiece = prev.nextPiece
      const newNextPiece = createRandomPiece()

      // ゲームオーバーチェック
      const isGameOver = newCurrentPiece
        ? !isValidPosition(clearedBoard, newCurrentPiece, newCurrentPiece.position)
        : true

      if (isGameOver) {
        saveHighScore(newScore, newLevel, newLinesCleared)
      }

      return {
        ...prev,
        board: clearedBoard,
        currentPiece: isGameOver ? null : newCurrentPiece,
        nextPiece: newNextPiece,
        score: newScore,
        level: newLevel,
        linesCleared: newLinesCleared,
        isGameOver,
      }
    })
  }, [saveHighScore])

  // ゲームループの管理
  useEffect(() => {
    if (gameState.currentPiece && !gameState.isGameOver && !gameState.isPaused) {
      const interval = calculateDropInterval(gameState.level)
      gameLoopRef.current = setInterval(gameLoop, interval)
    } else {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current)
        gameLoopRef.current = null
      }
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current)
      }
    }
  }, [gameLoop, gameState.currentPiece, gameState.isGameOver, gameState.isPaused, gameState.level])

  return {
    board: gameState.board,
    currentPiece: gameState.currentPiece,
    nextPiece: gameState.nextPiece,
    score: gameState.score,
    level: gameState.level,
    linesCleared: gameState.linesCleared,
    isGameOver: gameState.isGameOver,
    isPaused: gameState.isPaused,
    startGame,
    resumeGame,
    pauseGame,
    restartGame,
    movePiece,
    rotatePiece: rotatePiece,
    dropPiece,
  }
}