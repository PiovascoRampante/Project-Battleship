import {Game} from "./Game.js"
import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy} from "./Player.js";
import { createTable, displayBoards, appendTables} from "./Interface.js"

export {game}

import "./style.css"

const game = new Game()
appendTables()

game.player.gameboard.randomandomShips()
game.enemy.gameboard.randomandomShips()

displayBoards(game.player, )

