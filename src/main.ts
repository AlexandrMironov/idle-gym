import { startGame } from './game/phaser/startGame'
import './style.css'

const viewport = document.querySelector<HTMLElement>('#game')

if (!viewport) {
  throw new Error('Missing game viewport')
}

const stopGame = startGame(viewport)
import.meta.hot?.dispose(stopGame)
