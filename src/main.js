import {Game} from "./Game.js"
import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy} from "./Player.js";
import { createTable, displayTables, appendTables} from "./Interface.js"

export {game}

import "./style.css"

const game = new Game()

game.player.gameboard.randomandomShips()
game.enemy.gameboard.randomandomShips()
console.log(game.enemy.gameboard.ships)



displayTables(game.player, game.enemy)

