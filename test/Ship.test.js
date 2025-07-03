import { Ship } from "../src/Ship";

describe("Ship class", () => {
	let ship;

	beforeEach(() => {
		ship = new Ship(4); //crea nova ship di lunghezza 4 ad ogni test
	});

	describe("istance properties inizializzate", () => {
		test("istance length è 4", () => {
			expect(ship.length).toBe(4);
		});
		test("istance hitsTaken è array vuoto", () => {
			expect(ship.hitsTaken).toEqual([]);
		});
		test("istance sunk è false", () => {
			expect(ship.sunk).toBe(false);
		});
	});

	//method hit
	describe("method hit", () => {

		test("lancia errore se argomento non è nel formato atteso", () => {
			expect(()=>{ship.hit(["a","1"])}).toThrow(
				"Invalid input: array must contain a string as first element and a number as second element"
			);
		});

		test("pusha la coordinata in hitsTaken", () => {
			ship.hit(["a", 1]);
			expect(ship.hitsTaken).toEqual([["a", 1]]);
		});

		test("verifica che chiami il method isSunk", () => {
			// Crea una spia sul metodo isSunk
			const isSunkSpy = jest.spyOn(ship, "isSunk");
			ship.hit(["a", 1]);			
			expect(isSunkSpy).toHaveBeenCalled();// Verifica che isSunk sia stato chiamato una volta
			isSunkSpy.mockRestore(); // NON serve perchè crea nuova istanza ad ogni test
		});
	});

	describe("method isSunk", () => {
		test("restituisce valore di ship.sunk", () => {
			expect(ship.isSunk()).toBe(ship.sunk);
		});
		test("se hitsTaken è pari a lenght,imposta sunk con true", () => {
			ship.hitsTaken.push(["a", 1]);
			ship.hitsTaken.push(["a", 2]);
			ship.hitsTaken.push(["a", 3]);
			ship.hitsTaken.push(["a", 4]);
			ship.isSunk();
			expect(ship.sunk).toBe(true);
		});
	});
});
