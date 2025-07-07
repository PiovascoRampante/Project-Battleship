import { Enemy, Player } from "./Player.js";
import { game } from "./main.js";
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
		if (game.player.gameboard.fleetDestroyed()) {

			alert("enemy win")
		}
		else if (game.enemy.gameboard.fleetDestroyed()) {
			alert("player win")
		}
		else {
			this.turn = this.turn === "player" ? "enemy" : "player"
		}
	}
}
