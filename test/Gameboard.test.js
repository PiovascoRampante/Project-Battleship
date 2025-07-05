import { Gameboard } from "../src/Gameboard";
import { Ship } from "../src/Ship";

let gameboard;

beforeEach(() => {
	gameboard = new Gameboard();
});

test("changeDirection method", () => {
	let before = gameboard.direction;
	gameboard.changeDirection();
	expect(gameboard.direction).not.toBe(before);
});

test("placeShip method,vertical", () => {
	gameboard.placeShips(5, ["a", 1]);
	expect(gameboard.ships[0].location[0]).toEqual(["a", 1]);
	expect(gameboard.ships[0].location[1]).toEqual(["a", 2]);
	expect(gameboard.ships[0].location[2]).toEqual(["a", 3]);
	expect(gameboard.ships[0].location[3]).toEqual(["a", 4]);
	expect(gameboard.ships[0].location[4]).toEqual(["a", 5]);
});

test("placeShip method,horizontal", () => {
	gameboard.direction = "horizontal";
	gameboard.placeShips(5, ["a", 1]);
	expect(gameboard.ships[0].location[0]).toEqual(["a", 1]);
	expect(gameboard.ships[0].location[1]).toEqual(["b", 1]);
	expect(gameboard.ships[0].location[2]).toEqual(["c", 1]);
	expect(gameboard.ships[0].location[3]).toEqual(["d", 1]);
	expect(gameboard.ships[0].location[4]).toEqual(["e", 1]);
});

test("method receiveAttack", () => {
	gameboard.placeShips(1, ["a", 1]);
	gameboard.receiveAttack(["a", 2]);
	gameboard.receiveAttack(["a", 1]);
	expect(gameboard.ships[0].hitsTaken).toBe(1);
	expect(gameboard.miss[0]).toEqual(["a", 2]);
});

test("method fleetDestroyed", () => {
	gameboard.placeShips(4, ["a", 1]);
	gameboard.receiveAttack(["a", 1]);
	gameboard.receiveAttack(["a", 2]);
	gameboard.receiveAttack(["a", 3]);
	gameboard.receiveAttack(["a", 4]);
	expect(gameboard.fleetDestroyed()).toBeTruthy();
});
