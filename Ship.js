export { Ship };

class Ship {
	constructor(number) {		
		this.length = number;
		this.hitsTaken = 0;
		this.sunk = false;
	}

	hit() {
		this.hitsTaken++;
	}
	isSunk() {
		if (this.hitsTaken === this.length) {
			this.sunk = true;
			return this.sunk;
		}
	}
}
