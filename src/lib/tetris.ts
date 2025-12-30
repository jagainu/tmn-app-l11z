import { Tetromino, PieceType, Position } from '@/types/tetris'

const BOARD_WIDTH = 10
const BOARD_HEIGHT = 20

// テトロミノの形状定義
const PIECES: Record<PieceType, { shape: number[][], color: string }> = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ],
    color: '#00f0f0'
  },
  O: {
    shape: [
      [1, 1],
      [1, 1]
    ],
    color: '#f0f000'
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    color: '#a000f0'
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0]
    ],
    color: '#00f000'
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0]
    ],
    color: '#f00000'
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    color: '#0000f0'
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0]
    ],
    color: '#f0a000'
  }
}

// 空のボードを作成
export function createEmptyBoard(): (PieceType | null)[][] {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null))
}

// ランダムなテトロミノを生成
export function createRandomPiece(): Tetromino {
  const types: PieceType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L']
  const type = types[Math.floor(Math.random() * types.length)]
  const piece = PIECES[type]
  
  return {
    type,
    shape: piece.shape,
    position: {
      x: Math.floor(BOARD_WIDTH / 2) - Math.floor(piece.shape[0].length / 2),
      y: 0
    },
    color: piece.color
  }
}

// ピースが配置可能かチェック
export function isValidPosition(
  board: (PieceType | null)[][],
  piece: Tetromino,
  position: Position
): boolean {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const newX = position.x + x
        const newY = position.y + y
        
        // 境界チェック
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return false
        }
        
        // 既存のピースとの衝突チェック
        if (newY >= 0 && board[newY][newX]) {
          return false
        }
      }
    }
  }
  
  return true
}

// ピースをボードに配置
export function placePiece(
  board: (PieceType | null)[][],
  piece: Tetromino
): (PieceType | null)[][] {
  const newBoard = board.map(row => [...row])
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const boardX = piece.position.x + x
        const boardY = piece.position.y + y
        
        if (boardY >= 0) {
          newBoard[boardY][boardX] = piece.type
        }
      }
    }
  }
  
  return newBoard
}

// ピースを回転
export function rotatePiece(piece: Tetromino): Tetromino {
  const size = piece.shape.length
  const rotatedShape = Array(size).fill(null).map(() => Array(size).fill(0))
  
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      rotatedShape[x][size - 1 - y] = piece.shape[y][x]
    }
  }
  
  return {
    ...piece,
    shape: rotatedShape
  }
}

// 完成したラインをチェック
export function findCompletedLines(board: (PieceType | null)[][]): number[] {
  const completedLines: number[] = []
  
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    if (board[y].every(cell => cell !== null)) {
      completedLines.push(y)
    }
  }
  
  return completedLines
}

// 完成したラインを削除
export function clearLines(
  board: (PieceType | null)[][],
  linesToClear: number[]
): (PieceType | null)[][] {
  const newBoard = board.filter((_, index) => !linesToClear.includes(index))
  
  // 削除した分だけ上に空のラインを追加
  const emptyLines = Array(linesToClear.length)
    .fill(null)
    .map(() => Array(BOARD_WIDTH).fill(null))
  
  return [...emptyLines, ...newBoard]
}

// スコア計算
export function calculateScore(linesCleared: number, level: number): number {
  const baseScores = [0, 40, 100, 300, 1200] // 0, 1, 2, 3, 4ライン
  return baseScores[linesCleared] * (level + 1)
}

// レベル計算
export function calculateLevel(totalLinesCleared: number): number {
  return Math.floor(totalLinesCleared / 10) + 1
}

// 落下間隔計算（ミリ秒）
export function calculateDropInterval(level: number): number {
  return Math.max(50, 1000 - (level - 1) * 100)
}

export const BOARD_CONSTANTS = {
  WIDTH: BOARD_WIDTH,
  HEIGHT: BOARD_HEIGHT
}