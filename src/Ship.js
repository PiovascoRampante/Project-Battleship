export { Ship };

class Ship {
	constructor(number) {
		this.length = number;
		this.hitsTaken = [];
		this.sunk = false;
	}

	hit(attackCoord) {
		if (
			!Array.isArray(attackCoord) ||
			attackCoord.length !== 2 ||
			typeof attackCoord[0] !== "string" ||
			typeof attackCoord[1] !== "number"
		) {
			throw new Error(
				"Invalid input: array must contain a string as first element and a number as second element"
			);
		}
		this.hitsTaken.push(attackCoord);
		this.isSunk();
	}
	isSunk() {
		if (this.hitsTaken.length === this.length) {
			this.sunk = true;
			return this.sunk;
		}
		return this.sunk;
	}
}
