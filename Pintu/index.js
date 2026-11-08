import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();

let inner = { r: 255, g: 233, b: 77 };
let out = { r: 1, g: 0, b: 0 };
let posisi = { x: 0, y: 36 };
let showpin = "";
let randompin = "";
let angkamuncul = [];
let menang = false;
let kotakinputpin = false;
let nyawa = 1;
let sliding = false;
let showkotakkunci = null;
let posisikotakkunci = [
    { x: 1070, y: 400, w: 90, h: 90, tipe: "pin" },
    { x: 570, y: 430, w: 90, h: 90, tipe: "pin" },
    { x: 840, y: 490, w: 90, h: 90, tipe: "pin" },
    { x: 0, y: 490, w: 90, h: 90, tipe: "pin" },
    { x: 660, y: 36, w: 90, h: 90, tipe: "kotak input" }
];

function mulaigame() {
    showpin = "";
    posisi = { x: 0, y: 36 };
    randompin = Math.floor(1000 + Math.random() * 9000).toString();
    angkamuncul = [];
    menang = false;
    kotakinputpin = false;
    nyawa = 1;
    sliding = false;
    showkotakkunci = posisikotakkunci[0];

    let teksmenang = document.getElementById("winMessage");
    if (teksmenang) {
        teksmenang.style.display = "none";
    }
}
mulaigame();

let inputpin = "";
let msg = "";
function cekpin() {
    if (inputpin.length < 4) {
        msg = "Masukkan 4 digit PIN!";
        gambar();
        return;
    }

    if (inputpin == randompin) {
        menang = true;
        kotakinputpin = false;
        showkotakkunci = null;
        gambar();
        localStorage.setItem("pintu_finish", "true");
        localStorage.setItem("warna_pintu", JSON.stringify({r:139,g:69,b:19}));
        localStorage.setItem("baru_selesai", "pintu");
        setTimeout(()=>{
            window.location.href = "../Main/index.html";
        }, 100);
    } else {
        nyawa = 0;
        msg = "PIN Salah! Mengulang dari awal...";
        inputpin = "";
        gambar();
        setTimeout(function () {
            mulaigame();
            gambar();
        }, 1200);
    }
}

function ceknabrak() {
    let kena = posisi.x < showkotakkunci.x + showkotakkunci.w && posisi.x + 90 > showkotakkunci.x &&
               posisi.y < showkotakkunci.y + showkotakkunci.h && posisi.y + 90 > showkotakkunci.y;
    if (!kena){
        return false;
    } 

    if (showkotakkunci.tipe == "pin") {
        let angka = randompin[showpin.length];
        showpin += angka;
        let rd = { x: showkotakkunci.x, y: showkotakkunci.y, w: showkotakkunci.w, h: showkotakkunci.h, angka: angka };
        angkamuncul.push(rd);
        setTimeout(function () {
            angkamuncul = angkamuncul.filter(function (item) {
                return item != rd;
            });
            gambar();
        }, 3000);
        showkotakkunci = posisikotakkunci[showpin.length];
        return false;
    }
    kotakinputpin = true;
    inputpin = "";
    msg = "";
    return true;
}

let dinding = [
    [ { x: 570, y: 36 }, { x: 660, y: 36 }, { x: 660, y: 126 }, { x: 570, y: 126 } ],
    [ { x: 480, y: 340 }, { x: 750, y: 340 }, { x: 750, y: 430 }, { x: 480, y: 430 } ],
    [ { x: 660, y: 250 }, { x: 750, y: 250 }, { x: 750, y: 340 }, { x: 660, y: 340 } ],
    [ { x: 930, y: 160 }, { x: 1110, y: 160 }, { x: 1110, y: 250 }, { x: 930, y: 250 } ],
    [ { x: 150, y: 160 }, { x: 330, y: 160 }, { x: 330, y: 250 }, { x: 150, y: 250 } ],
    [ { x: 150, y: 250 }, { x: 240, y: 250 }, { x: 240, y: 340 }, { x: 150, y: 340 } ],
    [ { x: 570, y: 520 }, { x: 660, y: 520 }, { x: 660, y: 580 }, { x: 570, y: 580 } ],
    [ { x: 1070, y: 490 }, { x: 1160, y: 490 }, { x: 1160, y: 580 }, { x: 1070, y: 580 } ],
    [ { x: 1160, y: 400 }, { x: 1250, y: 400 }, { x: 1250, y: 580 }, { x: 1160, y: 580 } ],
    [ { x: 660, y: 430 }, { x: 750, y: 430 }, { x: 750, y: 580 }, { x: 660, y: 580 } ],
    [ { x: 750, y: 490 }, { x: 840, y: 490 }, { x: 840, y: 580 }, { x: 750, y: 580 } ],
    [ { x: 840, y: 250 }, { x: 930, y: 250 }, { x: 930, y: 340 }, { x: 840, y: 340 } ],
    [ { x: 150, y: 490 }, { x: 240, y: 490 }, { x: 240, y: 580 }, { x: 150, y: 580 } ],
    [ { x: 240, y: 430 }, { x: 330, y: 430 }, { x: 330, y: 580 }, { x: 240, y: 580 } ],
    [ { x: 60, y: 250 }, { x: 150, y: 250 }, { x: 150, y: 340 }, { x: 60, y: 340 } ],
    [ { x: 0, y: 250 }, { x: 60, y: 250 }, { x: 60, y: 340 }, { x: 0, y: 340 } ]
];

function gambardinding() {
    let warnadinding = { r: 139, g: 69, b: 19 };
    let warnagaris = { r: 160, g: 82, b: 45 };
    let warnaborder = { r: 1, g: 0, b: 0 };

    for (let i = 0; i < dinding.length; i++) {
        let poly = dinding[i];
        lib.polygon(poly, warnaborder.r, warnaborder.g, warnaborder.b);
        let x = poly[0].x;
        let y = poly[0].y;
        let w = poly[1].x - poly[0].x;
        let h = poly[3].y - poly[0].y;
        lib.floodFillStack(x + 1, y + 1, { r: 0, g: 0, b: 0 }, warnadinding);
        
        for (let j = y + 15; j < y + h - 5; j += 25) {
            lib.dda_line(x + 5, j, x + w - 5, j, warnagaris);
        }
    }
}

function gambarkotakkunci(pos, warnadlm, warnaluar, warnakunci, warnabg) {
    let x = Math.round(pos.x);
    let y = Math.round(pos.y);
    let w = Math.round(pos.w);
    let h = Math.round(pos.h);
    let tengahx = x + Math.floor(w / 2);
    let tengahy = y + Math.floor(h / 2);

    let kotakluar = [
        { x: x, y: y },
        { x: x + w - 1, y: y },
        { x: x + w - 1, y: y + h - 1 },
        { x: x, y: y + h - 1 }
    ];
    lib.polygon(kotakluar, warnaluar.r, warnaluar.g, warnaluar.b);
    lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);
    let jarak = 10;

    let kotakdalam = [
        { x: x + jarak, y: y + jarak },
        { x: x + w - 1 - jarak, y: y + jarak },
        { x: x + w - 1 - jarak, y: y + h - 1 - jarak },
        { x: x + jarak, y: y + h - 1 - jarak }
    ];
    lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
    lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnadlm);
    let r = 7;
    let tykunci = tengahy - 4;
    lib.lingkaran_polar(tengahx, tykunci, r, warnakunci);
    lib.floodFillStack(tengahx, tykunci, warnadlm, warnakunci);
    let lobangkuncibawah = [
        { x: tengahx - 3, y: tykunci },
        { x: tengahx + 3, y: tykunci },
        { x: tengahx + 3, y: tengahy + 12 },
        { x: tengahx - 3, y: tengahy + 12 }
    ];
    lib.polygon(lobangkuncibawah, warnakunci.r, warnakunci.g, warnakunci.b);
    lib.floodFillStack(tengahx, tengahy + 6, warnadlm, warnakunci);
}

function gambarinputpin() {
    context.fillStyle = "rgba(0, 0, 0, 0.6)";
    context.fillRect(0, 0, canvas_handler.width, canvas_handler.height);
    let x = 450;
    let y = 200;
    let w = 340;
    let h = 190;
    context.fillStyle = "#8B4513";
    context.fillRect(x, y, w, h);
    context.strokeStyle = "#3b2314";
    context.lineWidth = 3;
    context.strokeRect(x, y, w, h);
    context.fillStyle = "white";
    context.font = "20px Arial";
    context.textAlign = "left";
    context.textBaseline = "top";
    context.fillText("Masukkan PIN", x + 20, y + 15);

    for (let i = 0; i < 4; i++) {
        let bx = x + 20 + i * 75;
        let by = y + 55;
        context.fillStyle = "#5C4033";
        context.fillRect(bx, by, 60, 50);
        context.strokeStyle = "#3b2314";
        context.lineWidth = 2;
        context.strokeRect(bx, by, 60, 50);

        if (i < inputpin.length) {
            context.fillStyle = "white";
            context.font = "28px Arial";
            context.textAlign = "center";
            context.textBaseline = "middle";
            context.fillText(inputpin[i], bx + 30, by + 25);
        }
    }

    context.font = "14px Arial";
    context.textAlign = "left";
    context.textBaseline = "top";
    if (msg) {
        context.fillStyle = "#ffcccc";
        context.fillText(msg, x + 20, y + 120);
    } else {
        context.fillStyle = "white";
        context.fillText("Sisa percobaan: " + nyawa, x + 20, y + 120);
    }
    context.fillStyle = "#ffeb3b";
    context.font = "13px Arial";
    context.fillText("Ketik angka di keyboard | Enter: OK | Esc: Batal", x + 20, y + 150);
}

function gambar() {
    image_data.data.fill(0);
    if (showkotakkunci) {
        if (showkotakkunci.tipe == "pin") {
            gambarkotakkunci(showkotakkunci, { r: 139, g: 102, b: 84 }, { r: 61, g: 35, b: 20 },
                { r: 17, g: 11, b: 8 }, { r: 93, g: 64, b: 55 });
        } else {
            gambarkotakkunci(showkotakkunci, { r: 218, g: 165, b: 32 }, { r: 120, g: 85, b: 20 },
                { r: 20, g: 15, b: 10 }, { r: 180, g: 130, b: 30 });
        }
    }
    for (let py = posisi.y; py < posisi.y + 90; py++) {
        for (let px = posisi.x; px < posisi.x + 90; px++) {
            let idx = 4 * (px + py * canvas_handler.width);
            image_data.data[idx] = 0;
            image_data.data[idx + 1] = 0;
            image_data.data[idx + 2] = 0;
            image_data.data[idx + 3] = 0;
        }
    }
    gambardinding();
    lib.sponge2(posisi.x, posisi.y, 90, inner);
    context.putImageData(image_data, 0, 0);
    context.fillStyle = "rgba(20, 20, 20, 0.85)";
    context.fillRect(0, 0, canvas_handler.width, 36);
    context.fillStyle = "#fff";
    context.font = "bold 18px Arial";
    context.textAlign = "left";
    context.textBaseline = "middle";
    let tekspin = "_ _ _ _";
    if (showpin.length == 1) {
        tekspin = showpin[0] + " _ _ _";
    } else if (showpin.length == 2) {
        tekspin = showpin[0] + " " + showpin[1] + " _ _";
    } else if (showpin.length == 3) {
        tekspin = showpin[0] + " " + showpin[1] + " " + showpin[2] + " _";
    } else if (showpin.length == 4) {
        tekspin = showpin[0] + " " + showpin[1] + " " + showpin[2] + " " + showpin[3];
    }
    context.fillText("PIN: " + tekspin, 20, 18);

    for (let i = 0; i < angkamuncul.length; i++) {
        let rd = angkamuncul[i];
        context.fillStyle = "#4CAF50";
        context.font = "bold 38px Arial";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(rd.angka, rd.x + rd.w / 2, rd.y + rd.h / 2);
    }

    if (kotakinputpin == true) {
        gambarinputpin();
    }

    if (menang) {
        let teksmenang = document.getElementById("winMessage");
        if (teksmenang) {
            teksmenang.style.display = "block";
            teksmenang.innerHTML = "PINTU TERBUKA! GAME SELESAI!<br>PIN Benar: " + randompin;
        }
    }
}

function slide(arahx, arahy) {
    if (sliding == false && menang == false) {
        let targetx = posisi.x;
        let targety = posisi.y;
        if (arahx > 0) {
            targetx = canvas_handler.width - 90;
        }
        if (arahx < 0) {
            targetx = 0;
        }
        if (arahy > 0) {
            targety = canvas_handler.height - 90;
        }
        if (arahy < 0) {
            targety = 36;
        }

        for (let i = 0; i < dinding.length; i++) {
            let poly = dinding[i];
            let dx = poly[0].x;
            let dy = poly[0].y;
            let dw = poly[1].x - poly[0].x;
            let dh = poly[3].y - poly[0].y;

            if (arahx > 0) {
                if (posisi.y < dy + dh && posisi.y + 90 > dy && dx >= posisi.x) {
                    targetx = Math.min(targetx, dx - 90);
                }
            } else if (arahx < 0) {
                if (posisi.y < dy + dh && posisi.y + 90 > dy && dx + dw <= posisi.x + 90) {
                    targetx = Math.max(targetx, dx + dw);
                }
            } else if (arahy > 0) {
                if (posisi.x < dx + dw && posisi.x + 90 > dx && dy >= posisi.y) {
                    targety = Math.min(targety, dy - 90);
                }
            } else if (arahy < 0) {
                if (posisi.x < dx + dw && posisi.x + 90 > dx && dy + dh <= posisi.y + 90) {
                    targety = Math.max(targety, dy + dh);
                }
            }
        }

        // cek sudah nabrak atau blm
        if (targetx != posisi.x || targety != posisi.y) {
            sliding = true;
            let kecepatan = 25;

            function gerak() {
                if (sliding == true) {
                    let langkahx = arahx * Math.min(kecepatan, Math.abs(targetx - posisi.x));
                    let langkahy = arahy * Math.min(kecepatan, Math.abs(targety - posisi.y));
                    let translasi = mx.create_translasi(langkahx, langkahy);
                    let posisibaru = mx.transform_point(posisi, translasi);
                    posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };

                    let kena = ceknabrak();
                    gambar();

                    if (kena || (posisi.x == targetx && posisi.y == targety)) {
                        sliding = false;
                    } else {
                        requestAnimationFrame(gerak);
                    }
                }
            }
            requestAnimationFrame(gerak);
        }
    }
}
gambar();

window.addEventListener("keydown", function (e) {
    if (kotakinputpin) {
        if (nyawa > 0) {
            if (e.key >= "0" && e.key <= "9") {
                if (inputpin.length < 4) {
                    inputpin += e.key;
                    msg = "";
                    gambar();
                }
            } else if (e.key == "Backspace") {
                inputpin = inputpin.slice(0, -1);
                msg = "";
                gambar();
            } else if (e.key == "Enter") {
                cekpin();
            } else if (e.key == "Escape") {
                kotakinputpin = false;
                posisi.y = showkotakkunci.y + 90;
                gambar();
            }
        }
        e.preventDefault();
        return;
    }

    let tombol = e.key.toLowerCase();
    if (tombol == "arrowup" || tombol == "w") {
        slide(0, -1);
        e.preventDefault();
    } else if (tombol == "arrowdown" || tombol == "s") {
        slide(0, 1);
        e.preventDefault();
    } else if (tombol == "arrowleft" || tombol == "a") {
        slide(-1, 0);
        e.preventDefault();
    } else if (tombol == "arrowright" || tombol == "d") {
        slide(1, 0);
        e.preventDefault();
    }
});
