import { Ship } from "./Ship.js";
export { Gameboard };

class Gameboard {
	constructor(parameters) {
		this.ships = [];
		this.miss = [];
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
	//controlla se in sq passato c'è nave e la colpisce o miss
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
}
