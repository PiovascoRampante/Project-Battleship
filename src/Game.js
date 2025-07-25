import { Enemy, Player } from "./Player.js";
import { game } from "./main.js";
import { launchModal } from "./tools.js";
export { Game };

class Game {
	constructor(players) {
		this.player1 = new Player();
		this.player2 = (() => {
			if (players === 1) { return new Enemy() }
			else if (players === 2) { return new Player() }
		})()
		this.turn = "player1"
	}

	radomTurn() {
		this.turn = Math.random() < 0.5 ? "player1" : "player2";

	}

	changeTurn() {
		// if (game.player.gameboard.fleetDestroyed()) {

		// 	launchModal("Enemy")
		// }
		// else if (game.enemy.gameboard.fleetDestroyed()) {
		// 	launchModal("Player")
		// }
		// else {
		this.turn = this.turn === "player" ? "player1" : "player2"
		//}
	}
}
