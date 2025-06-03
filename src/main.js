import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy} from "./Player.js";
import { createTable, enemyBoardInteraction, showShips} from "./Interface.js"

import "./style.css"

const player = new Player()
const playerBoard = document.querySelector("#playerBoard")
playerBoard.appendChild(createTable())

const enemy = new Enemy()
const enemyBoard = document.querySelector("#enemyBoard")
enemyBoard.appendChild(createTable())

player.gameboard.randomandomShips()
enemy.gameboard.randomandomShips()
enemy.gameboard.ships[0].sunk = true
showShips(player)
showShips(enemy)
enemyBoardInteraction()