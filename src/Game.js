import { Enemy, Player } from "./Player.js";
import { game, launchWinnerDialog } from "./tools.js";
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

	randomTurn() {
		this.turn = Math.random() < 0.5 ? "player1" : "player2";

	}
	//cambia turno,check winner,winner dialog
	changeTurn() {
		// if (game.player1.gameboard.fleetDestroyed()) {
		// 	let p2 = game.player2 instanceof Enemy ? "Enemy" : "player2"
		// 	launchWinnerDialog(`${p2}`)
		// }
		// else if (game.player2.gameboard.fleetDestroyed()) {
		// 	launchWinnerDialog("Player1")
		// }
		// else {
			this.turn = this.turn === "player2" ? "player1" : "player2"
		// }
	}
}
