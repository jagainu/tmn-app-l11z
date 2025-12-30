export type PieceType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'

export interface Position {
  x: number
  y: number
}

export interface Tetromino {
  type: PieceType
  shape: number[][]
  position: Position
  color: string
}

export interface GameState {
  board: (PieceType | null)[][]
  currentPiece: Tetromino | null
  nextPiece: Tetromino | null
  score: number
  level: number
  linesCleared: number
  isGameOver: boolean
  isPaused: boolean
}

export interface HighScore {
  score: number
  date: string
  level: number
  linesCleared: number
}