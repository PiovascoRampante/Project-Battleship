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

		//coordinate miss
		let missCoords = game.player.gameboard.miss;
		//coordinate sunked ship
		const sunkedCoords = (() => {
			let sunkedCoords = [];
			game.player.gameboard.ships.forEach((ship) => {
				if (ship.sunk) {
					ship.location.forEach((coord) => sunkedCoords.push(coord));
				}
			});
			return sunkedCoords;
		})();
		//contiene coordinate hit escludendo quelli di navi affondate
		const hitsOnBrd = (() => {
			let hitsOnBrd = [];
			game.player.gameboard.ships.forEach((ship) => {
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
			const hitPresent = hitsOnBrd[0]; //cordinata hit presente sul board
			const hitLetter = hitPresent[0]; //la lettera della coordinata hit
			const hitNumber = hitPresent[1]; //il numero della coordinata hit
			//lateralCoords è un array con le coordinate laterali esistenti (no-overflow)
			const lateralCoords = (() => {
				const letterIndex = letters.indexOf(hitLetter);
				const nextLetter = letters[letterIndex + 1];
				const previousLetter = letters[letterIndex - 1];
				if (hitLetter === "a") {
					//ritorna solo coordinata a destra
					return [[nextLetter, hitNumber]];
				} else if (hitLetter === "j") {
					//restituisce solo coordinata a sinistra
					return [[previousLetter, hitNumber]];
				} else {
					//restituisce cordinata destra e sinistra
					return [
						[previousLetter, hitNumber],
						[nextLetter, hitNumber],
					];
				}
			})();
			//verticalCoords è un array con le coordinate verticali esistenti (no-overflow)
			const verticalCoords = (() => {
				if (hitNumber === 1) {
					//ritorna solo coordinata sotto
					return [[hitLetter, hitNumber + 1]];
				} else if (hitNumber === 10) {
					//ritorna solo coordinata sopra
					return [[hitLetter, hitNumber - 1]];
				} else {
					//ritorna coordinata sopra e sotto
					return [
						[hitLetter, hitNumber - 1],
						[hitLetter, hitNumber + 1],
					];
				}
			})();
			//contiene tutte cordinate possibili
			const aroundCoords = [lateralCoords, verticalCoords].flat();
			//imposta possibleCs
			possibleCs = aroundCoords;
		}
		// + di 1 hit sul campo
		else if (hitsOnBrd.length > 1) {
			// 1 riga hit (tutti hit stesso numero)
			if (hitsOnBrd.every((coord) => coord[1] === hitsOnBrd[0][1])) {
				console.log("in riga");
				//hit piu a sinistra
				const sxHit = (() => {
					//determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
					let lowestI;
					let lowInCoord;
					//aggiorna lowestI e lowincoord
					hitsOnBrd.forEach((coord) => {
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
					hitsOnBrd.forEach((coord) => {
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
				//coordinata a sx di sxhit o undefined (se sxhit è già "a" )
				const leftSxHit = (() => {
					if (sxHit[0] === "a") {
						return;
					} else {
						return [letters[letters.indexOf(sxHit[0]) - 1], sxHit[1]];
					}
				})();
				//coordinata a dx di dxhit o undefined (se dxhit è già "j" )
				const rightDxHit = (() => {
					if (dxHit[0] === "j") {
						return;
					} else {
						return [letters[letters.indexOf(dxHit[0]) + 1], dxHit[1]];
					}
				})();

				//solo coordinate,undefined non inseriti (undefined sono fuoribordo)
				const avaibleCoord = (() => {
					let avaibleCoord = [];
					//inserisce solo se coordinate restituite sono definite
					if (leftSxHit) {
						avaibleCoord.push(leftSxHit);
					}
					if (rightDxHit) {
						avaibleCoord.push(rightDxHit);
					}
					return avaibleCoord;
				})();

				//rimuove coordinate presenti in exluded coords
				const purifiedCoords = (() => {
					const filtered = avaibleCoord.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return filtered;
				})();

				//imposta possibleCs con purifiedCoords o con coordinate sopra/sotto il primo hit
				if (purifiedCoords.length >= 1) {
					possibleCs = purifiedCoords;
				} else if (purifiedCoords.length === 0) {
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
				//hit + in alto
				const topHit = (() => {
					let lowestY;
					let topCoord;
					hitsOnBrd.forEach((coord) => {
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
					hitsOnBrd.forEach((coord) => {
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

				//solo coordinate,undefined non inseriti (undefined sono fuoribordo)
				const avaibleCoord = (() => {
					let avaibleCoord = [];
					//inserisce la variabile solo se è vera (ha restituito una cordinata e non undefine)
					if (underBottomHit) {
						avaibleCoord.push(underBottomHit);
					}
					if (aboveTopHit) {
						avaibleCoord.push(aboveTopHit);
					}
					return avaibleCoord;
				})();

				//rimuove coordinate presenti in exluded coords
				const purifiedCoords = (() => {
					const filtered = avaibleCoord.filter(
						(coord) =>
							!excludedCoords.some(
								(excluded) =>
									excluded[0] === coord[0] && excluded[1] === coord[1]
							)
					);
					return filtered;
				})();

				//imposta possibleCs con purifiedCoords o con coordinate sopra/sotto il primo hit
				if (purifiedCoords.length >= 1) {
					possibleCs = purifiedCoords;
				} else if (purifiedCoords.length === 0) {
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
					//inizializza
					let rowHit = [];
					//ciclo deve pushare in rowhit cordinate con stesso number
					for (let i = 0; i < hitsOnBrd.length; i++) {
						//se ci sono altre coord con stesso number di coordinata i,crea array
						if (
							hitsOnBrd.some((coord) => {
								//la seconda condizione evita che restituisca true confrontando la coordinata con se stessa
								coord[1] === hitsOnBrd[i][1] && coord[0] !== hitsOnBrd[i][0];
							})
						) {
							// pusha coordinate con stesso number di hitsOnBrd[i]
							hitsOnBrd.forEach((coord) => {
								if (coord[1] === hitsOnBrd[i][1]) {
									rowHit.push(coord);
								}
							});
							break;
						}
					}
					return rowHit;
				})();
				//contiene hit in colonna
				const columnHit = (() => {
					//inizializza
					let columnHit = [];
					//loop deve pushare coordinate con stessa lettera
					for (let i = 0; i < array.hitsOnBrd; i++) {
						//se lettera della coordinata attuale è condivisa da almeno un altra cooridnata
						if (
							hitsOnBrd.some((coord) => {
								//condizione evita che restituisca true confrontandosi con se stessa
								coord[0] === hitsOnBrd[i][0] && coord[1] !== hitsOnBrd[i][1];
							})
						) {
							//pusha elementi che hanno stessla lettera di hitsOnBrd[i]
							hitsOnBrd.forEach((coord) => {
								if (coord[0] === hitsOnBrd[i][0]) {
									columnHit.push(coord);
								}
							});
							break;
						}
					}
					return columnHit;
				})();
				//restituisce coord su asse libero
				const viableCoord = (() => {
					//hit piu a sinistra
					const sxHit = (() => {
						//determino coordinata piu a sinistra prendendo coordinata con index lettera piu basso
						let lowestI;
						let lowInCoord;
						//aggiorna lowestI e lowincoord
						rowHit.forEach((coord) => {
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
						rowHit.forEach((coord) => {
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
					//coordinata a sinistra di hit + a sinistra o undefined (quando è già "a")
					const leftSxHit = (() => {
						if (sxHit[0] === "a") {
							return;
						} else {
							return [letters[letters.indexOf(sxHit[0]) - 1], sxHit[1]];
						}
					})();
					//coordinata a destra di hit + a destra o undefined (quando è già "j")
					const rightDxHit = (() => {
						if (dxHit[0] === "j") {
							return;
						} else {
							return [letters[letters.indexOf(dxHit[0]) + 1], dxHit[1]];
						}
					})();
					//restituisce coord/s valide o undefined
					const purifLatCoords = (() => {
						const nastyLateral = [leftSxHit, rightDxHit];
						//rimuove coordinate presenti in exluded coords
						const purifLat = nastyLateral.filter(
							(coord) =>
								!excludedCoords.some(
									(excluded) =>
										excluded[0] === coord[0] && excluded[1] === coord[1]
								)
						);
						return purifLat;
					})();
					if (purifLatCoords) {
						//le gioca
					}
					//riga non giocabile gioca colonna
				})();
				//se la riga è bloccata gioca in colonna

				//se la colonna è bloccata gioca in riga
			}
		}
		// 0 hit sul campo
		else if (hitsOnBrd.length === 0) {
			console.log("0hitsuboard");
			// crea un array con tutte le coordinate della tabella
			let allCoord = (() => {
				let array = [];
				for (let i = 0; i < letters.length; i++) {
					for (let j = 1; j <= 10; j++) {
						array.push([letters[i], j]);
					}
				}
				return array;
			})();
			//imposta possibleCs
			possibleCs = allCoord;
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
		game.player.gameboard.receiveAttack(drawnCoord);
		//console log
		console.log("possibleCs", possibleCs);
		console.log("purifiedCoords", purifiedCoords);
		console.log("drawnCoord", drawnCoord);
	}
}
