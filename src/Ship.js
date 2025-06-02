export { Ship };

class Ship {
	constructor(number) {		
		this.length = number;
		this.hitsTaken = [];
		this.sunk = false;
	}

	hit(coord) {
		this.hitsTaken.push(coord);
		this.isSunk()
	}
	isSunk() {
		if (this.hitsTaken.length === this.length) {
			this.sunk = true;
			return this.sunk;
		}
	}
}
