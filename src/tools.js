import { Enemy, Player } from "./Player.js";
import { refreshTables, cleanGameContainer, gameConPlacement, gameConGame } from "./Interface.js"
import { Game } from "./Game.js";
export { cFormCheck, nextLtNextRt, nextTpNextBt, allCoords, nextAround, launchWinnerDialog, launchDialogNewGame, game, readyF, checkPassDialog };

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

function launchWinnerDialog(winner) {
    const modal = document.createElement("dialog")
    modal.id = "winnerDialog"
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
    bNo.addEventListener("click", () => {
        modal.close()
    })
    bYes.addEventListener("click", () => {
        launchDialogNewGame()
        modal.close()
    })


    modal.showModal()
}

function launchDialogNewGame() {
    //chiude winnerDialog se cè
    const winnerDialog = document.querySelector("#winnerDialog")
    if (winnerDialog) { winnerDialog.close() }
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
        modal.remove()
        gameConPlacement()
    })
    bP2.addEventListener("click", () => {
        game = new Game(2)
        modal.close()
        modal.remove()
        choosePassDialog()
    })

    modal.showModal()
}

// dialog choose pass
function choosePassDialog() {
    // Crea il dialog
    const dialog = document.createElement('dialog');
    // msg
    const msg = document.createElement('p');
    msg.textContent = "PLAYER1's password";
    dialog.appendChild(msg);
    // Input password
    const input = document.createElement('input');
    input.style.marginBottom = "1em"
    input.type = 'password';
    input.name = 'password';
    input.placeholder = 'insert password';
    input.required = true;
    dialog.appendChild(input);
    // Contenitore bottoni
    const buttonContainer = document.createElement('div');
    buttonContainer.style.display = 'flex';
    buttonContainer.style.justifyContent = 'center';
    buttonContainer.style.justifyContent = 'space-evenly';
    // Bottone Annulla
    const cancelBtn = document.createElement("button");
    cancelBtn.type = 'submit';
    cancelBtn.value = 'cancel';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.addEventListener("click", () => {
        dialog.close()
        dialog.remove()
    })
    buttonContainer.appendChild(cancelBtn);
    // Bottone Conferma chiama dialog x p2
    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'submit';
    confirmBtn.value = 'ok';
    confirmBtn.textContent = 'Confirm';
    buttonContainer.appendChild(confirmBtn);
    confirmBtn.addEventListener('click', () => {
        if (input.value) {
            const password = input.value;
            window.sessionStorage.setItem("p1Pass", `${password}`)
            //dialog p2
            function dialogp2pass() {
                // Crea il dialog
                const dialog = document.createElement('dialog');
                // msg
                const msg = document.createElement('p');
                msg.textContent = "PLAYER2's password";
                dialog.appendChild(msg);
                // Input password
                const input = document.createElement('input');
                input.style.marginBottom = "1em"
                input.type = 'password';
                input.name = 'password';
                input.placeholder = 'insert password';
                input.required = true;
                dialog.appendChild(input);
                // Contenitore bottoni
                const buttonContainer = document.createElement('div');
                buttonContainer.style.display = 'flex';
                buttonContainer.style.justifyContent = 'space-evenly';
                // Bottone Annulla
                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'submit';
                cancelBtn.value = 'cancel';
                cancelBtn.textContent = 'Cancel';
                cancelBtn.addEventListener("click", () => {
                    dialog.close()
                    dialog.remove()
                })
                buttonContainer.appendChild(cancelBtn);

                // Bottone Conferma
                const confirmBtn = document.createElement('button');
                confirmBtn.type = 'submit';
                confirmBtn.value = 'ok';
                confirmBtn.textContent = 'Confirm';
                buttonContainer.appendChild(confirmBtn);
                confirmBtn.addEventListener('click', () => {
                    if (input.value) {
                        const password = input.value;
                        window.sessionStorage.setItem("p2Pass", `${password}`)
                        checkPassDialog()
                    }

                    dialog.close()
                    dialog.remove(); // Rimuove il dialog dal DOM
                });
                dialog.appendChild(buttonContainer);
                document.body.appendChild(dialog);

                // Gestione dell'evento "Invio" per attivare il bottone di conferma
                input.addEventListener("keydown", function (event) {
                    if (event.key === "Enter") {
                        event.preventDefault(); // Impedisce il comportamento predefinito (es. submit del form)
                        confirmBtn.click(); // Simula il click sul bottone di conferma
                    }
                });

                // Mostra il dialog
                dialog.showModal();

            }
            dialogp2pass()
        }
        dialog.close()
        dialog.remove(); // Rimuove il dialog dal DOM
    });
    dialog.appendChild(buttonContainer);
    document.body.appendChild(dialog);
    // Gestione dell'evento "Invio" per attivare il bottone di conferma
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault(); // Impedisce il comportamento predefinito (es. submit del form)
            confirmBtn.click(); // Simula il click sul bottone di conferma
        }
    });

    // Mostra il dialog
    dialog.showModal();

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
        cleanGameContainer()
        game.changeTurn()
        checkPassDialog()
    }
    else if (game.player2 instanceof Player && game.turn === "player2") {
        cleanGameContainer()
        game.randomTurn()
        checkPassDialog()
    }
}
//dialog chiede pass del player in turno
function checkPassDialog() {
    // Crea il dialog
    const dialog = document.createElement('dialog');
    document.body.appendChild(dialog)
    dialog.showModal()
    // msg
    const msg = document.createElement('p');
    const actualPlayer = game.turn
    msg.textContent = "insert " + `${actualPlayer}'s ` + "password";
    dialog.appendChild(msg);
    // Input password
    const input = document.createElement('input');
    input.id = "inputPass"
    input.style.marginBottom = "1em"
    input.type = 'password';
    input.name = 'password';
    input.placeholder = 'insert password';
    input.required = true;
    dialog.appendChild(input);
    // Imposta il focus sull'input automaticamente
    input.focus();
    // Contenitore bottoni
    const buttonContainer = document.createElement('div');
    dialog.appendChild(buttonContainer)
    buttonContainer.style.display = 'flex';
    buttonContainer.style.justifyContent = 'center';
    buttonContainer.style.justifyContent = 'space-evenly';
    // Bottone Conferma
    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'submit';
    confirmBtn.value = 'ok';
    confirmBtn.textContent = 'Confirm';
    buttonContainer.appendChild(confirmBtn);
    confirmBtn.addEventListener("click", () => {
        //se pass corretta e 0 navi,interfaccia piazza navi
        if (checkPass() && game[actualPlayer].gameboard.ships.length === 0) {
            dialog.close()
            dialog.remove()
            gameConPlacement()
        }
        //se pass corretta e ci sono navi,interfaccia game
        else if (checkPass() && game[actualPlayer].gameboard.ships.length > 0) {
            dialog.close()
            dialog.remove()
            gameConGame()
        }
    })
    // Gestione dell'evento "Invio" per attivare il bottone di conferma
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault(); // Impedisce il comportamento predefinito (es. submit del form)
            confirmBtn.click(); // Simula il click sul bottone di conferma
        }
    });

}
//
function checkPass() {
    const input = document.querySelector("#inputPass")
    const actualPlayer = game.turn
    if (actualPlayer === "player1" && window.sessionStorage.p1Pass === input.value) {
        return true
    }
    else if (actualPlayer === "player2" && window.sessionStorage.p2Pass === input.value) {
        return true
    }
    else { return false }
}

let game











