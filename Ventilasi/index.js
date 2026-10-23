import grafLib from "../lib/graflib.js";
import matrixLib from "../lib/matriks.js";

const canvas = document.querySelector("#canvas1");
const ctx = canvas.getContext("2d");
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

const gl = new grafLib(canvas, imageData);

const hijau    = { r: 102, g: 187, b: 80 };
const hijauTua = { r: 34,  g: 102, b: 40 };

// sponge ukuran tetap (120x90), cukup isi posisi { x, y }
gl.sponge({ x: 340, y: 255 }, hijau, hijauTua);

ctx.putImageData(gl.image_data, 0, 0);