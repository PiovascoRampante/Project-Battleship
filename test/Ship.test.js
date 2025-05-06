import { Ship } from "../Ship";

let ship

beforeEach(() => {
	ship = new Ship(4);
});

//lunghezza ship
test("istance length", () => {
	expect(ship.length).toBe(4);
});
//counter colpi presi
test("istance hitsTaken", () => {
	expect(ship.hitsTaken).toBe(0);
});
//traccia valore sunk
test("istance sunk", () => {
	expect(ship.sunk).toBe(false);
});
//method hit aumenta colpi presi
test("method hitsTaken", () => {
	ship.hit()
	expect(ship.hitsTaken).toBe(1);
});
//method isSunk cambia valore sunk
test("method isSunk", () => {
	ship.hit()
	ship.hit()
	ship.hit()
	ship.hit()
	ship.isSunk()
	expect(ship.sunk).toBe(true);
});