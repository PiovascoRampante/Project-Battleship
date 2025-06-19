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
		let missCoords = game.player.gameboard.miss;
		//coordinate sunked ship,da escludere
		const sunkedCoords = [];
		game.player.gameboard.ships.forEach((ship) => {
			if (ship.sunk) {
				ship.location.forEach((coord) => sunkedCoords.push(coord));
			}
		});
		//contiene coordinate hit escludendo quelli di navi affondate
		const hitCoords = [];
		game.player.gameboard.ships.forEach((ship) => {
			if (!ship.sunk && ship.hitsTaken.length > 0) {
				ship.hitsTaken.forEach((coord) => hitCoords.push(coord));
			}
		});

		//coordinate escluse
		let excludedCoords = [];
		missCoords.forEach((coord) => excludedCoords.push(coord));
		sunkedCoords.forEach((coord) => excludedCoords.push(coord));

		//coordinate da attaccare valore assegnato da if else sotto
		let coordsToAttack;
		//se è presente un solo hit sul campo
		if (hitCoords.length === 1) {
			console.log("only1")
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
				if (presentLetter === "a") {
					//ritorna solo coordinata a destra
					return [[nextLetter, presentNumber]];
				} else if (presentLetter === "j") {
					//restituisce solo coordinata a sinistra
					return [[previousLetter, presentNumber]];
				} else {
					return [
						[previousLetter, presentNumber],
						[nextLetter, presentNumber],
					];
				}
			})();
			//array contiene concordinate possibili sopra e sotto hit (overflow già esclusi)
			const possibleVCoords = (() => {
				if (presentNumber === 1) {
					//ritorna solo coordinata sotto
					return [[presentLetter, presentNumber + 1]];
				} else if (presentNumber === 10) {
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

				const filtered = theoreticalCoords.filter(
					(coord) =>
						!excludedCoords.some(
							(excluded) => excluded[0] === coord[0] && excluded[1] === coord[1]
						)
				);

				return filtered;
			})();
			//imposta coordsToAttack con cordinate finali
			coordsToAttack = finalCoords;
		} else if (hitCoords.length > 1) {
			// è presente piu di un hit
			//hits in riga
			// (tutte cord presenti hanno stesso number )
			if (hitCoords.every((coord) => coord[1] === hitCoords[0][1])) {
				console.log("in riga");
				//coordinata piu a sinistra
				const sxCoord = (() => {
					//determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
					let lowestI;
					let lowInCoord;
					//aggiorna lowestI e lowincoord
					hitCoords.forEach((coord) => {
						//index della lettera dell'attuale coord
						let letterIndex = letters.indexOf(coord[0]);
						//la prima coordinata verrà usata come riferimento
						if (lowestI === undefined && lowInCoord === undefined) {
							lowestI = letterIndex;
							lowInCoord = coord;
						} else if (letterIndex < lowestI) {
							lowestI = letterIndex;
							lowInCoord = coord;
						}
					});
					return lowInCoord;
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
					return highInCoord;
				})();
				//prendo coordinata piu a sinistra e ricavo cordinata alla sua sinistra
				//se cordinata piu a sinistra è già "a" no
				const leftSxCoord = (() => {
					if (sxCoord[0] === "a") {
						return;
					} else {
						let leftSxCoord = [
							letters[letters.indexOf(sxCoord[0]) - 1],
							sxCoord[1],
						];
						return leftSxCoord;
					}
				})();
				//prendo coordinata piu a destra e ricavo cordinata alla sua destra
				//se cordinata piu a destra è già "j" no
				const rightDxCoord = (() => {
					if (dxCoord[0] === "j") {
						return;
					} else {
						let rightDxCoord = [
							letters[letters.indexOf(dxCoord[0]) + 1],
							dxCoord[1],
						];
						return rightDxCoord;
					}
				})();
				//array con le coordinate da filtrare
				let toFilter = [];
				//inserisce solo se coordinate restituite sono vere
				if (leftSxCoord) {
					toFilter.push(leftSxCoord);
				}
				if (rightDxCoord) {
					toFilter.push(rightDxCoord);
				}
				//rimuove coordinate presenti in exluded coords
				let finalCoords = (() => {
					const filtered = toFilter.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return filtered;
				})();
				//imposta coordsToAttack
				coordsToAttack = finalCoords;
				console.log("toFilter", toFilter)
			}
			//hits in colonna
			// (tutte cord presenti hanno stessa lettera )
			else if (hitCoords.every((coord) => coord[0] === hitCoords[0][0])) {
				console.log("in colonna");

				//coordinata piu sotto
				const topCoord = (() => {
					let lowestY;
					let topCoord;
					hitCoords.forEach((coord) => {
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
				//coordinata piu in alto
				const bottomCoord = (() => {
					let highestY;
					let bottomCoord;
					hitCoords.forEach((coord) => {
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
				const underBottomCoord = (() => {
					if (bottomCoord[1] === 10) {
						return;
					} else {
						let underBottomCoord = [bottomCoord[0], bottomCoord[1] + 1];
						return underBottomCoord;
					}
				})();
				//prendo coordinata piu alta e ricavo cordinata sopra essa
				//se la cordinata sopra è gia 1 no
				const aboveTopCoord = (() => {
					if (topCoord[1] === 1) {
						return;
					} else {
						let aboveTopCoord = [topCoord[0], topCoord[1] - 1];
						return aboveTopCoord;
					}
				})();

				//array con le coordinate da filtrare
				let toFilter = [];
				//inserisce la variabile solo se è vera (ha restituito una cordinata e non undefine)
				if (underBottomCoord) {
					toFilter.push(underBottomCoord);
				}
				if (aboveTopCoord) {
					toFilter.push(aboveTopCoord);
				}
				//rimuove coordinate presenti in exluded coords
				let finalCoords = (() => {
					const filtered = toFilter.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return filtered;
				})();
				//imposta coordsToAttack
				coordsToAttack = finalCoords;
				console.log("toFilter", toFilter)
			}
		} else {
			console.log("0hitsuboard")
			//prende una coord a caso fra quelle non giocate
			// crea un array con tutte le coordinate possibili
			let allCoord = (() => {
				let array = [];
				for (let i = 0; i < letters.length; i++) {
					for (let j = 1; j <= 10; j++) {
						array.push([letters[i], j]);
					}
				}
				return array;
			})();
			//rimuove le coodinate già giocate (quindi navisunked e miss)
			let finalCoords = (() => {
				//rimuove coordinate presenti in exluded coords
				const filtered = allCoord.filter(
					(coord) =>
						!excludedCoords.some(
							(excluded) => excluded[0] === coord[0] && excluded[1] === coord[1]
						)
				);
				return filtered;
			})();
			//imposta coordsToAttack
			coordsToAttack = finalCoords;
		}
		//estrae coordianta da attaccare
		const choosedCoordToAttack =
			coordsToAttack[Math.floor(Math.random() * coordsToAttack.length)];
		//chiama received attack con coordinata estratta
		console.log("coord da scegliere", coordsToAttack);
		console.log("coord scelta", choosedCoordToAttack);
		game.player.gameboard.receiveAttack(choosedCoordToAttack);
	}
}
