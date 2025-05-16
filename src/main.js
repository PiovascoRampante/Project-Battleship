import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy } from "./Player.js";
import { createTable, showShips} from "./Interface.js"

import "./style.css"

const player = new Player()

player.gameboard.placeShips(3, ["b", 1])





const playerBoard = document.querySelector("#playerBoard")
playerBoard.appendChild(createTable())

showShips(player)
