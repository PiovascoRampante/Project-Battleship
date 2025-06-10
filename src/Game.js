import { Enemy, Player } from "./Player.js";
export { Game };

class Game {
	constructor(parameters) {
		this.player = new Player();
		this.enemy = new Enemy();
		this.turn = (() => {
			return Math.random() < 0.5 ? "player" : "enemy";
		})();
	}
	changeTurn() {
		this.turn = this.turn === "player" ? "enemy" : "player"
	}
}
