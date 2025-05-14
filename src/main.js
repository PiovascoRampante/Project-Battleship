import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy } from "./Player.js";
import { createTable} from "./Interface.js"

import "./style.css"

const player = new Player() 
const enemy = new Enemy()

player.gameboard.placeShips(2, ["a", 1])
player.gameboard.placeShips(3, ["b", 1])
player.gameboard.placeShips(4, ["c", 1])
player.gameboard.placeShips(5, ["d", 1])



const playerBoard = document.querySelector("#playerBoard")
playerBoard.appendChild(createTable())
