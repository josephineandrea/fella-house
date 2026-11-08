import grafLib from "../lib/graflib.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const imageData = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);

let lib = new grafLib(canvas_handler, imageData);

let pink  = {r:255, g:182, b:193};
let biru  = {r:186, g:225, b:255};
let putih = {r:255, g:255, b:255};

function start_background(){
    let ukuran_kotak = 50;
    let jumlah_kolom = Math.round(canvas_handler.width/ukuran_kotak);
    let jumlah_baris = Math.round(canvas_handler.height/ukuran_kotak);

    for(let i=0;i<jumlah_baris;i++){
        for(let j=0;j<jumlah_kolom;j++){
            let warna_kotak;
            let x = j*ukuran_kotak;
            let y = i*ukuran_kotak;

            if(i%2==0){
                if(j%2==0){
                    warna_kotak = pink;
                } else {
                    warna_kotak = biru;
                }
            } else {
                if(j%2==0){
                    warna_kotak = biru;
                } else {
                    warna_kotak = putih;
                }
            }

            lib.warna_kotak(x,y,warna_kotak,ukuran_kotak,ukuran_kotak);
        }
    }
    context.putImageData(lib.image_data,0,0);
}

function header_text(){
    context.font = "bold 150px 'Baloo 2', sans-serif";
    context.fillStyle = "rgb(61, 38, 30)";
    context.textAlign = "center";
    context.strokeStyle = "white";
    context.lineWidth = 12;
    context.lineJoin = "round";
    context.strokeText("Fella House", 625, 250);
    context.fillText("Fella House", 625, 250);
}

function start_text(){
    context.font = "bold 50px 'Baloo 2', sans-serif";
    context.fillStyle = "rgb(61, 38, 30)";
    context.textAlign = "center";
    context.strokeStyle = "white";
    context.lineWidth = 8;
    context.lineJoin = "round";
    context.strokeText("Start Game", 625, 370);
    context.fillText("Start Game", 625, 370);
}

canvas_handler.addEventListener("click", (vt)=>{
    let acuan_canvas = canvas_handler.getBoundingClientRect();
    let x = vt.clientX - acuan_canvas.left;
    let y = vt.clientY - acuan_canvas.top;

    if(x>=495 && x<=755 && y>=350 && y<=410){
        window.location.href = "../Main/index.html";
    }
})

canvas_handler.addEventListener("mousemove", (vt)=>{
    let acuan_canvas = canvas_handler.getBoundingClientRect();
    let x = (vt.clientX - acuan_canvas.left)*(canvas.width/acuan_canvas.width);
    let y = (vt.clientY - acuan_canvas.top)*(canvas.height/acuan_canvas.height);

    if(x>=495 && x<=755 && y>=350 && y<=410){
        canvas_handler.style.cursor = "pointer";
    } else {
        canvas_handler.style.cursor = "default";
    }
})

start_background();
document.fonts.ready.then(()=>{
    header_text();
    start_text();
});