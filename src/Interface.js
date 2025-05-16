export { createTable, showShips };

import ship3 from "./ship3.jpg";

function showShips(giocatore) {
	giocatore.gameboard.ships.forEach((ship) => {
		const image = document.createElement("img");
		const table = document.querySelector('.table');
		
		const start = ship.location[0].join("");
		const end = ship.location[ship.location.length - 1].join("");
		

		switch (ship.length) {
			case 3:
				image.src = ship3;
				document.querySelector("#a10").remove()
				
				table.appendChild(image);
				image.style.gridArea = "a10"
				image.style.width = "100%";
				image.style.height = "100%";
				image.style.objectFit = "contain";
				image.style.display = "block";
				break;
		}
	});
	// di ogni nave prende la lunghezza e quindi l'icona associata
	// prende prima e ultima coordinata
	// inserisce nelle celle corrispondenti icona?
}

function createTable() {
	const table = document.createElement("div");
	table.className = "table";
	const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

	//crea 11x11 div poi dal secondo al 13 da id lettera,dal 14 in poi..

	for (let index = 0; index < 122; index++) {
		const div = document.createElement("div");
		table.appendChild(div);
	}
	//imposta intestazione colonne,classi e id letter
	for (let index = 2; index < 12; index++) {
		const div = table.querySelector(`:nth-child(${index})`);
		div.className = "letter";
		div.textContent = `${alphabet[index - 2]}`.toUpperCase();
	}
	//parte dalla dodici ed ogni 11 da numero
	let counter = 1;
	for (let index = 12; index < 122; index += 11) {
		const div = table.querySelector(`:nth-child(${index})`);
		div.className = "number";
		div.textContent = `${counter}`;
		counter++;
	}
	//deve dare ai div la classe square e l'id con coordinate
	for (let row = 0; row < 10; row++) {
		for (let col = 0; col < 10; col++) {
			// Calcola l'indice del div nella griglia (escludendo la prima riga e colonna)
			const index = (row + 1) * 11 + (col + 2);
			const div = table.querySelector(`:nth-child(${index})`);
			div.className = "square";
			div.id = `${alphabet[col]}${row + 1}`;
		}
	}

	return table;
}
