import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

// let canvas_width = 1720;
let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();
image_data.data.fill(0);

// let inner = {r: 255, g: 100, b: 100};
// let out = {r:1,g:0,b:0};
// lib.sponge({x:100, y: 200}, inner, out);




context.putImageData(image_data, 0, 0); 