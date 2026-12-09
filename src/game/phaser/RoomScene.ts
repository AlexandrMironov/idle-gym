import Phaser from 'phaser'
import { movePlayer, playerRadius, room } from '../domain/world'

export class RoomScene extends Phaser.Scene {
  private position = { x: room.width / 2, y: room.height / 2 }
  private marker!: Phaser.GameObjects.Arc
  private arrows!: Phaser.Types.Input.Keyboard.CursorKeys
  private movementKeys!: Record<'W' | 'A' | 'S' | 'D', Phaser.Input.Keyboard.Key>

  create() {
    const keyboard = this.input.keyboard!
    this.arrows = keyboard.createCursorKeys()
    this.movementKeys = {
      W: keyboard.addKey('W'),
      A: keyboard.addKey('A'),
      S: keyboard.addKey('S'),
      D: keyboard.addKey('D'),
    }
    this.add.grid(room.width / 2, room.height / 2, room.width, room.height, 48, 48, 0x202c24, 1, 0x344337, 1)
    this.position = { x: room.width / 2, y: room.height / 2 }
    this.marker = this.add.circle(this.position.x, this.position.y, playerRadius, 0xcde68a)
  }

  update(_time: number, delta: number) {
    const { left, right, up, down } = this.arrows
    const { W, A, S, D } = this.movementKeys
    const direction = {
      x: Number(right.isDown || D.isDown) - Number(left.isDown || A.isDown),
      y: Number(down.isDown || S.isDown) - Number(up.isDown || W.isDown),
    }
    this.position = movePlayer(this.position, direction, Math.min(delta, 50) / 1000)
    this.marker.setPosition(this.position.x, this.position.y)
  }
}
