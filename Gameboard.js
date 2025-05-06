import { Ship } from "./Ship.js";
export { Gameboard };

class Gameboard {
	constructor(parameters) {
		this.sunkedShip = 0;
		this.activeShip = [];
		this.table = Gameboard.createTable();
		//orientamento con cui appaiono navi
		this.direction = "horizontal";
	}

	static createTable() {
		let table = {};
		const columns = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
		columns.forEach((element) => {
			for (let index = 1; index < 11; index++) {
				let propertyName = element + index;
				table[propertyName] = { occupant: null };
			}
		});
		return table;
	}

	changeDirection() {
		this.direction === "horizontal"
			? (this.direction = "vertical")
			: (this.direction = "horizontal");
	}

	placeShips(length, startSq) {
		//crea ship e la pusha in active ship
		const newShip = new Ship(length);
		this.activeShip.push(newShip);
		//conterrà sq da occupare per posizonare la barca
		const sqNeeded = [];
		sqNeeded.push(startSq);
		if (this.direction === "horizontal") {
			//in base a length di ship aumenta y e crea cordinate da occupare
			for (let index = 1; index <= length - 1; index++) {
				const lastElement = sqNeeded[sqNeeded.length - 1];
				const x = lastElement.charAt(0);
				const y = lastElement.slice(1);
				const newX = x;
				const newY = +y + 1;
				const newElement = newX + newY;
				sqNeeded.push(newElement);
			}
		} else if (this.direction === "vertical") {
			//in base a length di ship aumenta x e crea cordinate da occupare
			const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "j"];
			for (let index = 0; index < length - 1; index++) {
				const lastElement = sqNeeded[sqNeeded.length - 1];
				const x = lastElement.charAt(0);
				const y = lastElement.slice(1);
				const currentXIndex = alphabet.findIndex((letter) => letter === x);
				const newXIndex = currentXIndex + 1;
				const newX = alphabet[newXIndex];
				const newY = y;
				const newElement = newX + newY;
				sqNeeded.push(newElement);
			}
		}
		//se tutti sq necessari sono vuoti li riempe se uno è occupato da errore
		//potrebbe essere un check inutile
		let sqNeededAreFree = true;
		sqNeeded.forEach((element) => {
			if (!this.table[element].occupant === null) {
				sqNeededAreFree = false;
			}
		});
		if (sqNeededAreFree === true) {
			sqNeeded.forEach((element) => {
				this.table[element].occupant = newShip;
			});
		}
	}
	//controlla se in sq passato c'è nave e la colpisce o miss
	receiveAttack(sq) {
		
		if (this.table[sq].occupant === null) {
			this.table[sq].occupant = "miss";
			return this.table[sq].occupant;
		} else if (this.table[sq].occupant instanceof Ship) {
			const currentShip = this.table[sq].occupant;
			currentShip.hit();
			return this.table[sq].occupant;
		}
	}
}

// let gameboard = new Gameboard();
// console.log(gameboard.table);
