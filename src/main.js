import { Game } from "./Game.js";
import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy } from "./Player.js";
import { createTable, displayTables, appendTables } from "./Interface.js";

export { game };

import "./css/modal.css"
import "./css/style.css";

let game = new Game();
game.player.gameboard.randomandomShips();
game.enemy.gameboard.randomandomShips();
if (game.turn === "enemy") {
    game.enemy.gameboard.attackPlayer()
}

    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()
    game.enemy.gameboard.attackPlayer()




displayTables(game.player, game.enemy);
