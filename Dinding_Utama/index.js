import grafLib from "./lib/grafika_lib_class.js";
import matrixLib from "./lib/matrix.js";

const canvas = document.querySelector("#canvas1");
const ctx = canvas.getContext("2d");
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

// 