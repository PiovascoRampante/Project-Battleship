import { Game } from "./Game.js";
import { Gameboard } from "./Gameboard.js";
import { Ship } from "./Ship.js";
import { Player, Enemy } from "./Player.js";
import { createTable, refreshTables, appendTables, } from "./Interface.js";


import "./css/modal.css"
import "./css/style.css";
import { game, launchWinnerDialog } from "./tools.js";


let ugo = document.createElement("button")
ugo.textContent = "ugo"
ugo.addEventListener("click", () => {
    (console.log("hello"

    ))
})
document.body.appendChild(ugo)
