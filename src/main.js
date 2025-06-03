import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy} from "./Player.js";
import { createTable, enemyBoardInteraction, showShips, showMiss, showHit} from "./Interface.js"

import "./style.css"

const player = new Player()
const playerBoard = document.querySelector("#playerBoard")
playerBoard.appendChild(createTable())

const enemy = new Enemy()
const enemyBoard = document.querySelector("#enemyBoard")
enemyBoard.appendChild(createTable())

player.gameboard.randomandomShips()
enemy.gameboard.randomandomShips()

enemy.gameboard.ships[2].sunk = true
player.gameboard.miss.push(["a",1])
enemy.gameboard.miss.push(["j",10])

showShips(player)
showShips(enemy)

player.gameboard.ships[0].hitsTaken.push(["a", 10])
enemy.gameboard.ships[0].hitsTaken.push(["a", 10])
showHit(player)
showHit(enemy)

showMiss(player)
showMiss(enemy)

enemyBoardInteraction()