import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();

let inner = {r:255, g:233, b:77};
let out = {r:1, g:0, b:0};
let ukuran = 48;
let posisi = {x:385, y:506};
let sliding = false;
let jejak = [{x:385, y:506, w:ukuran, h:ukuran}];
let jejaksekarang = null;

let dinding = [
    [{x:0, y:0}, {x:385, y:0}, {x:385, y:580}, {x:0, y:580}],
    [{x:865, y:0}, {x:1250, y:0}, {x:1250, y:580}, {x:865, y:580}],
    [{x:385, y:0}, {x:865, y:0}, {x:865, y:26}, {x:385, y:26}],
    [{x:385, y:554}, {x:865, y:554}, {x:865, y:580}, {x:385, y:580}],
    [{x:529, y:26}, {x:577, y:26}, {x:577, y:74}, {x:529, y:74}],
    [{x:673, y:26}, {x:865, y:26}, {x:865, y:74}, {x:673, y:74}],
    [{x:529, y:122}, {x:577, y:122}, {x:577, y:170}, {x:529, y:170}],
    [{x:385, y:170}, {x:433, y:170}, {x:433, y:218}, {x:385, y:218}],
    [{x:817, y:170}, {x:865, y:170}, {x:865, y:410}, {x:817, y:410}],
    [{x:673, y:266}, {x:721, y:266}, {x:721, y:314}, {x:673, y:314}],
    [{x:433, y:362}, {x:481, y:362}, {x:481, y:458}, {x:433, y:458}],
    [{x:577, y:410}, {x:625, y:410}, {x:625, y:458}, {x:577, y:458}],
    [{x:673, y:410}, {x:721, y:410}, {x:721, y:506}, {x:673, y:506}],
    [{x:769, y:410}, {x:865, y:410}, {x:865, y:554}, {x:769, y:554}],
    [{x:481, y:458}, {x:625, y:458}, {x:625, y:554}, {x:481, y:554}]
];

function gambardinding(){
    let warnabata = {r:110, g:60, b:28};
    for(let i=0; i<dinding.length; i++){
        let poly = dinding[i];
        let x = poly[0].x;
        let y = poly[0].y;
        let w = poly[1].x-poly[0].x;
        let h = poly[3].y-poly[0].y;

        for(let py=y;py<y+h;py++){
            for(let px=x;px<x+w;px++){
                if(px>=0&&px<canvas_handler.width&&py>=0&&py<canvas_handler.height){
                    let idx =4*(px+py*canvas_handler.width);
                    image_data.data[idx] = warnabata.r;
                    image_data.data[idx+1] = warnabata.g;
                    image_data.data[idx+2] = warnabata.b;
                    image_data.data[idx+3] = 255;
                }
            }
        }
    }
}

function apakah_dinding(x,y){
    for(let i=0;i<dinding.length;i++){
        let poly = dinding[i];
        let x1 = poly[0].x;
        let y1 = poly[0].y;
        let width = poly[1].x-poly[0].x;
        let height = poly[3].y-poly[0].y;
        if(x>=x1 && x<x1+width && y>=y1 && y<y1+height){
            return true;
        }
    }
    return false;
}

function apakah_cat(x,y){
    for(let i=0; i<jejak.length; i++){
        let j = jejak[i];
        if(x>=j.x && x<j.x+j.w && y>=j.y && y<j.y+j.h){
            return true;
        }
    }
    return false;
}

function cek_win(){
    let ada_yang_belum_dicat = false;
    for(let i=0; i<11; i++){
        for(let j=0; j<10; j++){
            let x_tengah = 385+(j*48)+24;
            let y_tengah = 26+(i*48)+24;
            if(apakah_dinding(x_tengah,y_tengah)==false && apakah_cat(x_tengah,y_tengah)==false){
                ada_yang_belum_dicat = true;
            }
        }
    }

    if(ada_yang_belum_dicat == false){
        localStorage.setItem("pintu_finish", "true");
        localStorage.setItem("warna_pintu", JSON.stringify({r:205, g:133, b:63}));
        localStorage.setItem("baru_selesai", "pintu");
        setTimeout(()=>{
            alert("Yeay! Pintu berhasil dicat!");
            window.location.href = "../Main/index.html";
        }, 100);
    }
}

function gambarjejak(){
    let warnajejak = {r:205, g:133, b:63};
    let semua = [];
    for(let i=0; i<jejak.length; i++){
        semua.push(jejak[i]);
    }
    if(jejaksekarang){
        semua.push(jejaksekarang);
    }

    for(let i=0;i<semua.length;i++){
        let j = semua[i];
        let ex = Math.min(canvas_handler.width, j.x+j.w);
        let ey = Math.min(canvas_handler.height, j.y+j.h);
        for(let py=Math.max(0, j.y); py<ey; py++){
            for(let px=Math.max(0, j.x); px<ex; px++){
                let idx = 4*(px+py*canvas_handler.width);
                image_data.data[idx] = warnajejak.r;
                image_data.data[idx+1] = warnajejak.g;
                image_data.data[idx+2] = warnajejak.b;
                image_data.data[idx+3] = 255;
            }
        }
    }
}

function gambar(){
    image_data.data.fill(0);
    gambarjejak();
    gambardinding();

    for(let py=posisi.y;py<posisi.y+ukuran;py++){
        for(let px=posisi.x; px<posisi.x+ukuran; px++){
            let idx = 4*(px+py*canvas_handler.width);
            image_data.data[idx] = 0;
            image_data.data[idx+1] = 0;
            image_data.data[idx+2] = 0;
            image_data.data[idx+3] = 0;
        }
    }
    lib.sponge2(posisi.x, posisi.y, ukuran, inner);
    context.putImageData(image_data, 0, 0);
}

let kecepatan = 45;
function gerak(arahx, arahy, targetx, targety, awalslide){
    if(sliding == true){
        let langkahx = arahx*Math.min(kecepatan, Math.abs(targetx-posisi.x));
        let langkahy = arahy*Math.min(kecepatan, Math.abs(targety-posisi.y));
        let translasi = mx.create_translasi(langkahx, langkahy);
        let posisibaru = mx.transform_point(posisi, translasi);
        let barux = Math.round(posisibaru.x);
        let baruy = Math.round(posisibaru.y);
        let minx = Math.min(awalslide.x, barux);
        let miny = Math.min(awalslide.y, baruy);
        let lebarjejak = Math.abs(barux-awalslide.x)+ukuran;
        let tinggijejak = Math.abs(baruy-awalslide.y)+ukuran;
        jejaksekarang = {x:minx, y:miny, w:lebarjejak, h:tinggijejak};
        posisi = {x:barux, y:baruy};
        gambar();

        if(posisi.x == targetx && posisi.y == targety){
            sliding = false;
            jejak.push(jejaksekarang);
            jejaksekarang = null;
            cek_win();
        }else{
            requestAnimationFrame(()=>gerak(arahx, arahy, targetx, targety, awalslide));
        }
    }
}

function slide(arahx, arahy){
    if(sliding == false){
        let targetx = posisi.x;
        let targety = posisi.y;
        if(arahx>0){
            targetx = canvas_handler.width-ukuran;
        }
        if(arahx<0){
            targetx = 0;
        }
        if(arahy>0){
            targety = canvas_handler.height-ukuran;
        }
        if(arahy<0){
            targety = 0;
        }

        for(let i=0;i<dinding.length;i++){
            let poly = dinding[i];
            let dx = poly[0].x;
            let dy = poly[0].y;
            let dw = poly[1].x-poly[0].x;
            let dh = poly[3].y-poly[0].y;

            if(arahx>0){
                if(posisi.y<dy+dh&&posisi.y+ukuran>dy&&dx>=posisi.x){
                    targetx = Math.min(targetx, dx-ukuran);
                }
            }else if(arahx<0){
                if(posisi.y<dy+dh &&posisi.y+ukuran>dy&&dx+dw<=posisi.x+ukuran){
                    targetx = Math.max(targetx, dx+dw);
                }
            }else if(arahy>0){
                if(posisi.x<dx+dw&&posisi.x+ukuran>dx&&dy>=posisi.y){
                    targety = Math.min(targety, dy-ukuran);
                }
            }else if(arahy<0){
                if(posisi.x<dx+dw&&posisi.x+ukuran>dx&&dy+dh<=posisi.y+ukuran){
                    targety = Math.max(targety, dy+dh);
                }
            }
        }

        if(targetx!=posisi.x||targety!=posisi.y){
            sliding = true;
            let awalslide = {x:posisi.x, y:posisi.y};
            requestAnimationFrame(()=>gerak(arahx, arahy, targetx, targety, awalslide));
        }
    }
}
gambar();

window.addEventListener("keydown", function(e){
    let tombol = e.key.toLowerCase();
    if(tombol=="arrowup"||tombol=="w"){
        slide(0, -1);
    }else if(tombol=="arrowdown"||tombol=="s"){
        slide(0, 1);
    }else if(tombol=="arrowleft"||tombol=="a"){
        slide(-1, 0);
    }else if(tombol=="arrowright"||tombol=="d"){
        slide(1, 0);
    }
});
