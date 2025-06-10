import { game } from "./main.js";
import { Ship } from "./Ship.js";
export { Gameboard };

class Gameboard {
	constructor(parameters) {
		this.ships = [];
		this.miss = []; //contiene i miss dell'altro player
		//orientamento con cui appaiono navi
		this.direction = "vertical";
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
	receiveAttack(attackCoor) {
		let hit = false;
		//itera ogni nave
		for (let i = 0; i < this.ships.length; i++) {
			//attuale nave
			let currenShip = this.ships[i];
			//match diventa true quando c'è stata corrispondenza
			let matched = currenShip.location.find(
				(coord) => coord[0] === attackCoor[0] && coord[1] === attackCoor[1]
			);
			if (matched) {
				hit = true;
				currenShip.hit(attackCoor);
			}
		}
		if (!hit) {
			this.miss.push(attackCoor);
		}
		game.changeTurn();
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

	randomandomShips() {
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
		let letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
		let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

		//coordinate miss
		let missCoords = game.enemy.gameboard.miss;

		//coordinate sunked ship,da escludere
		const sunkedCoords = [];
		game.player.gameboard.ships.forEach((ship) => {
			if (ship.sunk) {
				ship.location.forEach((coord) => sunkedCoords.push(coord));
			}
		});

		//contiene coordinate hit a navi non affondate
		const hitCoords = [];
		game.player.gameboard.ships.forEach((ship) => {
			if (!ship.sunk && ship.hitsTaken > 0) {
				ship.location.forEach((coord) => hitCoords.push(coord));
			}
		});

		//coordinate escluse
		let excludedCoords = [];
		missCoords.forEach((coord) => excludedCoords.push(coord));
		sunkedCoords.forEach((coord) => excludedCoords.push(coord));

		//coordinate da attaccare
		let coordsToAttack;
		//se è presente un solo hit sul campo
		if ((hitCoords.length = 1)) {
			//cordinata hit presente sul board
			const hitPresent = hitCoords[0];
			//la lettera della coordinata hit
			const presentLetter = hitPresent[0];
			//il numero della coordinata hit
			const presentNumber = hitPresent[1];
			//array contiene cordinate possibili di fianco a hit (overflow già esclusi)
			const possibleHCoords = (() => {
				const letterIndex = letters.indexOf(presentLetter);
				const nextLetter = letters[letterIndex + 1];
				const previousLetter = letters[letterIndex - 1];
				if ((presentLetter = "a")) {
					//ritorna solo coordinata a destra
					return [nextLetter, presentNumber];
				} else if ((presentLetter = "j")) {
					//restituisce solo coordinata a sinistra
					return [previousLetter, presentNumber];
				} else {
					return [
						[previousLetter, presentNumber],
						[nextLetter, presentNumber],
					];
				}
			})();
			//array contiene concordinate possibili sopra e sotto hit (overflow già esclusi)
			const possibleVCoords = (() => {
				if ((presentNumber = 1)) {
					//ritorna solo coordinata sotto
					return [[presentLetter, presentNumber + 1]];
				} else if ((presentNumber = 10)) {
					//ritorna solo coordinata sopra
					return [[presentLetter, presentNumber - 1]];
				} else {
					//ritorna coordinata sopra e sotto
					return [
						[presentLetter, presentNumber - 1],
						[presentLetter, presentNumber + 1],
					];
				}
			})();
			//contiene tutte cordinate possibili
			const theoreticalCoords = [possibleHCoords, possibleVCoords].flat();
			//contiene cordinate finali controllate al netto dei miss o sunk noti (in pratica non rigioca coordinate gia usate)
			let finalCoords = (() => {
				//rimuove coordinate presenti in exluded coords
				const c = theoreticalCoords.filter(
					(coord) => !excludedCoords.includes(coord)
				);
				return c;
			})();
			//imposta coordsToAttack con cordinate finali
			coordsToAttack = finalCoords;
		} else if (hitCoords.length > 1) {
			// è presente piu di un hit
			//hits in riga (tutte cord presenti hanno stesso number )
			if (hitCoords.every((coord) => coord[1] === hitCoords[0][1])) {
				//coordinata piu a sinistra
				const sxCoord = (() => {
					//determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
					let lowestIndex;
					let lowInCoord;
					//aggiorna lowestindex e lowincoord
					hitCoords.forEach((coord) => {
						//index della lettera dell'attuale coord
						let letterIndex = letters.indexOf(coord[0]);
						//la prima coordinata verrà usata come riferimento
						if (lowestIndex === undefined && lowInCoord === undefined) {
							lowestI = letterIndex;
							lowInCoord = coord;
						} else if (letterIndex < lowestIndex) {
							lowestI = letterIndex;
							lowInCoord = coord;
						}
					});
					return lowInCoord
				})();
				//coordinata piu a destra
				const dxCoord = (() => {
					//determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
					let highestIndex;
					let highInCoord;
					//aggiorna lowestindex e lowincoord
					hitCoords.forEach((coord) => {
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
					return highInCoord
				})();
				//prendo coordinata piu a sinistra e ricavo cordinata a sinistra
				let possibleSxCoord = [
					letters[letters.indexOf(sxCoord[0]) - 1],
					sxCoord[1],
				];
				//prendo coordinata piu a destra e ricavo cordinata a destra
				let possibleDxCoord = [
					letters[letters.indexOf(dxCoord[0]) + 1],
					sxCoord[1],
				];
				//imposta coordsToAttack
				coordsToAttack = [possibleSxCoord, possibleDxCoord];
			}
			//hits in colonna (tutte cord presenti hanno stessa lettera )
			else if (hitCoords.every((coord) => coord[0] === hitCoords[0][0])) {
				//coordinata piu sotto
				const bottomCoord = (() => {
					let lowestY;
					let lowestCoord;
					hitCoords.forEach((coord) => {
						if (lowestY === undefined && lowestCoord === undefined) {
							lowestY = coord[1];
							lowestCoord = coord;
						} else if (coord[1] < lowestY) {
							lowestY = coord[1];
							lowestCoord = coord;
						}
					});
					return lowestCoord;
				})();
				//coordinata piu in alto
				const dxCoord = (() => {
					//determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
					let highestIndex;
					let highInCoord;
					//aggiorna lowestindex e lowincoord
					hitCoords.forEach((coord) => {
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
				})();
				//prendo coordinata piu a sinistra e ricavo cordinata a sinistra
				let possibleSxCoord = [
					letters[letters.indexOf(sxCoord[0]) - 1],
					sxCoord[1],
				];
				//prendo coordinata piu a destra e ricavo cordinata a destra
				let possibleDxCoord = [
					letters[letters.indexOf(dxCoord[0]) + 1],
					sxCoord[1],
				];
				//imposta coordsToAttack
				coordsToAttack = [possibleSxCoord, possibleDxCoord];
			}
		}
	}
}
