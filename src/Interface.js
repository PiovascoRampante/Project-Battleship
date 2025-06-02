export { createTable, showShips };

import hit from "./hit.gif";
import miss from "./miss.png";
import sight from "./sight.png";

import ship2o from "./ship2o.png";
import ship2v from "./ship2v.png";
import ship3o from "./ship3o.png";
import ship3v from "./ship3v.png";
import ship4o from "./ship4o.png";
import ship4v from "./ship4v.png";
import ship5o from "./ship5o.png";
import ship5v from "./ship5v.png";

function showShips() {
	player.gameboard.ships.forEach((ship) => {
		const image = document.createElement("img");
		const table = document.querySelector(".table");

		//restituisce direzione ship
		function checkDirection(ship) {
			if (ship.location[0][0] === ship.location[1][0]) {
				return "vertical";
			} else if (ship.location[0][1] === ship.location[1][1]) {
				return "horizontal";
			}
		}

		//in base a length e direzione imposta src immagine
		function chooseImage() {
			const shipDirection = checkDirection(ship);
			switch (ship.length) {
				case 2:
					if (shipDirection === "vertical") {
						image.src = ship2v;
					} else if (shipDirection === "horizontal") {
						image.src = ship2o;
					}

					break;
				case 3:
					if (shipDirection === "vertical") {
						image.src = ship3v;
					} else if (shipDirection === "horizontal") {
						image.src = ship3o;
					}
					break;
				case 4:
					if (shipDirection === "vertical") {
						image.src = ship4v;
					} else if (shipDirection === "horizontal") {
						image.src = ship4o;
					}
					break;
				case 5:
					if (shipDirection === "vertical") {
						image.src = ship5v;
					} else if (shipDirection === "horizontal") {
						image.src = ship5o;
					}
					break;
			}
		}
		//
		function setArea(){

		}
		//
		table.appendChild(image);
		image.style.gridArea = "a10";
		image.style.width = "100%";
		image.style.height = "100%";
		image.style.objectFit = "contain";
		image.style.display = "block";
	});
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
			div.className = `square ${alphabet[col]}${row + 1}`;
			
		}
	}

	return table;
}
