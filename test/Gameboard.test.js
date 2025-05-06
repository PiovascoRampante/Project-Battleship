import { Gameboard } from "../Gameboard";
import { Ship } from "../Ship";


let gameboard;

beforeEach(() => {
	gameboard = new Gameboard();
});

test("method createTable", () => {
	expect(Object.keys( Gameboard.createTable()).length).toBe(100);
});

test("table property", () => {
	expect(gameboard.table).toEqual(Gameboard.createTable());
});

test("occupant property dei table's square  ", () => {
	expect(gameboard.table.i10.occupant).toBeNull();
});

test("changeDirection method", ()=>{
	let before = gameboard.direction
	gameboard.changeDirection()
	expect(gameboard.direction).not.toBe(before)
})

test("placeShip method,horizontal", () => {
	gameboard.placeShips(5, "a1")
	expect(gameboard.table.a1.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.a2.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.a3.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.a4.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.a5.occupant).toBeInstanceOf(Ship);
});

test("placeShip method,vertical", () => {
	gameboard.changeDirection()
	gameboard.placeShips(5, "a1")
	expect(gameboard.table.a1.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.b1.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.c1.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.d1.occupant).toBeInstanceOf(Ship);
	expect(gameboard.table.e1.occupant).toBeInstanceOf(Ship);
});

//method receiveAttack controlla se chiamare hit o restituire miss
// test("method receiveAttack", ()=>{
// 	gameboard.placeShips(1, "a1")
// 	expect(gameboard.receiveAttack("a1")).toBeInstanceOf(Ship)
// 	expect(gameboard.table.a1.occupant.hitsTaken).toBe(1)
// 	expect(gameboard.receiveAttack("e4")).toBe("miss")
// 	expect(gameboard.table.a1.occupant.isSunk()).toBe(1)
// })
