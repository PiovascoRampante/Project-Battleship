import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
export {Player, Enemy}

class Player {
	constructor() {
    this.gameboard = new Gameboard()
	}
}

class Enemy {
	constructor() {
    this.gameboard = new Gameboard()
	}
	
}
