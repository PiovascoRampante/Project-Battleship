import { Enemy, Player } from "./Player.js";
import { displayTables, cleanGameContainer, gameConPlacement, gameConGame } from "./Interface.js"
import { Game } from "./Game.js";
export { cFormCheck, nextLtNextRt, nextTpNextBt, allCoords, nextAround, launchModal, launchDialogNewGame, game, readyF };

function cFormCheck(coord) {
    if (
        !Array.isArray(coord) ||
        coord.length !== 2 ||
        typeof coord[0] !== "string" ||
        typeof coord[1] !== "number"
    ) {
        throw new Error(
            "Invalid coord format"
        );
    }
    else if (Array.isArray(coord) ||
        coord.length === 2 ||
        typeof coord[0] === "string" ||
        typeof coord[1] === "number") {
        return true
    }
}

function nextLtNextRt(array) {
    console.log("array ltrt", array)
    if (array.every(subArr => Array.isArray(subArr) && subArr.length === 2) &&
        array.every(subArr => subArr[1] === array[0][1])
    ) {
        const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

        //hit piu a sinistra
        const sxHit = (() => {
            //determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
            let lowestI;
            let lowInCoord;
            //aggiorna lowestI e lowincoord
            array.forEach((coord) => {
                //index della lettera dell'attuale coord
                let cLetterIndex = letters.indexOf(coord[0]);
                //la prima coordinata verrà usata come riferimento
                if (lowestI === undefined && lowInCoord === undefined) {
                    lowestI = cLetterIndex;
                    lowInCoord = coord;
                } else if (cLetterIndex < lowestI) {
                    lowestI = cLetterIndex;
                    lowInCoord = coord;
                }
            });
            return lowInCoord;
        })();
        //hit piu a destra
        const dxHit = (() => {
            //determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
            let highestIndex;
            let highInCoord;
            //aggiorna lowestindex e lowincoord
            array.forEach((coord) => {
                //index della lettera dell'attuale coord
                let letterIndex = letters.indexOf(coord[0]);
                //la prima coordinata viene assegnata di default
                if (highestIndex === undefined && highInCoord === undefined) {
                    highestIndex = letterIndex;
                    highInCoord = coord;
                } else if (letterIndex > highestIndex) {
                    highestIndex = letterIndex;
                    highInCoord = coord;
                }
            });
            return highInCoord;
        })();
        //nuova coord + a sx
        const nextSxHit = (() => {
            if (sxHit[0] === "a") {
                return;
            } else {
                return [letters[letters.indexOf(sxHit[0]) - 1], sxHit[1]];
            }
        })();
        //nuova coord + a dx
        const nextDxHit = (() => {
            if (dxHit[0] === "j") {
                return;
            } else {
                return [letters[letters.indexOf(dxHit[0]) + 1], dxHit[1]];
            }
        })();
        //solo coordinate esistenti o vuoto,undefined fuori a/j non inseriti
        const avaibleCoord = (() => {
            let avaibleCoord = [];
            //inserisce solo se coordinate restituite sono definite
            if (nextSxHit) {
                avaibleCoord.push(nextSxHit);
            }
            if (nextDxHit) {
                avaibleCoord.push(nextDxHit);
            }
            return avaibleCoord;
        })();
        return avaibleCoord
    }
    //array non conforme
    else {
        throw new Error("passed array isnt a row of hit");

    }
}

function nextTpNextBt(array) {
    console.log("arraytpbt", array)
    if (array.every(subArr => Array.isArray(subArr) && subArr.length === 2) &&
        array.every(subArr => subArr[0] === array[0][0])
    ) {
        //hit + in alto
        const topHit = (() => {
            let lowestY;
            let topCoord;
            array.forEach((coord) => {
                if (lowestY === undefined && topCoord === undefined) {
                    lowestY = coord[1];
                    topCoord = coord;
                } else if (coord[1] < lowestY) {
                    lowestY = coord[1];
                    topCoord = coord;
                }
            });
            return topCoord;
        })();
        //hit + in basso
        const bottomHit = (() => {
            let highestY;
            let bottomCoord;
            array.forEach((coord) => {
                if (highestY === undefined && bottomCoord === undefined) {
                    highestY = coord[1];
                    bottomCoord = coord;
                } else if (coord[1] > highestY) {
                    highestY = coord[1];
                    bottomCoord = coord;
                }
            });
            return bottomCoord;
        })();
        //prendo coordinata piu sotto e ricavo cordinata sotto essa
        //se la cordinata sotto è gia 10 no
        const underBottomHit = (() => {
            if (bottomHit[1] === 10) {
                return;
            } else {
                return [bottomHit[0], bottomHit[1] + 1];
            }
        })();
        //coordinata sopra l'hit +in alto
        //se la cordinata sopra è gia 1 no
        const aboveTopHit = (() => {
            if (topHit[1] === 1) {
                return;
            } else {
                return [topHit[0], topHit[1] - 1];
            }
        })();

        //solo coordinate,o vuoto undefined non inseriti (undefined sono fuoribordo)
        const avaibleCoord = (() => {
            let avaibleCoord = [];
            //inserisce la variabile solo se è vera (ha restituito una cordinata e non undefine)
            if (aboveTopHit) {
                avaibleCoord.push(aboveTopHit);
            }
            if (underBottomHit) {
                avaibleCoord.push(underBottomHit);
            }
            return avaibleCoord;
        })();

        return avaibleCoord
    }
    //array non conforme
    else {
        throw new Error("passed array isnt a column of hit");

    }
}

function allCoords() {

    const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];


    const allCoords = (() => {
        let array = [];
        for (let i = 0; i < letters.length; i++) {
            for (let j = 1; j <= 10; j++) {
                array.push([letters[i], j]);
            }
        }
        return array;
    })();
    return allCoords
}

function nextAround(coord) {

    const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

    if (cFormCheck(coord)) {
        //nuova coord + a sx
        const nextSxCoord = (() => {
            if (coord[0] === "a") {
                return;
            } else {
                return [letters[letters.indexOf(coord[0]) - 1], coord[1]];
            }
        })();
        //nuova coord + a dx
        const nextDxCoord = (() => {
            if (coord[0] === "j") {
                return;
            } else {
                return [letters[letters.indexOf(coord[0]) + 1], coord[1]];
            }
        })();
        //nuova coord + in alto
        const nextTpCoord = (() => {
            if (coord[1] === 1) {
                return;
            } else {
                return [coord[0], coord[1] - 1];
            }
        })();
        //nuova coord + in basso
        const nextBtCoord = (() => {
            if (coord[1] === 10) {
                return;
            } else {
                return [coord[0], coord[1] + 1];
            }
        })();

        //solo coordinate esistenti,undefined fuori
        const avaibleCoord = (() => {
            let avaibleCoord = [];
            //inserisce solo se coordinate restituite sono definite
            if (nextSxCoord) {
                avaibleCoord.push(nextSxCoord);
            }
            if (nextDxCoord) {
                avaibleCoord.push(nextDxCoord);
            }
            if (nextTpCoord) {
                avaibleCoord.push(nextTpCoord);
            }
            if (nextBtCoord) {
                avaibleCoord.push(nextBtCoord);
            }
            return avaibleCoord;
        })();

        return avaibleCoord

    }
}

function launchModal(winner) {
    const modal = document.createElement("dialog")
    document.body.appendChild(modal)
    const winMsg = document.createElement("p")
    modal.appendChild(winMsg)
    winMsg.textContent = `${winner} WIN!`
    const question = document.createElement("p")
    modal.appendChild(question)
    question.textContent = "Do you want play again?"
    const btContainer = document.createElement("div")
    modal.appendChild(btContainer)
    const bYes = document.createElement("button")
    const bNo = document.createElement("button")
    btContainer.appendChild(bYes)
    btContainer.appendChild(bNo)
    bYes.textContent = "yes"
    bNo.textContent = "no"
    bNo.addEventListener("click", () => { modal.close() })
    bYes.addEventListener("click", () => {
        game.player = new Player()
        game.enemy = new Enemy()
        game.player.gameboard.randomandomShips();
        game.enemy.gameboard.randomandomShips();
        if (game.turn === "enemy") {
            game.enemy.gameboard.attackPlayer()
        }
        displayTables(game.player, game.enemy);
        modal.close()

    })

    modal.showModal()
}

function launchDialogNewGame() {
    const modal = document.createElement("dialog")
    document.body.appendChild(modal)
    const playerMsg = document.createElement("p")
    modal.appendChild(playerMsg)
    playerMsg.textContent = `how many player?`
    const btContainer = document.createElement("div")
    modal.appendChild(btContainer)
    const bP1 = document.createElement("button")
    const bP2 = document.createElement("button")
    btContainer.appendChild(bP1)
    btContainer.appendChild(bP2)
    bP1.textContent = "1 P"
    bP2.textContent = "2 P"
    bP1.addEventListener("click", () => {
        game = new Game(1)
        modal.close()
        gameConPlacement()
    })
    bP2.addEventListener("click", () => {
        game = new Game(2)
        modal.close()
        //pass
    })

    modal.showModal()
}

function readyF() {
    if (game.player2 instanceof Enemy) {
        cleanGameContainer()
        //piazza a caso navy enemy
        game.player2.gameboard.placeRandom()
        //monta interfaccia gioco
        gameConGame()
        //turno random
        game.randomTurn()
        //se turn enemy fa attackPlayer
        if (game.turn === "player2") { game.player2.gameboard.attackPlayer() }
    }
    else if (game.player2 instanceof Player && game.turn === "player1") {
        //se navi p1 piazzate
        //cambia turno 
        //chiama gameconplacement
        //dialog chiede pass p2
        
    }
    else if (game.player2 instanceof Player && game.turn === "player2") {
        //se navi p2 piazzate
        //turno random
        //chiama gamecongame
    }
}

let game











