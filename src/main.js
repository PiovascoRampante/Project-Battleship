import { Game } from "./Game.js";
import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy } from "./Player.js";
import { createTable, displayTables, appendTables } from "./Interface.js";

export { game };

import "./style.css";

const game = new Game();

//game.player.gameboard.changeDirection()
game.player.gameboard.placeShips(5, ["a", 1])
game.player.gameboard.placeShips(5, ["b", 1])

game.player.gameboard.receiveAttack(["a", 3])
game.player.gameboard.receiveAttack(["b", 3])


//game.player.gameboard.randomandomShips();

// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();
// game.enemy.gameboard.attackPlayer();

const ugo = document.createElement("button");
document.querySelector("#playerBoard").appendChild(ugo);
ugo.addEventListener("click", () => {
	game.enemy.gameboard.attackPlayer();
	displayTables(game.player, game.enemy);
});

displayTables(game.player, game.enemy);
