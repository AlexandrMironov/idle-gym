export interface Point {
  x: number
  y: number
}

export const room = { width: 960, height: 540 }
export const playerRadius = 16
const playerSpeed = 220

export function movePlayer(position: Point, direction: Point, elapsedSeconds: number): Point {
  const distance = playerSpeed * elapsedSeconds / Math.max(1, Math.hypot(direction.x, direction.y))

  return {
    x: Math.min(room.width - playerRadius, Math.max(playerRadius, position.x + direction.x * distance)),
    y: Math.min(room.height - playerRadius, Math.max(playerRadius, position.y + direction.y * distance)),
  }
}
