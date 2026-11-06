import grafLib from "../lib/graflib.js";
import matrixLib from "../lib/matriks.js";

const canvas = document.querySelector("#canvas1");
const ctx = canvas.getContext("2d");
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

const grafika = new grafLib(canvas, imageData);

const hijau    = { r: 102, g: 187, b: 80 };
const hijauTua = { r: 34,  g: 102, b: 40 };


grafika.sponge({ x: 340, y: 255 }, hijau, hijauTua);

ctx.putImageData(grafika.image_data, 0, 0);