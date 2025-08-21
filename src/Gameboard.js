import { game } from "./tools.js";
import { Ship } from "./Ship.js";
import { allCoords, nextAround, nextLtNextRt, nextTpNextBt, launchWinnerDialog } from "./tools.js";
import { Enemy } from "./Player.js";
export { Gameboard };

class Gameboard {
	constructor(parameters) {
		this.ships = [];
		this.miss = []; //contiene i miss dell'altro player
	}

	changeDirection() {
		this.direction === "horizontal"
			? (this.direction = "vertical")
			: (this.direction = "horizontal");
	}

	placeShips(length, coordinate) {
		//crea ship e la pusha in active ship
		const newShip = new Ship(length);
		this.ships.push(newShip);
		//conterrà sq da occupare per posizonare la barca
		const sqNeeded = [];
		sqNeeded.push(coordinate);
		if (this.direction === "vertical") {
			//coordinate necessarie x(lettera,riga) invariata, y aumentata
			for (let index = 0; index < length - 1; index++) {
				const lastElement = sqNeeded[sqNeeded.length - 1];
				const newElement = [lastElement[0], lastElement[1] + 1];
				sqNeeded.push(newElement);
			}
		} else if (this.direction === "horizontal") {
			//coordinate necessarie riga x aumenta, colonna y invariata
			const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
			for (let index = 0; index < length - 1; index++) {
				const lastElement = sqNeeded[sqNeeded.length - 1];
				const x = lastElement[0];
				const currentXIndex = alphabet.findIndex((letter) => letter === x);
				const newXIndex = currentXIndex + 1;
				const newX = alphabet[newXIndex];
				const newElement = [newX, lastElement[1]];
				sqNeeded.push(newElement);
			}
		}
		newShip.location = sqNeeded;
	}
	//controlla se in sq passato c'è nave e la colpisce o miss,cambia turno
	receiveAttack(attackCoord) {
		let hit = false;
		//itera ogni nave
		for (let i = 0; i < this.ships.length; i++) {
			//attuale nave
			let currenShip = this.ships[i];
			//match diventa true quando c'è stata corrispondenza
			let matched = currenShip.location.find(
				(coord) => coord[0] === attackCoord[0] && coord[1] === attackCoord[1]
			);
			if (matched) {
				hit = true;
				currenShip.hit(attackCoord);
			}
		}
		if (!hit) {
			this.miss.push(attackCoord);
		} else if (hit) {
			this.checkWin()
		}
	}
	//se tutte ship sunk true restituisce true
	fleetDestroyed() {
		const destroyed = this.ships.every((item) => item.sunk === true);
		if (destroyed) {
			return true;
		} else {
			return false;
		}
	}
	//assegna navi con location casuali
	placeRandom() {
		this.ships = [];
		//array con le lenght delle barche da piazzare
		let lengthToUse = [2, 3, 3, 4, 5];

		const x = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
		const y = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

		const usedCoordinates = [];

		//ciclo eseguito 5 volte
		for (let i = 0; i < 5; i++) {
			//*prende una length a caso
			let randomIndex = Math.floor(Math.random() * lengthToUse.length);
			let lengthInUse = lengthToUse.splice(randomIndex, 1)[0];

			//*ship direction assegnata random
			const shipDirection = Math.random() < 0.5 ? "horizontal" : "vertical";

			//*crea array con valori da usare per sorteggio della casella iniziale
			let validX;
			let validY;
			if (shipDirection === "horizontal") {
				validY = y;
				validX = x.slice(0, -lengthInUse + 1);
			} else if (shipDirection === "vertical") {
				validY = y.slice(0, -lengthInUse + 1);
				validX = x;
			}

			// genera e restituisce coordinate necessarie
			function RandomCoordinate() {
				const newX = validX[Math.floor(Math.random() * validX.length)];
				const newY = validY[Math.floor(Math.random() * validY.length)];

				//calcola altre coordinate necessarie
				const necessaryCoordinates = [];
				if (shipDirection === "horizontal") {
					//x cambia
					//y è la stessa per tutte le coordinate
					let indexXStartC = validX.indexOf(newX);
					for (let index = 0; index < lengthInUse; index++) {
						let xIndex = indexXStartC + index;

						let newCoord = [x[xIndex], newY];
						necessaryCoordinates.push(newCoord);
					}
				} else if (shipDirection === "vertical") {
					//x è la stessa per tutte le coordinate
					//y cambia
					let indexYStartC = validY.indexOf(newY);
					for (let index = 0; index < lengthInUse; index++) {
						let yIndex = indexYStartC + index;

						let newCoord = [newX, y[yIndex]];
						necessaryCoordinates.push(newCoord);
					}
				}
				return necessaryCoordinates;
			}

			//controlla se argomento ha elementi in comune con usedCoordinates
			function commonElementExist(array) {
				if (usedCoordinates[0]) {
					for (let index = 0; index < array.length; index++) {
						const arrayElement = array[index];

						for (let element of usedCoordinates) {
							if (
								arrayElement[0] === element[0] &&
								arrayElement[1] === element[1]
							) {
								return true;
							}
						}
					}
					return false;
				} else if (!usedCoordinates[0]) {
					return false;
				}
			}

			//genera e restituisce coordinate valide
			function validCoodrinates() {
				const coordinates = RandomCoordinate();
				if (commonElementExist(coordinates)) {
					return validCoodrinates();
				} else if (!commonElementExist(coordinates)) {
					return coordinates;
				}
			}

			// crea una nave e rimuove la lenght usata per costruire la nave
			let newShip = new Ship(lengthInUse);
			newShip.location = validCoodrinates();
			this.ships.push(newShip);
			//pusha coordinate in usedCoord
			newShip.location.forEach((coord) => {
				usedCoordinates.push(coord);
			});
		}
	}

	attackPlayer() {
		const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

		//coordinate miss
		let missCoords = game.player1.gameboard.miss;
		//coordinate sunked ship
		const sunkedCoords = (() => {
			let sunkedCoords = [];
			game.player1.gameboard.ships.forEach((ship) => {
				if (ship.sunk) {
					ship.location.forEach((coord) => sunkedCoords.push(coord));
				}
			});
			return sunkedCoords;
		})();
		//contiene coordinate hit escludendo quelli di navi affondate
		const hitsOnBrd = (() => {
			let hitsOnBrd = [];
			game.player1.gameboard.ships.forEach((ship) => {
				if (!ship.sunk && ship.hitsTaken.length > 0) {
					ship.hitsTaken.forEach((coord) => hitsOnBrd.push(coord));
				}
			});
			return hitsOnBrd;
		})();
		//coordinate escluse (miss sunk hit)
		const excludedCoords = (() => {
			let excludedCoords = [];
			missCoords.forEach((coord) => excludedCoords.push(coord));
			sunkedCoords.forEach((coord) => excludedCoords.push(coord));
			hitsOnBrd.forEach((coord) => excludedCoords.push(coord));
			return excludedCoords;
		})();

		//coordinate da purificare
		let possibleCs;
		// 1 hit sul campo
		if (hitsOnBrd.length === 1) {
			console.log("only1");
			possibleCs = nextAround(hitsOnBrd[0]);
		}
		// + di 1 hit sul campo
		else if (hitsOnBrd.length > 1) {
			// 1 riga hit (tutti hit stesso numero)
			if (hitsOnBrd.every((coord) => coord[1] === hitsOnBrd[0][1])) {
				console.log("in riga");
				const toPurify = nextLtNextRt(hitsOnBrd);
				//rimuove coordinate presenti in exluded coords
				const purifiedCoords = (() => {
					const filtered = toPurify.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return filtered;
				})();

				//imposta possibleCs con purifiedCoords
				if (purifiedCoords.length >= 1) {
					possibleCs = purifiedCoords;
				}
				//imposta possibleCs con coordinate sopra/sotto il primo hit
				else if (purifiedCoords.length === 0) {
					console.log("sopra sotto 1°hit in riga");
					const FirstHit = hitsOnBrd[0];
					//coord sotto FirstHit o undefined
					const underFirstHit = (() => {
						//fuori
						if (FirstHit[1] === 10) {
							return;
						} else {
							return [FirstHit[0], FirstHit[1] + 1];
						}
					})();
					//coord sopra FirstHit o undefined
					const aboveFirstHit = (() => {
						//fuori
						if (FirstHit[1] === 1) {
							return;
						} else {
							return [FirstHit[0], FirstHit[1] - 1];
						}
					})();
					//solo coordinate,undefined non inseriti (undefined sono fuoribordo)
					const avaibleCoord = (() => {
						let avaibleCoord = [];
						//inserisce la variabile solo se è vera (ha restituito una cordinata e non undefine)
						if (underFirstHit) {
							avaibleCoord.push(underFirstHit);
						}
						if (aboveFirstHit) {
							avaibleCoord.push(aboveFirstHit);
						}
						return avaibleCoord;
					})();
					//imposta possibleCs
					possibleCs = avaibleCoord;
				}
			}
			// 1 colonna hit (tutti hit stessa lettera)
			else if (hitsOnBrd.every((coord) => coord[0] === hitsOnBrd[0][0])) {
				console.log("in colonna");
				const toPurify = nextTpNextBt(hitsOnBrd);

				//rimuove coordinate presenti in exluded coords
				const purifiedCoords = (() => {
					const filtered = toPurify.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return filtered;
				})();

				//imposta possibleCs con purifiedCoords
				if (purifiedCoords.length >= 1) {
					possibleCs = purifiedCoords;
				}
				//imposta possibleCs con coordinate sopra/sotto il primo hit
				else if (purifiedCoords.length === 0) {
					console.log("sx dx 1°hit in colonna");
					const FirstHit = hitsOnBrd[0];
					//coord sotto FirstHit o undefined
					const sxFirstHit = (() => {
						if (FirstHit[0] === "a") {
							return;
						} else {
							return [letters[letters.indexOf(FirstHit[0]) - 1], FirstHit[1]];
						}
					})();
					//coord sopra FirstHit o undefined
					const dxFirstHit = (() => {
						if (FirstHit[0] === "j") {
							return;
						} else {
							return [letters[letters.indexOf(FirstHit[0]) + 1], FirstHit[1]];
						}
					})();
					//solo coordinate,undefined non inseriti (undefined sono fuoribordo)
					const avaibleCoord = (() => {
						let avaibleCoord = [];
						//inserisce la variabile solo se è vera (ha restituito una cordinata e non undefine)
						if (sxFirstHit) {
							avaibleCoord.push(sxFirstHit);
						}
						if (dxFirstHit) {
							avaibleCoord.push(dxFirstHit);
						}
						return avaibleCoord;
					})();
					//imposta possibleCs
					possibleCs = avaibleCoord;
				}
			}
			// 1 riga e 1 colonna
			else {
				//contiene hit in riga
				const rowHit = (() => {
					// Inizializza l'array per le coordinate
					let rowHit = [];

					// Cerca coordinate con lo stesso numero (colonna)
					for (let i = 0; i < hitsOnBrd.length; i++) {
						// Filtra tutte le coordinate con lo stesso numero (hitsOnBrd[i][1])
						const sameRow = hitsOnBrd.filter(
							(coord) => coord[1] === hitsOnBrd[i][1]
						);

						// Se ci sono almeno 2 coordinate nella stessa riga, aggiungile a rowHit
						if (sameRow.length > 1) {
							rowHit = sameRow;
							break;
						}
					}

					return rowHit;
				})();
				//contiene hit in colonna
				const columnHit = (() => {
					// Inizializza l'array per le coordinate
					let columnHit = [];

					// Cerca coordinate con la stessa lettera (colonna)
					for (let i = 0; i < hitsOnBrd.length; i++) {
						// Filtra tutte le coordinate con la stessa lettera (hitsOnBrd[i][0])
						const sameColumn = hitsOnBrd.filter(
							(coord) => coord[0] === hitsOnBrd[i][0]
						);

						// Se ci sono almeno 2 coordinate nella stessa colonna, aggiungile a columnHit
						if (sameColumn.length > 1) {
							columnHit = sameColumn;
							break;
						}
					}

					return columnHit;
				})();
				//array con coordinate o vuoto
				const avaibleHorizCoord = nextLtNextRt(rowHit);

				//array con coordinate o vuoto
				const avaibleVertCoord = nextTpNextBt(columnHit);

				//restituisce coord/s valide o undefined
				const purifHorizCoords = (() => {
					//rimuove coordinate presenti in exluded coords
					const purifHorizCoords = avaibleHorizCoord.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return purifHorizCoords;
				})();

				//rimuove coordinate presenti in exluded coords
				const purifiedVertCoords = (() => {
					const purifiedVertCoords = avaibleVertCoord.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return purifiedVertCoords;
				})();

				//usa le coordinate nella direzione che lo consente
				if (purifHorizCoords.length >= 1) {
					possibleCs = purifHorizCoords;
				} else if (purifiedVertCoords.length >= 1) {
					possibleCs = purifiedVertCoords;
				}
			}
		}
		// 0 hit sul campo
		else if (hitsOnBrd.length === 0) {
			console.log("0hitsuboard");
			// crea un array con tutte le coordinate della tabella
			const allCs = allCoords();
			//imposta possibleCs
			possibleCs = allCs;
		}
		//purifica coords (esclude coord)
		const purifiedCoords = (() => {
			//rimuove coordinate presenti in exluded coords
			const filtered = possibleCs.filter(
				(coord) =>
					!excludedCoords.some(
						(excluded) => excluded[0] === coord[0] && excluded[1] === coord[1]
					)
			);

			return filtered;
		})();
		//estrae coordianta da attaccare
		const drawnCoord =
			purifiedCoords[Math.floor(Math.random() * purifiedCoords.length)];
		//chiama received attack con coordinata estratta
		game.player1.gameboard.receiveAttack(drawnCoord);
	}

	checkWin() {
		if (game.player1.gameboard.fleetDestroyed()) {
			let p2 = game.player2 instanceof Enemy ? "Enemy" : "player2"
			launchWinnerDialog(`${p2}`)
		}
		else if (game.player2.gameboard.fleetDestroyed()) {
			launchWinnerDialog("Player1")
		}
	}
}
