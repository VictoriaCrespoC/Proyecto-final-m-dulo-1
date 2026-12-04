import {header, footer} from "./templates/template.js"
document.getElementById("header-container").innerHTML = header;
document.getElementById("footer-container").innerHTML = footer;

import background from "./utils/backgroundChange.js";
background();
setInterval(background, 15000); //programa que la funcion se repita a los 15 seg