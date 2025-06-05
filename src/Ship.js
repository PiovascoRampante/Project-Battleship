export { Ship };

class Ship {
	constructor(number) {		
		this.length = number;
		this.hitsTaken = [];
		this.sunk = false;
	}

	hit(attackCoord) {
		this.hitsTaken.push(attackCoord);
		this.isSunk()
	}
	isSunk() {
		if (this.hitsTaken.length === this.length) {
			this.sunk = true;
			return this.sunk;
		}
	}
}
