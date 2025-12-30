import { PieceType, Tetromino } from '@/types/tetris'
import { placePiece } from '@/lib/tetris'

interface GameBoardProps {
  board: (PieceType | null)[][]
  currentPiece: Tetromino | null
}

const CELL_COLORS: Record<PieceType, string> = {
  I: 'bg-cyan-400',
  O: 'bg-yellow-400',
  T: 'bg-purple-400',
  S: 'bg-green-400',
  Z: 'bg-red-400',
  J: 'bg-blue-400',
  L: 'bg-orange-400',
}

export function GameBoard({ board, currentPiece }: GameBoardProps) {
  // 現在のピースを含むボードを作成
  const displayBoard = currentPiece
    ? placePiece(board, currentPiece)
    : board

  return (
    <div className="relative bg-black border-2 border-gray-600 p-2">
      <div className="grid grid-cols-10 gap-0">
        {displayBoard.map((row, y) =>
          row.map((cell, x) => {
            const cellKey = `${x}-${y}`
            const isEmpty = cell === null
            const colorClass = isEmpty ? 'bg-gray-900' : CELL_COLORS[cell]
            
            return (
              <div
                key={cellKey}
                className={`
                  w-6 h-6 border border-gray-700 transition-colors duration-75
                  ${colorClass}
                  ${isEmpty ? 'border-gray-800' : 'border-gray-600'}
                `}
              />
            )
          })
        )}
      </div>
    </div>
  )
}