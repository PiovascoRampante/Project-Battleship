import { Game } from "./Game.js";
import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy } from "./Player.js";
import { createTable, displayTables, appendTables } from "./Interface.js";

export { game };

import "./css/modal.css"
import "./css/style.css";

let game = new Game(1);


//displayTables(game.player, game.enemy);
