import { PieceType, Tetromino } from '@/types/tetris'

interface NextPieceProps {
  piece: Tetromino | null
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

export function NextPiece({ piece }: NextPieceProps) {
  if (!piece) {
    return (
      <div className="flex items-center justify-center h-24 bg-gray-800 border border-gray-600 rounded">
        <span className="text-gray-400 text-sm">次のピース</span>
      </div>
    )
  }

  const colorClass = CELL_COLORS[piece.type]

  return (
    <div className="flex items-center justify-center p-4 bg-gray-800 border border-gray-600 rounded">
      <div className="grid gap-0" style={{ gridTemplateColumns: `repeat(${piece.shape[0].length}, 1fr)` }}>
        {piece.shape.map((row, y) =>
          row.map((cell, x) => {
            const cellKey = `${x}-${y}`
            const isEmpty = cell === 0
            
            return (
              <div
                key={cellKey}
                className={`
                  w-4 h-4 border border-gray-700
                  ${isEmpty ? 'bg-transparent' : colorClass}
                `}
              />
            )
          })
        )}
      </div>
    </div>
  )
}