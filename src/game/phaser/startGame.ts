import Phaser from 'phaser'
import { room } from '../domain/world'
import { RoomScene } from './RoomScene'

export function startGame(parent: HTMLElement): () => void {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: room.width,
    height: room.height,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: RoomScene,
  })

  return () => game.destroy(true)
}
