export { appendTables, refreshTables, cleanGameContainer, gameConPlacement, gameConGame };
import { checkPassDialog, launchDialogNewGame, readyF } from "./tools.js";
import { Enemy, Player } from "./Player.js";
import { game } from "./tools.js";

import hit from "./icon/hit.gif";
import miss from "./icon/miss.png";
import sight from "./icon/sight.png";

import ship2o from "./icon/ship2o.png";
import ship2v from "./icon/ship2v.png";
import ship3o from "./icon/ship3o.png";
import ship3v from "./icon/ship3v.png";
import ship4o from "./icon/ship4o.png";
import ship4v from "./icon/ship4v.png";
import ship5o from "./icon/ship5o.png";
import ship5v from "./icon/ship5v.png";

//bt start new game
function btStartNwG() {
	const btStartNwG = document.createElement("button")
	btStartNwG.textContent = "Start new game"
	btStartNwG.id = "btStartNwG"
	//appende comw 2°child nel body
	document.body.insertBefore(btStartNwG, document.body.children[1]);
	//elistener
	btStartNwG.addEventListener("click", () => {
		launchDialogNewGame();
	});

}
btStartNwG()

function showShips() {
	let currentP;
	let opponent;

	if (game.player2 instanceof Enemy) {
		currentP = "player1";
		opponent = "player2";
	} else if (game.player2 instanceof Player) {
		if (game.turn === "player1") {
			currentP = "player1";
			opponent = "player2";
		}
		else if (game.turn === "player2") {
			currentP = "player2";
			opponent = "player1";
		}
	}

	//mostra navi	LEFTSIDE
	game[currentP].gameboard.ships.forEach((ship) => {
		const image = document.createElement("img");
		const table = document.querySelector("#playerTable");
		table.appendChild(image);
		//restituisce direzione ship
		function checkDirection(ship) {
			if (ship.location[0][0] === ship.location[1][0]) {
				return "vertical";
			} else if (ship.location[0][1] === ship.location[1][1]) {
				return "horizontal";
			}
		}
		//in base a length e direzione seleziona src per immagine
		function chooseImage() {
			const shipDirection = checkDirection(ship);
			switch (ship.length) {
				case 2:
					if (shipDirection === "vertical") {
						image.src = ship2v;
					} else if (shipDirection === "horizontal") {
						image.src = ship2o;
					}

					break;
				case 3:
					if (shipDirection === "vertical") {
						image.src = ship3v;
					} else if (shipDirection === "horizontal") {
						image.src = ship3o;
					}
					break;
				case 4:
					if (shipDirection === "vertical") {
						image.src = ship4v;
					} else if (shipDirection === "horizontal") {
						image.src = ship4o;
					}
					break;
				case 5:
					if (shipDirection === "vertical") {
						image.src = ship5v;
					} else if (shipDirection === "horizontal") {
						image.src = ship5o;
					}
					break;
			}
		}

		//restituisce numeri gridline dell'area da assegnare alla nave
		function calculateArea(ship) {
			const startCoord = ship.location[0];
			const endCoord = ship.location[ship.location.length - 1];

			//restituisce gridlines di una coordinata
			function fromCoordToLines(coord) {
				const letters = {
					a: ["2", "3"],
					b: ["3", "4"],
					c: ["4", "5"],
					d: ["5", "6"],
					e: ["6", "7"],
					f: ["7", "8"],
					g: ["8", "9"],
					h: ["9", "10"],
					i: ["10", "11"],
					j: ["11", "12"],
				};
				const numbers = {
					1: ["2", "3"],
					2: ["3", "4"],
					3: ["4", "5"],
					4: ["5", "6"],
					5: ["6", "7"],
					6: ["7", "8"],
					7: ["8", "9"],
					8: ["9", "10"],
					9: ["10", "11"],
					10: ["11", "12"],
				};
				let lines = [];
				lines.push(numbers[coord[1]][0]); //row start
				lines.push(letters[coord[0]][0]); //column-start
				lines.push(numbers[coord[1]][1]); //row-end
				lines.push(letters[coord[0]][1]); //column-end
				return lines;
			}
			//grid-area: row-start / column-start / row-end / column-end;

			//restituisce gridlines di che occuperà la nave
			function fromLinesToMacroL() {
				let startLines = fromCoordToLines(startCoord);
				let endLines = fromCoordToLines(endCoord);

				let macroL = [
					Math.min(startLines[0], endLines[0]), // Min row-start
					Math.min(startLines[1], endLines[1]), // Min col-start
					Math.max(startLines[2], endLines[2]), // Max row-end
					Math.max(startLines[3], endLines[3]), // Max col-end
				];
				return macroL;
			}

			return fromLinesToMacroL();
		}

		chooseImage();
		//assegna grid area e trasforma da array con numeri a stringa corretta
		image.style.gridArea = calculateArea(ship)
			.toString()
			.replaceAll(",", "/");
		image.style.width = "100%";
		image.style.height = "100%";
		//offusca se affondata
		if (ship.sunk) {
			image.style.filter = "brightness(10%)";
		}
	});
	//mostra solo navi affondate	RIGHTSIDE
	game[opponent].gameboard.ships.forEach((ship) => {
		if (ship.sunk) {
			const image = document.createElement("img");
			const table = document.querySelector("#enemyTable");
			table.appendChild(image);
			//restituisce direzione ship
			function checkDirection(ship) {
				if (ship.location[0][0] === ship.location[1][0]) {
					return "vertical";
				} else if (ship.location[0][1] === ship.location[1][1]) {
					return "horizontal";
				}
			}
			//in base a length e direzione carica src immagine
			function chooseImage() {
				const shipDirection = checkDirection(ship);
				switch (ship.length) {
					case 2:
						if (shipDirection === "vertical") {
							image.src = ship2v;
						} else if (shipDirection === "horizontal") {
							image.src = ship2o;
						}

						break;
					case 3:
						if (shipDirection === "vertical") {
							image.src = ship3v;
						} else if (shipDirection === "horizontal") {
							image.src = ship3o;
						}
						break;
					case 4:
						if (shipDirection === "vertical") {
							image.src = ship4v;
						} else if (shipDirection === "horizontal") {
							image.src = ship4o;
						}
						break;
					case 5:
						if (shipDirection === "vertical") {
							image.src = ship5v;
						} else if (shipDirection === "horizontal") {
							image.src = ship5o;
						}
						break;
				}
			}

			//restituisce numeri gridline dell'area da assegnare alla nave
			function calculateArea(ship) {
				const startCoord = ship.location[0];
				const endCoord = ship.location[ship.location.length - 1];

				//restituisce gridlines di una coordinata
				function fromCoordToLines(coord) {
					const letters = {
						a: ["2", "3"],
						b: ["3", "4"],
						c: ["4", "5"],
						d: ["5", "6"],
						e: ["6", "7"],
						f: ["7", "8"],
						g: ["8", "9"],
						h: ["9", "10"],
						i: ["10", "11"],
						j: ["11", "12"],
					};
					const numbers = {
						1: ["2", "3"],
						2: ["3", "4"],
						3: ["4", "5"],
						4: ["5", "6"],
						5: ["6", "7"],
						6: ["7", "8"],
						7: ["8", "9"],
						8: ["9", "10"],
						9: ["10", "11"],
						10: ["11", "12"],
					};
					let lines = [];
					lines.push(numbers[coord[1]][0]); //row start
					lines.push(letters[coord[0]][0]); //column-start
					lines.push(numbers[coord[1]][1]); //row-end
					lines.push(letters[coord[0]][1]); //column-end
					return lines;
				}
				//grid-area: row-start / column-start / row-end / column-end;

				//restituisce gridlines di che occuperà la nave
				function fromLinesToMacroL() {
					let startLines = fromCoordToLines(startCoord);
					let endLines = fromCoordToLines(endCoord);

					let macroL = [
						Math.min(startLines[0], endLines[0]), // Min row-start
						Math.min(startLines[1], endLines[1]), // Min col-start
						Math.max(startLines[2], endLines[2]), // Max row-end
						Math.max(startLines[3], endLines[3]), // Max col-end
					];
					return macroL;
				}

				return fromLinesToMacroL();
			}

			chooseImage();
			//assegna grid area e trasforma da array con numeri a stringa corretta
			image.style.gridArea = calculateArea(ship)
				.toString()
				.replaceAll(",", "/");
			image.style.width = "100%";
			image.style.height = "100%";
			//offusca se affondata
			if (ship.sunk) {
				image.style.filter = "brightness(10%)";
			}
		}
	});

}

function createTable() {
	const table = document.createElement("div");
	table.className = "table";
	const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

	//crea 11x11 div poi dal secondo al 13 da id lettera,dal 14 in poi..

	for (let index = 0; index < 122; index++) {
		const div = document.createElement("div");
		table.appendChild(div);
	}
	//imposta intestazione colonne,classi e id letter
	for (let index = 2; index < 12; index++) {
		const div = table.querySelector(`:nth-child(${index})`);
		div.className = "letter";
		div.textContent = `${alphabet[index - 2]}`.toUpperCase();
	}
	//parte dalla dodici ed ogni 11 da numero
	let counter = 1;
	for (let index = 12; index < 122; index += 11) {
		const div = table.querySelector(`:nth-child(${index})`);
		div.className = "number";
		div.textContent = `${counter}`;
		counter++;
	}
	//deve dare ai div la classe square e l'id con coordinate
	for (let row = 0; row < 10; row++) {
		for (let col = 0; col < 10; col++) {
			// Calcola l'indice del div nella griglia (escludendo la prima riga e colonna)
			const index = (row + 1) * 11 + (col + 2);
			const div = table.querySelector(`:nth-child(${index})`);
			div.className = "square";
			div.dataset.coord = `${alphabet[col]}${row + 1}`;
			div.style.gridArea = ` ${alphabet[col]}${row + 1}`;
		}
	}
	return table;
}

function appendTables() {
	//rimuove table esistente se ce; ne mette una nuova
	const playerBoard = document.querySelector("#playerBoard");
	const enemyBoard = document.querySelector("#enemyBoard");

	if (playerBoard.querySelector(".table:first-child")) {
		const playerTableChild = playerBoard.querySelector(".table:first-child");
		playerBoard.removeChild(playerTableChild);
		playerBoard.appendChild(createTable());
	} else {
		playerBoard.appendChild(createTable());
	}

	if (enemyBoard.querySelector(".table:first-child")) {
		const enemyTableChild = enemyBoard.querySelector(".table:first-child");
		enemyBoard.removeChild(enemyTableChild);
		enemyBoard.appendChild(createTable());
	} else {
		enemyBoard.appendChild(createTable());
	}
}

function showMiss() {

	let currentP;
	let opponent;

	if (game.player2 instanceof Enemy) {
		currentP = "player1";
		opponent = "player2";
	} else if (game.player2 instanceof Player) {
		if (game.turn === "player1") {
			currentP = "player1";
			opponent = "player2";
		}
		else if (game.turn === "player2") {
			currentP = "player2";
			opponent = "player1";
		}
	}

	//
	game[currentP].gameboard.miss.forEach((coord) => {
		//select square
		const sqDataCoord = coord.toString().replace(",", "");
		const sq = document.querySelector(
			`#playerTable [data-coord="${sqDataCoord}"]`
		);
		//crea image
		const image = document.createElement("img");
		//append image
		sq.appendChild(image);
		//square rule
		sq.style.position = "relative";
		//image rules
		image.src = miss;
		image.style.width = "90%";
		image.style.height = "90%";
		image.style.position = "absolute";
		image.style.top = "50%";
		image.style.left = "50%";
		image.style.transform = "translate(-50%, -50%)";
	});
	//
	game[opponent].gameboard.miss.forEach((coord) => {
		//select square
		const sqDataCoord = coord.toString().replace(",", "");
		const sq = document.querySelector(
			`#enemyTable [data-coord="${sqDataCoord}"]`
		);
		//crea image
		const image = document.createElement("img");
		//append image
		sq.appendChild(image);
		//square rule
		sq.style.position = "relative";
		//image rules
		image.src = miss;
		image.style.width = "90%";
		image.style.height = "90%";
		image.style.position = "absolute";
		image.style.top = "50%";
		image.style.left = "50%";
		image.style.transform = "translate(-50%, -50%)";
	});

}

function showHit() {

	let currentP;
	let opponent;

	if (game.player2 instanceof Enemy) {
		currentP = "player1";
		opponent = "player2";
	} else if (game.player2 instanceof Player) {
		if (game.turn === "player1") {
			currentP = "player1";
			opponent = "player2";
		}
		else if (game.turn === "player2") {
			currentP = "player2";
			opponent = "player1";
		}
	}
	game[currentP].gameboard.ships.forEach((ship) => {
		if (ship.hitsTaken.length > 0 && !ship.sunk) {
			ship.hitsTaken.forEach((coord) => {
				//select square
				const sqDataCoord = coord.toString().replace(",", "");
				const sq = document.querySelector(
					`#playerTable [data-coord="${sqDataCoord}"]`
				);
				//crea image
				const image = document.createElement("img");
				//append image
				sq.appendChild(image);
				//square rule
				sq.style.position = "relative";
				//image rules
				image.src = hit;
				image.style.width = "100%";
				image.style.height = "100%";
				image.style.position = "absolute";
				image.style.top = "45%";
				image.style.left = "50%";
				image.style.transform = "translate(-50%, -50%)";
			});
		}
	});
	//itera su tutte le navi
	game[opponent].gameboard.ships.forEach((ship) => {
		//se a nave ha preso almeno un colpo e non è sunk
		if (ship.hitsTaken.length > 0 && !ship.sunk) {
			//itera su ogni coordinata di colpo preso
			ship.hitsTaken.forEach((coord) => {
				//select square
				const sqDataCoord = coord.toString().replace(",", "");
				const sq = document.querySelector(
					`#enemyTable [data-coord="${sqDataCoord}"]`
				);
				//crea image
				const image = document.createElement("img");
				//append image
				sq.appendChild(image);
				//square rule
				sq.style.position = "relative";
				//image rules
				image.src = hit;
				image.style.width = "100%";
				image.style.height = "100%";
				image.style.position = "absolute";
				image.style.top = "45%";
				image.style.left = "50%";
				image.style.transform = "translate(-50%, -50%)";
			});
		}
	});
}

//funzione da attivare dopo show miss hit ship..
//fa chiamare receive attack cliccando
//solo se turn è di player
function enemyTableInteraction() {

	const squares = document.querySelectorAll("#enemyTable .square");
	squares.forEach((sq) => {
		//imposta mirino solo se div non ha child (miss,hit,sunked ship)
		if (!sq.hasChildNodes()) {
			//toglie sempre il cursore
			sq.style.cursor = "none";
			//crea immagine
			const image = document.createElement("img");
			//rule div
			sq.style.position = "relative";
			//rule image
			image.src = sight;
			image.style.width = "140%";
			image.style.height = "140%";
			image.style.position = "absolute";
			image.style.top = "50%";
			image.style.left = "50%";
			image.style.transform = "translate(-50%, -50%)";
			//event mirino
			sq.addEventListener("mouseover", () => {
				sq.appendChild(image);
			});
			sq.addEventListener("mouseleave", () => {
				sq.removeChild(image);
			});

			//event chiama hit
			sq.addEventListener("click", () => {
				let currentP;
				let opponent;

				if (game.player2 instanceof Enemy) {
					currentP = "player1";
					opponent = "player2";
				} else if (game.player2 instanceof Player) {
					if (game.turn === "player1") {
						currentP = "player1";
						opponent = "player2";
					}
					else if (game.turn === "player2") {
						currentP = "player2";
						opponent = "player1";
					}
				}
				//ricava da square data le coordinate nel formato esatto
				let coordToAttack = fromStringToCoord(sq.dataset.coord);
				//chiamata  receiveattack con coord
				game[opponent].gameboard.receiveAttack(coordToAttack);
				//single p chiama attacco enemy cambia turno
				if (game.player2 instanceof Enemy) {
					game.player2.gameboard.attackPlayer();
					//cambia turno
					game.changeTurn();
					gameConGame()
				}
				//multi p
				if (game.player2 instanceof Player) {
					//visualizza effetto attacco con tsble non interagibile
					gameConGame("no interaction")
					//solo se opponent ha ancora navi,si continua
					if (!game[opponent].gameboard.fleetDestroyed()) {
						setTimeout(() => {
							//cambia turno
							game.changeTurn();
							cleanGameContainer()
							checkPassDialog()
						}, 2000);
					}
				}
			});
		}
	});

}

function refreshTables() {
	gameConGame();
	showMiss()
	showShips()
	showHit()
	enemyTableInteraction();
}
//svuota gamec
function cleanGameContainer() {
	const gameContainer = document.querySelector(".gameContainer");
	while (gameContainer.firstChild) {
		gameContainer.removeChild(gameContainer.firstChild);
	}
}
//appende ui per piazzare ship
function gameConPlacement() {
	//CONTIENE TUTTE REGOLE CSS DEL COMPONENTE
	//svuota gamecontainer
	cleanGameContainer();
	//ltside rtside
	const ltSide = document.createElement("div");
	ltSide.id = "ltSide";
	const rtSide = document.createElement("div");
	rtSide.id = "rtSide";
	const gameContainer = document.querySelector(".gameContainer");
	gameContainer.appendChild(ltSide);
	gameContainer.appendChild(rtSide);
	//do direction a gamecontainer
	gameContainer.dataset.direction = "horizontal";
	//table
	const table = createTable();
	ltSide.appendChild(table);
	//btscontainer iconscontainer
	const btsContainer = document.createElement("div");
	btsContainer.id = "btsContainer";
	btsContainer.style.display = "flex"
	btsContainer.style.flexDirection = "column"
	const iconsContainer = document.createElement("div");
	iconsContainer.id = "iconsContainer";
	iconsContainer.style.display = "flex";
	iconsContainer.style.flexDirection =
		gameContainer.dataset.direction === "horizontal" ? "column" : "row";
	iconsContainer.style.justifyContent = "start";
	iconsContainer.style.alignContent = "start";
	//appesi
	rtSide.appendChild(btsContainer);
	rtSide.appendChild(iconsContainer);
	//2 buttons
	//bt change direction
	const btChgDir = document.createElement("button");
	btChgDir.id = "btChgDir";
	btChgDir.textContent = "Change Direction";
	btChgDir.addEventListener("click", () => {
		gameContainer.dataset.direction =
			gameContainer.dataset.direction === "horizontal"
				? "vertical"
				: "horizontal";
		iconsContainer.style.flexDirection =
			gameContainer.dataset.direction === "horizontal" ? "column" : "row";
		showShipsToPlace();
	});
	btsContainer.appendChild(btChgDir);
	//bt autoplace
	const btAutoPlace = document.createElement("button");
	btAutoPlace.id = "btAutoPlace";
	btAutoPlace.textContent = "Automatic Placecement";
	btAutoPlace.addEventListener("click", () => {
		//restituisce game turn
		const currentPlayer = (() => {
			return game.turn;
		})();
		game[currentPlayer].gameboard.placeRandom();
		showShipsPlaced();
		//rimuove icons container
		iconsContainer.remove()
		//rimuove btChgDir
		btChgDir.remove()
	});
	btsContainer.appendChild(btAutoPlace);
	//contenitori singoli
	const iconCont5 = document.createElement("div");
	const iconCont4 = document.createElement("div");
	const iconCont3 = document.createElement("div");
	const iconCont2 = document.createElement("div");
	const iconCont1 = document.createElement("div");
	iconsContainer.appendChild(iconCont5);
	iconsContainer.appendChild(iconCont4);
	iconsContainer.appendChild(iconCont3);
	iconsContainer.appendChild(iconCont2);
	iconsContainer.appendChild(iconCont1);

	const ship5 = document.createElement("img");
	const ship4 = document.createElement("img");
	const ship3 = document.createElement("img");
	const ship2 = document.createElement("img");
	const ship1 = document.createElement("img");

	ship5.id = "ship5";
	ship4.id = "ship4";
	ship3.id = "ship3";
	ship2.id = "ship2";
	ship1.id = "ship1";

	iconCont5.appendChild(ship5);
	iconCont4.appendChild(ship4);
	iconCont3.appendChild(ship3);
	iconCont2.appendChild(ship2);
	iconCont1.appendChild(ship1);

	dragDrop();
	showShipsToPlace();
}

function showShipsToPlace() {
	const iconsContainer = document.querySelector("#iconsContainer");
	//discendeza evita che cambi anche immagini in table
	const ship5 = document.querySelector("#iconsContainer #ship5");
	const ship4 = document.querySelector("#iconsContainer #ship4");
	const ship3 = document.querySelector("#iconsContainer #ship3");
	const ship2 = document.querySelector("#iconsContainer #ship2");
	const ship1 = document.querySelector("#iconsContainer #ship1");
	if (iconsContainer.style.flexDirection === "column") {
		if (ship5) {
			ship5.src = ship5o;
			ship5.style.width = "150px";
			ship5.style.height = "30px";
		}
		if (ship4) {
			ship4.src = ship4o;
			ship4.style.width = "120px";
			ship4.style.height = "30px";
		}
		if (ship3) {
			ship3.src = ship3o;
			ship3.style.width = "90px";
			ship3.style.height = "30px";
		}
		if (ship2) {
			ship2.src = ship3o;
			ship2.style.width = "90px";
			ship2.style.height = "30px";
		}

		if (ship1) {
			ship1.src = ship2o;
			ship1.style.width = "60px";
			ship1.style.height = "30px";
		}
	} else if (iconsContainer.style.flexDirection === "row") {
		if (ship5) {
			ship5.src = ship5v;
			ship5.style.width = "30px";
			ship5.style.height = "150px";
		}
		if (ship4) {
			ship4.src = ship4v;
			ship4.style.width = "30px";
			ship4.style.height = "120px";
		}

		if (ship3) {
			ship3.src = ship3v;
			ship3.style.width = "30px";
			ship3.style.height = "90px";
		}
		if (ship2) {
			ship2.src = ship3v;
			ship2.style.width = "30px";
			ship2.style.height = "90px";
		}
		if (ship1) {
			ship1.src = ship2v;
			ship1.style.width = "30px";
			ship1.style.height = "60px";
		}
	}
}

function showShipsPlaced() {
	//rimuove imgs presenti in table
	const table = document.querySelector(".table");
	table.querySelectorAll("img").forEach((img) => img.remove());

	//restituisce game turn
	const currentPlayer = (() => {
		return game.turn;
	})();
	//appende imgs in base a gameboar.ships
	game[currentPlayer].gameboard.ships.forEach((ship) => {
		const image = document.createElement("img");
		const table = document.querySelector("#ltSide .table");
		table.appendChild(image);
		//restituisce direzione ship
		function checkDirection(ship) {
			if (ship.location[0][0] === ship.location[1][0]) {
				return "vertical";
			} else if (ship.location[0][1] === ship.location[1][1]) {
				return "horizontal";
			}
		}
		//in base a length e direzione carica src immagine
		function chooseImage() {
			const shipDirection = checkDirection(ship);
			switch (ship.length) {
				case 2:
					if (shipDirection === "vertical") {
						image.src = ship2v;
					} else if (shipDirection === "horizontal") {
						image.src = ship2o;
					}

					break;
				case 3:
					if (shipDirection === "vertical") {
						image.src = ship3v;
					} else if (shipDirection === "horizontal") {
						image.src = ship3o;
					}
					break;
				case 4:
					if (shipDirection === "vertical") {
						image.src = ship4v;
					} else if (shipDirection === "horizontal") {
						image.src = ship4o;
					}
					break;
				case 5:
					if (shipDirection === "vertical") {
						image.src = ship5v;
					} else if (shipDirection === "horizontal") {
						image.src = ship5o;
					}
					break;
			}
		}

		//restituisce numeri gridline dell'area da assegnare alla nave
		function calculateArea(ship) {
			const startCoord = ship.location[0];
			const endCoord = ship.location[ship.location.length - 1];

			//restituisce gridlines di una coordinata
			function fromCoordToLines(coord) {
				const letters = {
					a: ["2", "3"],
					b: ["3", "4"],
					c: ["4", "5"],
					d: ["5", "6"],
					e: ["6", "7"],
					f: ["7", "8"],
					g: ["8", "9"],
					h: ["9", "10"],
					i: ["10", "11"],
					j: ["11", "12"],
				};
				const numbers = {
					1: ["2", "3"],
					2: ["3", "4"],
					3: ["4", "5"],
					4: ["5", "6"],
					5: ["6", "7"],
					6: ["7", "8"],
					7: ["8", "9"],
					8: ["9", "10"],
					9: ["10", "11"],
					10: ["11", "12"],
				};
				let lines = [];
				lines.push(numbers[coord[1]][0]); //row start
				lines.push(letters[coord[0]][0]); //column-start
				lines.push(numbers[coord[1]][1]); //row-end
				lines.push(letters[coord[0]][1]); //column-end
				return lines;
			}
			//grid-area: row-start / column-start / row-end / column-end;

			//restituisce gridlines di che occuperà la nave
			function fromLinesToMacroL() {
				let startLines = fromCoordToLines(startCoord);
				let endLines = fromCoordToLines(endCoord);

				let macroL = [
					Math.min(startLines[0], endLines[0]), // Min row-start
					Math.min(startLines[1], endLines[1]), // Min col-start
					Math.max(startLines[2], endLines[2]), // Max row-end
					Math.max(startLines[3], endLines[3]), // Max col-end
				];
				return macroL;
			}

			return fromLinesToMacroL();
		}

		chooseImage();
		//assegna grid area e trasforma da array con numeri a stringa corretta
		image.style.gridArea = calculateArea(ship).toString().replaceAll(",", "/");
		image.style.width = "100%";
		image.style.height = "100%";
		//offusca se affondata
		if (ship.sunk) {
			image.style.filter = "brightness(10%)";
		}
		//image non draggable
		image.draggable = false
	});
}

function dragDrop() {
	const allShip = document.querySelectorAll('#iconsContainer [id^="ship"]');
	const allSquares = document.querySelectorAll(".square");

	//ship draggata
	let draggedShip;

	//evento drag
	allShip.forEach((ship) => {
		ship.addEventListener("drag", (e) => {
			draggedShip = e.currentTarget;
		});
	});

	//evento over-->colora bg rosso verde in base a occupatafuori table
	allSquares.forEach((sq) => {
		sq.addEventListener("dragover", (e) => {
			// prevent default to allow drop
			e.preventDefault();
			//lettere
			const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
			//lettera sq overato
			const overedLetter = (() => {
				const datac = e.currentTarget.dataset.coord;
				return datac[0];
			})();
			//index lettera overed
			const indexOveredL = letters.indexOf(overedLetter);
			//number sq overato
			const overedNumber = (() => {
				const datac = e.currentTarget.dataset.coord;
				return Number(datac.slice(1));
			})();
			//restituisce un array con nleft coordinate esistenti
			function coordsOnLeft(nLeft) {
				//array coord a sinistra
				let sqsOnLeft = [];
				//pusha coord a sinistra
				for (let i = nLeft; i > 0; i--) {
					if (indexOveredL - i >= 0) {
						const newSqL = letters[indexOveredL - i];
						sqsOnLeft.push([newSqL, overedNumber]);
					}
				}
				return sqsOnLeft;
			}
			//restituisce un array con nleft coordinate esistenti
			function coordsOnRight(nRight) {
				//array coord a destra
				let sqsOnRight = [];
				//pusha coord a destra
				for (let i = nRight; i > 0; i--) {
					if (indexOveredL + i <= letters.length - 1) {
						const newSqR = letters[indexOveredL + i];
						sqsOnRight.push([newSqR, overedNumber]);
					}
				}
				return sqsOnRight;
			}
			//restituisce un array con nTop coordinate esistenti
			function coordsOnTop(nTop) {
				//array coord sopra
				let sqsOnTop = [];
				//pusha coord sopra
				for (let i = nTop; i > 0; i--) {
					if (overedNumber - i >= 1) {
						sqsOnTop.push([overedLetter, overedNumber - i]);
					}
				}
				return sqsOnTop;
			}
			//restituisce un array con nBottom coordinate esistenti
			function coordsOnBottom(nBottom) {
				//array coord sotto
				let sqsOnBottom = [];
				//pusha coord sotto
				for (let i = nBottom; i > 0; i--) {
					if (overedNumber + i <= 10) {
						sqsOnBottom.push([overedLetter, overedNumber + i]);
					}
				}
				return sqsOnBottom;
			}
			//se una coord nell'array è occupata restituisce true se no false
			function occupiedCoords(array) {
				if (game.turn === "player1") {
					let occupied = false;
					//per ogni ship
					game.player1.gameboard.ships.forEach((ship) => {
						//per ogni element in ship location
						ship.location.forEach((element) => {
							if (
								array.some(
									(coord) => coord[0] === element[0] && coord[1] === element[1]
								)
							) {
								occupied = true;
							}
						});
					});
					return occupied;
				} else if (game.turn === "player2") {
					let occupied = false;
					//per ogni ship
					game.player2.gameboard.ships.forEach((ship) => {
						//per ogni element in ship location
						ship.location.forEach((element) => {
							if (
								array.some(
									(coord) => coord[0] === element[0] && coord[1] === element[1]
								)
							) {
								occupied = true;
							}
						});
					});
					return occupied;
				}
			}

			//lenght ship draggata
			const n = (() => {
				switch (draggedShip.id) {
					case "ship5":
						return 5;
						break;
					case "ship4":
						return 4;
						break;
					case "ship3":
					case "ship2":
						return 3;
						break;
					case "ship1":
						return 2;
						break;
				}
			})();
			//direzione ship
			const shipDirection = (() => {
				const gameContainer = document.querySelector(".gameContainer");
				return gameContainer.dataset.direction;
			})();
			//restituisce even odd in base a n
			const evenOdd = (() => {
				return n % 2 === 0 ? "even" : "odd";
			})();

			//casi
			if (evenOdd === "odd" && shipDirection === "horizontal") {
				const nOnLeft = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				const nOnRight = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				//almeno 1 lato non ha lunghezza attesa (fuori table)
				if (
					coordsOnLeft(nOnLeft).length !== nOnLeft ||
					coordsOnRight(nOnRight).length !== nOnRight
				) {
					//sq overata + laterali colorate di rosso
					const overedSqNode = e.currentTarget;
					const leftSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnLeft(nOnLeft);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					const rightSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnRight(nOnRight);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
					leftSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
					rightSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
				}
				//entrambi lengt attesa
				else if (
					coordsOnLeft(nOnLeft).length === nOnLeft ||
					coordsOnRight(nOnRight) === nOnRight
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnLeft(nOnLeft).forEach((coord) => allCoords.push(coord));
					coordsOnRight(nOnRight).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const leftSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnLeft(nOnLeft);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const rightSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnRight(nOnRight);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(9, 255, 0, 0.5)";
						leftSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
						rightSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
					}
					//1o+ occupata
					else if (occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const leftSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnLeft(nOnLeft);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const rightSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnRight(nOnRight);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
						leftSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
						rightSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
					}
				}
			}
			else if (evenOdd === "odd" && shipDirection === "vertical") {
				const nOnTop = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				const nOnBottom = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				//almeno 1 lato non ha lunghezza attesa (fuori table)
				if (
					coordsOnTop(nOnTop).length !== nOnTop ||
					coordsOnBottom(nOnBottom).length !== nOnBottom
				) {
					//sq overata + laterali colorate di rosso
					const overedSqNode = e.currentTarget;
					const topSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnTop(nOnTop);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					const bottomSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnBottom(nOnBottom);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
					topSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
					bottomSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
				}
				//entrambi lenght attesa
				else if (
					coordsOnTop(nOnTop).length === nOnTop &&
					coordsOnBottom(nOnBottom).length === nOnBottom
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnTop(nOnTop).forEach((coord) => allCoords.push(coord));
					coordsOnBottom(nOnBottom).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const topSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnTop(nOnTop);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const bottomSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnBottom(nOnBottom);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(9, 255, 0, 0.5)";
						topSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
						bottomSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
					}
					//1o+ occupata
					else if (occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const topSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnTop(nOnTop);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const bottomSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnBottom(nOnBottom);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
						topSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
						bottomSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
					}
				}
			}
			else if (evenOdd === "even" && shipDirection === "horizontal") {
				const nOnLeft = (() => {
					return Math.round((n - 1) / 3 * 1);
				})();
				const nOnRight = (() => {
					return Math.round((n - 1) / 3 * 2);
				})();
				//almeno 1 lato non ha lunghezza attesa (fuori table)
				if (
					coordsOnLeft(nOnLeft).length !== nOnLeft ||
					coordsOnRight(nOnRight).length !== nOnRight
				) {
					//sq overata + laterali colorate di rosso
					const overedSqNode = e.currentTarget;
					const leftSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnLeft(nOnLeft);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					const rightSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnRight(nOnRight);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
					leftSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
					rightSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
				}
				//entrambi lengt attesa
				else if (
					coordsOnLeft(nOnLeft).length === nOnLeft ||
					coordsOnRight(nOnRight) === nOnRight
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnLeft(nOnLeft).forEach((coord) => allCoords.push(coord));
					coordsOnRight(nOnRight).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const leftSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnLeft(nOnLeft);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const rightSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnRight(nOnRight);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(9, 255, 0, 0.5)";
						leftSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
						rightSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
					}
					//1o+ occupata
					else if (occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const leftSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnLeft(nOnLeft);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const rightSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnRight(nOnRight);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
						leftSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
						rightSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
					}
				}
			}
			else if (evenOdd === "even" && shipDirection === "vertical") {
				const nOnTop = (() => {
					return Math.round((n - 1) / 3 * 1);
				})();
				const nOnBottom = (() => {
					return Math.round((n - 1) / 3 * 2);
				})();
				//almeno 1 lato non ha lunghezza attesa (fuori table)
				if (
					coordsOnTop(nOnTop).length !== nOnTop ||
					coordsOnBottom(nOnBottom).length !== nOnBottom
				) {
					//sq overata + laterali colorate di rosso
					const overedSqNode = e.currentTarget;
					const topSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnTop(nOnTop);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					const bottomSqNodes = (() => {
						//contiene elementi sq
						let nodeList = [];
						//contiene coordinate
						const aCoords = coordsOnBottom(nOnBottom);
						//contiene stringhe
						const aStrings = aCoords.map((coord) => fromCoordToString(coord));
						//pusha nodo in nodelist
						aStrings.forEach((string) => {
							const node = document.querySelector(
								`div[data-coord="${string}"]`
							);
							nodeList.push(node);
						});
						return nodeList;
					})();
					overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
					topSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
					bottomSqNodes.forEach(
						(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
					);
				}
				//entrambi lenght attesa
				else if (
					coordsOnTop(nOnTop).length === nOnTop &&
					coordsOnBottom(nOnBottom).length === nOnBottom
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnTop(nOnTop).forEach((coord) => allCoords.push(coord));
					coordsOnBottom(nOnBottom).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const topSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnTop(nOnTop);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const bottomSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnBottom(nOnBottom);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(9, 255, 0, 0.5)";
						topSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
						bottomSqNodes.forEach(
							(node) => (node.style.background = "rgba(9, 255, 0, 0.5)")
						);
					}
					//1o+ occupata
					else if (occupiedCoords(allCoords)) {
						//sq overata + laterali colorate di rosso
						const overedSqNode = e.currentTarget;
						const topSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnTop(nOnTop);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						const bottomSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnBottom(nOnBottom);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						overedSqNode.style.background = "rgba(255, 0, 0, 0.5)";
						topSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
						bottomSqNodes.forEach(
							(node) => (node.style.background = "rgba(255, 0, 0, 0.5)")
						);
					}
				}
			}
		});
	});

	//evento leave-->rimuove colore bg a tutti sq
	allSquares.forEach((sq) => {
		sq.addEventListener("dragleave", (e) => {
			allSquares.forEach(sq => { sq.style.background = "" })
		});
	});

	//evento drop-->rimuove sempre colore bg,se drop legittimo placeship e rende img non draggable
	allSquares.forEach((sq) => {
		sq.addEventListener("drop", (e) => {
			e.preventDefault();
			//lettere
			const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
			//lettera sq overato
			const overedLetter = (() => {
				const datac = e.currentTarget.dataset.coord;
				return datac[0];
			})();
			//index lettera overed
			const indexOveredL = letters.indexOf(overedLetter);
			//number sq overato
			const overedNumber = (() => {
				const datac = e.currentTarget.dataset.coord;
				return Number(datac.slice(1));
			})();
			//restituisce un array con nleft coordinate esistenti
			function coordsOnLeft(nLeft) {
				//array coord a sinistra
				let sqsOnLeft = [];
				//pusha coord a sinistra
				for (let i = nLeft; i > 0; i--) {
					if (indexOveredL - i >= 0) {
						const newSqL = letters[indexOveredL - i];
						sqsOnLeft.push([newSqL, overedNumber]);
					}
				}
				return sqsOnLeft;
			}
			//restituisce un array con nleft coordinate esistenti
			function coordsOnRight(nRight) {
				//array coord a destra
				let sqsOnRight = [];
				//pusha coord a destra
				for (let i = nRight; i > 0; i--) {
					if (indexOveredL + i <= letters.length - 1) {
						const newSqR = letters[indexOveredL + i];
						sqsOnRight.push([newSqR, overedNumber]);
					}
				}
				return sqsOnRight;
			}
			//restituisce un array con nTop coordinate esistenti
			function coordsOnTop(nTop) {
				//array coord sopra
				let sqsOnTop = [];
				//pusha coord sopra
				for (let i = nTop; i > 0; i--) {
					if (overedNumber - i >= 1) {
						sqsOnTop.push([overedLetter, overedNumber - i]);
					}
				}
				return sqsOnTop;
			}
			//restituisce un array con nBottom coordinate esistenti
			function coordsOnBottom(nBottom) {
				//array coord sotto
				let sqsOnBottom = [];
				//pusha coord sotto
				for (let i = nBottom; i > 0; i--) {
					if (overedNumber + i <= 10) {
						sqsOnBottom.push([overedLetter, overedNumber + i]);
					}
				}
				return sqsOnBottom;
			}
			//se una coord nell'array è occupata restituisce true se no false
			function occupiedCoords(array) {
				if (game.turn === "player1") {
					let occupied = false;
					//per ogni ship
					game.player1.gameboard.ships.forEach((ship) => {
						//per ogni element in ship location
						ship.location.forEach((element) => {
							if (
								array.some(
									(coord) => coord[0] === element[0] && coord[1] === element[1]
								)
							) {
								occupied = true;
							}
						});
					});
					return occupied;
				} else if (game.turn === "player2") {
					let occupied = false;
					//per ogni ship
					game.player2.gameboard.ships.forEach((ship) => {
						//per ogni element in ship location
						ship.location.forEach((element) => {
							if (
								array.some(
									(coord) => coord[0] === element[0] && coord[1] === element[1]
								)
							) {
								occupied = true;
							}
						});
					});
					return occupied;
				}
			}

			//lenght ship draggata
			const n = (() => {
				switch (draggedShip.id) {
					case "ship5":
						return 5;
						break;
					case "ship4":
						return 4;
						break;
					case "ship3":
					case "ship2":
						return 3;
						break;
					case "ship1":
						return 2;
						break;
				}
			})();
			//direzione ship
			const shipDirection = (() => {
				const gameContainer = document.querySelector(".gameContainer");
				return gameContainer.dataset.direction;
			})();
			//restituisce even odd in base a n
			const evenOdd = (() => {
				return n % 2 === 0 ? "even" : "odd";
			})();

			//restituisce player turn
			const currentPlayer = (() => {
				return game.turn;
			})();

			//traccia se drop avvenuto
			let dropped = false;
			//casi
			if (evenOdd === "odd" && shipDirection === "horizontal") {
				const nOnLeft = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				const nOnRight = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				//entrambi lengt attesa
				if (
					coordsOnLeft(nOnLeft).length === nOnLeft &&
					coordsOnRight(nOnRight).length === nOnRight
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnLeft(nOnLeft).forEach((coord) => allCoords.push(coord));
					coordsOnRight(nOnRight).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//imposta direzione gameboard e chiama placeship
						game[currentPlayer].gameboard.direction = shipDirection;
						game[currentPlayer].gameboard.placeShips(
							n,
							coordsOnLeft(nOnLeft)[0]
						);
						dropped = true;
						//ricava left per poi append
						const overedSqNode = e.currentTarget;
						const leftSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnLeft(nOnLeft);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						// append a sq + a sinistra
						leftSqNodes[0].appendChild(draggedShip);
					}
				}
				//rimuove colore background
				const overedSqNode = e.currentTarget;
				const leftSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnLeft(nOnLeft);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(`div[data-coord="${string}"]`);
						nodeList.push(node);
					});
					return nodeList;
				})();
				const rightSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnRight(nOnRight);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(`div[data-coord="${string}"]`);
						nodeList.push(node);
					});
					return nodeList;
				})();
				overedSqNode.style.background = "";
				leftSqNodes.forEach((node) => (node.style.background = ""));
				rightSqNodes.forEach((node) => (node.style.background = ""));
			}
			else if (evenOdd === "odd" && shipDirection === "vertical") {
				const nOnTop = (() => {
					return Math.trunc((n - 1) / 2);
				})();
				const nOnBottom = (() => {
					return Math.trunc((n - 1) / 2);
				})();

				//entrambi lenght attesa
				if (
					coordsOnTop(nOnTop).length === nOnTop &&
					coordsOnBottom(nOnBottom).length === nOnBottom
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnTop(nOnTop).forEach((coord) => allCoords.push(coord));
					coordsOnBottom(nOnBottom).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//imposta direzione gameboard e chiama placeship
						game[currentPlayer].gameboard.direction = shipDirection;
						game[currentPlayer].gameboard.placeShips(
							n,
							coordsOnTop(nOnTop)[0]
						);
						dropped = true;
						//ricava left per poi append
						const overedSqNode = e.currentTarget;
						const topSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnTop(nOnTop);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						// append a sq + a sinistra
						topSqNodes[0].appendChild(draggedShip);

					}
				}
				//rimuove colore background
				const overedSqNode = e.currentTarget;
				const topSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnTop(nOnTop);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(
							`div[data-coord="${string}"]`
						);
						nodeList.push(node);
					});
					return nodeList;
				})();
				const bottomSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnBottom(nOnBottom);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(
							`div[data-coord="${string}"]`
						);
						nodeList.push(node);
					});
					return nodeList;
				})();
				overedSqNode.style.background = "";
				topSqNodes.forEach((node) => (node.style.background = ""));
				bottomSqNodes.forEach((node) => (node.style.background = ""));
			}
			else if (evenOdd === "even" && shipDirection === "horizontal") {
				const nOnLeft = (() => {
					return Math.round((n - 1) / 3 * 1);
				})();
				const nOnRight = (() => {
					return Math.round((n - 1) / 3 * 2);
				})();
				//entrambi lengt attesa
				if (
					coordsOnLeft(nOnLeft).length === nOnLeft &&
					coordsOnRight(nOnRight).length === nOnRight
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnLeft(nOnLeft).forEach((coord) => allCoords.push(coord));
					coordsOnRight(nOnRight).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//imposta direzione gameboard e chiama placeship
						game[currentPlayer].gameboard.direction = shipDirection;
						game[currentPlayer].gameboard.placeShips(
							n,
							//gestisce se nave da 2 ce solo current e lato right
							coordsOnLeft(nOnLeft)[0] ?? fromStringToCoord(e.currentTarget.dataset.coord)
						);
						dropped = true;
						//ricava left per poi append
						const overedSqNode = e.currentTarget;
						const leftSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnLeft(nOnLeft);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						// append a sq + a sinistra o a current
						if (leftSqNodes.length > 0) { leftSqNodes[0].appendChild(draggedShip) }
						else { overedSqNode.appendChild(draggedShip) }
					}
				}
				//rimuove colore background
				const overedSqNode = e.currentTarget;
				const leftSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnLeft(nOnLeft);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(`div[data-coord="${string}"]`);
						nodeList.push(node);
					});
					return nodeList;
				})();
				const rightSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnRight(nOnRight);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(`div[data-coord="${string}"]`);
						nodeList.push(node);
					});
					return nodeList;
				})();
				overedSqNode.style.background = "";
				leftSqNodes.forEach((node) => (node.style.background = ""));
				rightSqNodes.forEach((node) => (node.style.background = ""));
			}
			else if (evenOdd === "even" && shipDirection === "vertical") {
				const nOnTop = (() => {
					return Math.round((n - 1) / 3 * 1);
				})();
				const nOnBottom = (() => {
					return Math.round((n - 1) / 3 * 2);
				})();

				//entrambi lenght attesa
				if (
					coordsOnTop(nOnTop).length === nOnTop &&
					coordsOnBottom(nOnBottom).length === nOnBottom
				) {
					//crea un array con tutte coord
					let allCoords = [];
					coordsOnTop(nOnTop).forEach((coord) => allCoords.push(coord));
					coordsOnBottom(nOnBottom).forEach((coord) => allCoords.push(coord));
					allCoords.push(fromStringToCoord(e.currentTarget.dataset.coord));
					//tutte coord libere
					if (!occupiedCoords(allCoords)) {
						//imposta direzione gameboard e chiama placeship
						game[currentPlayer].gameboard.direction = shipDirection;
						game[currentPlayer].gameboard.placeShips(
							n,
							//gestisce se nave da 2 ce solo current e lato right
							coordsOnTop(nOnTop)[0] ?? fromStringToCoord(e.currentTarget.dataset.coord)
						);
						dropped = true;
						//ricava left per poi append
						const overedSqNode = e.currentTarget;
						const topSqNodes = (() => {
							//contiene elementi sq
							let nodeList = [];
							//contiene coordinate
							const aCoords = coordsOnTop(nOnTop);
							//contiene stringhe
							const aStrings = aCoords.map((coord) => fromCoordToString(coord));
							//pusha nodo in nodelist
							aStrings.forEach((string) => {
								const node = document.querySelector(
									`div[data-coord="${string}"]`
								);
								nodeList.push(node);
							});
							return nodeList;
						})();
						// append a sq + a sinistra o a current
						if (topSqNodes.length > 0) { topSqNodes[0].appendChild(draggedShip) }
						else { overedSqNode.appendChild(draggedShip) }

					}
				}
				//rimuove colore background
				const overedSqNode = e.currentTarget;
				const topSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnTop(nOnTop);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(
							`div[data-coord="${string}"]`
						);
						nodeList.push(node);
					});
					return nodeList;
				})();
				const bottomSqNodes = (() => {
					//contiene elementi sq
					let nodeList = [];
					//contiene coordinate
					const aCoords = coordsOnBottom(nOnBottom);
					//contiene stringhe
					const aStrings = aCoords.map((coord) => fromCoordToString(coord));
					//pusha nodo in nodelist
					aStrings.forEach((string) => {
						const node = document.querySelector(
							`div[data-coord="${string}"]`
						);
						nodeList.push(node);
					});
					return nodeList;
				})();
				overedSqNode.style.background = "";
				topSqNodes.forEach((node) => (node.style.background = ""));
				bottomSqNodes.forEach((node) => (node.style.background = ""));
			}

			//se è stata droppata
			if (dropped) {
				//la ship droppata non è più spostabile
				draggedShip.draggable = false;
			}
		});
	});
}

//restituisce numeri gridline dell'area da assegnare alla nave
function calculateArea(ship) {
	const startCoord = ship.location[0];
	const endCoord = ship.location[ship.location.length - 1];

	//restituisce gridlines di una coordinata
	function fromCoordToLines(coord) {
		const letters = {
			a: ["2", "3"],
			b: ["3", "4"],
			c: ["4", "5"],
			d: ["5", "6"],
			e: ["6", "7"],
			f: ["7", "8"],
			g: ["8", "9"],
			h: ["9", "10"],
			i: ["10", "11"],
			j: ["11", "12"],
		};
		const numbers = {
			1: ["2", "3"],
			2: ["3", "4"],
			3: ["4", "5"],
			4: ["5", "6"],
			5: ["6", "7"],
			6: ["7", "8"],
			7: ["8", "9"],
			8: ["9", "10"],
			9: ["10", "11"],
			10: ["11", "12"],
		};
		let lines = [];
		lines.push(numbers[coord[1]][0]); //row start
		lines.push(letters[coord[0]][0]); //column-start
		lines.push(numbers[coord[1]][1]); //row-end
		lines.push(letters[coord[0]][1]); //column-end
		return lines;
	}
	//grid-area: row-start / column-start / row-end / column-end;

	//restituisce gridlines di che occuperà la nave
	function fromLinesToMacroL() {
		let startLines = fromCoordToLines(startCoord);
		let endLines = fromCoordToLines(endCoord);

		let macroL = [
			Math.min(startLines[0], endLines[0]), // Min row-start
			Math.min(startLines[1], endLines[1]), // Min col-start
			Math.max(startLines[2], endLines[2]), // Max row-end
			Math.max(startLines[3], endLines[3]), // Max col-end
		];
		return macroL;
	}

	return fromLinesToMacroL();
}
//prende una string restituisce la coord
function fromStringToCoord(string) {
	let letter = string[0];
	let number = string.slice(1);

	return [letter, Number(number)];
}
//prende una coord e restituisce la strina
function fromCoordToString(coord) {
	return coord[0] + coord[1];
}

//button ready
function btReady() {
	const btReady = document.createElement("button")
	btReady.id = "btReady"
	btReady.textContent = "Ready!"
	btReady.addEventListener("click", readyF)
	document.body.appendChild(btReady)
}
btReady()
//appende ui di gioco
function gameConGame(noInteraction) {
	//CONTIENE TUTTE REGOLE CSS DEL COMPONENTE
	//svuota gamecontainer
	cleanGameContainer();

	//ltside rtside
	const ltSide = document.createElement("div");
	ltSide.id = "ltSide";
	const rtSide = document.createElement("div");
	rtSide.id = "rtSide";
	const gameContainer = document.querySelector(".gameContainer");
	gameContainer.appendChild(ltSide);
	gameContainer.appendChild(rtSide);
	//table player
	const ptable = createTable();
	ptable.id = "playerTable"
	ltSide.appendChild(ptable);
	//table enemy
	const etable = createTable();
	etable.id = "enemyTable"
	rtSide.appendChild(etable);
	showShips()
	showHit()
	showMiss()
	if (!noInteraction) { enemyTableInteraction() }




}
