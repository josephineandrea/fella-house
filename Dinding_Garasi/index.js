import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();

let ukuran = 54;
let posisi = null;
let sliding = false;
let selesai = false;
let jejak = [];
let jejak_sekarang = null;
let kotak_garasi = [];

let dinding = [
    [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
    [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
    [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
    [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
    [{ x: 220, y: 74 }, { x: 274, y: 74 }, { x: 274, y: 128 }, { x: 220, y: 128 }],
    [{ x: 598, y: 74 }, { x: 652, y: 74 }, { x: 652, y: 128 }, { x: 598, y: 128 }],
    [{ x: 868, y: 74 }, { x: 922, y: 74 }, { x: 922, y: 128 }, { x: 868, y: 128 }],
    [{ x: 328, y: 128 }, { x: 382, y: 128 }, { x: 382, y: 182 }, { x: 328, y: 182 }],
    [{ x: 544, y: 182 }, { x: 598, y: 182 }, { x: 598, y: 236 }, { x: 544, y: 236 }],
    [{ x: 868, y: 182 }, { x: 976, y: 182 }, { x: 976, y: 236 }, { x: 868, y: 236 }],
    [{ x: 274, y: 236 }, { x: 328, y: 236 }, { x: 328, y: 290 }, { x: 274, y: 290 }],
    [{ x: 652, y: 236 }, { x: 706, y: 236 }, { x: 706, y: 290 }, { x: 652, y: 290 }],
    [{ x: 922, y: 236 }, { x: 976, y: 236 }, { x: 976, y: 290 }, { x: 922, y: 290 }],
    [{ x: 976, y: 290 }, { x: 1030, y: 290 }, { x: 1030, y: 398 }, { x: 976, y: 398 }],
    [{ x: 922, y: 344 }, { x: 976, y: 344 }, { x: 976, y: 398 }, { x: 922, y: 398 }],
    [{ x: 598, y: 398 }, { x: 706, y: 398 }, { x: 706, y: 452 }, { x: 598, y: 452 }],
    [{ x: 220, y: 452 }, { x: 274, y: 452 }, { x: 274, y: 506 }, { x: 220, y: 506 }]
];

function mulaigame() {
    posisi = { x: 220, y: 398 };
    sliding = false;
    selesai = false;
    jejak = [{ x: 220, y: 398, w: ukuran, h: ukuran }];
    jejak_sekarang = null;
    kotak_garasi = [
        { x: 436, y: 150, y1: 74, y2: 452, arahy: 1, speed: 2 },
        { x: 760, y: 300, y1: 74, y2: 452, arahy: -1, speed: 2 }
    ];
}
mulaigame();

function gambardinding() {
    let warnadinding = { r: 120, g: 120, b: 120 };
    let warnagaris = { r: 1, g: 0, b: 0 };

    for (let i = 0; i < dinding.length; i++) {
        let poly = dinding[i];
        let x = poly[0].x;
        let y = poly[0].y;
        let w = poly[1].x - poly[0].x;
        let h = poly[3].y - poly[0].y;

        lib.warna_kotak(x, y, warnadinding, w, h);
        lib.polygon(poly, warnagaris.r, warnagaris.g, warnagaris.b);
    }
}

function apakah_dinding(x, y) {
    for (let i = 0; i < dinding.length; i++) {
        let poly = dinding[i]
        let x1 = poly[0].x
        let y1 = poly[0].y
        let width = poly[1].x - poly[0].x
        let height = poly[3].y - poly[0].y
        if (x >= x1 && x < x1 + width && y >= y1 && y < y1 + height) {
            return true;
        }
    }
    return false;
}

function apakah_track(x, y) {
    for (let i = 0; i < kotak_garasi.length; i++) {
        let garasi_skrg = kotak_garasi[i]
        let x1 = garasi_skrg.x
        let y1 = garasi_skrg.y1
        let width = ukuran
        let height = garasi_skrg.y2 - garasi_skrg.y1 + ukuran
        if (x >= x1 && x < x1 + width && y >= y1 && y < y1 + height) {
            return true;
        }
    }
    return false;
}

function apakah_cat(x, y) {
    for (let i = 0; i < jejak.length; i++) {
        let jejak_skrg = jejak[i];
        if (x >= jejak_skrg.x && x < jejak_skrg.x + jejak_skrg.w && y >= jejak_skrg.y && y < jejak_skrg.y + jejak_skrg.h) {
            return true;
        }
    }
    return false;
}

function cek_win() {
    let ada_yang_belum_dicat = false;
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 15; j++) {
            let x_tengah_kotak = 220 + (j * 54) + 27
            let y_tengah_kotak = 74 + (i * 54) + 27

            if (apakah_dinding(x_tengah_kotak, y_tengah_kotak) == false && apakah_track(x_tengah_kotak, y_tengah_kotak) == false && apakah_cat(x_tengah_kotak, y_tengah_kotak) == false) {
                ada_yang_belum_dicat = true;
            }
        }
    }

    if (ada_yang_belum_dicat == false) {
        selesai = true;
        localStorage.setItem("garasi_finish", "true");
        localStorage.setItem("warna_garasi", JSON.stringify({ r: 215, g: 165, b: 125 }));
        localStorage.setItem("baru_selesai", "dinding garasi");
        setTimeout(() => {
            alert("Yeay! Dinding garasi berhasil dicat!");
            window.location.href = "../Main/index.html";
        }, 100);
    }
}

function gambartrack() {
    let warnajalur = { r: 232, g: 236, b: 240 };
    let warnaluar = { r: 55, g: 62, b: 70 };

    for (let i = 0; i < kotak_garasi.length; i++) {
        let garasi_skrg = kotak_garasi[i];
        let x = garasi_skrg.x;
        let y = garasi_skrg.y1;
        let w = ukuran;
        let h = garasi_skrg.y2 - garasi_skrg.y1 + ukuran;

        lib.warna_kotak(x, y, { r: 0, g: 0, b: 0 }, w, h);

        let kotakluar = [
            { x: x, y: y },
            { x: x + w - 1, y: y },
            { x: x + w - 1, y: y + h - 1 },
            { x: x, y: y + h - 1 }
        ];
        lib.polygon(kotakluar, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnajalur);
    }
}

function gambargarasi() {
    let warnaluar = { r: 45, g: 50, b: 58 };
    let warnakotak = { r: 170, g: 130, b: 98 };

    for (let i = 0; i < kotak_garasi.length; i++) {
        let garasi_skrg = kotak_garasi[i];
        let x = garasi_skrg.x;
        let y = garasi_skrg.y;

        lib.warna_kotak(x, y, { r: 0, g: 0, b: 0 }, ukuran, ukuran);

        let kotakluar = [
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ];
        lib.polygon(kotakluar, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnakotak);

        for (let gy = y + 13; gy <= y + ukuran - 13; gy += 13) {
            lib.dda_line(x + 6, gy, x + ukuran - 7, gy, warnaluar);
        }
    }
}

function gambarjejak() {
    let warnajejak = { r: 215, g: 165, b: 125 };
    for (let i = 0; i < jejak.length; i++) {
        let jejak_skrg = jejak[i];
        lib.warna_kotak(jejak_skrg.x, jejak_skrg.y, warnajejak, jejak_skrg.w, jejak_skrg.h);
    }
    if (jejak_sekarang) {
        lib.warna_kotak(jejak_sekarang.x, jejak_sekarang.y, warnajejak, jejak_sekarang.w, jejak_sekarang.h);
    }
}

function gambar(){
    lib.clearScreen(context, canvas_handler);
    gambarjejak();
    gambartrack();
    gambardinding();
    gambargarasi();

    lib.warna_kotak(posisi.x, posisi.y, { r: 0, g: 0, b: 0 }, ukuran, ukuran);
    lib.sponge2(posisi.x, posisi.y, ukuran, inner);
    context.putImageData(lib.image_data, 0, 0);
}

function ceknabrak() {
    let margin = 6;
    for (let i = 0; i < kotak_garasi.length; i++) {
        let garasi_skrg = kotak_garasi[i];
        let kena = posisi.x + margin < garasi_skrg.x + ukuran - margin &&
            posisi.x + ukuran - margin > garasi_skrg.x + margin &&
            posisi.y + margin < garasi_skrg.y + ukuran - margin &&
            posisi.y + ukuran - margin > garasi_skrg.y + margin;
        if (kena) {
            return true;
        }
    }
    return false;
}

function ulanggame() {
    mulaigame();
    gambar();
}

function animasigarasi() {
    for (let i = 0; i < kotak_garasi.length; i++) {
        let garasi_skrg = kotak_garasi[i];
        let langkahy = garasi_skrg.arahy * garasi_skrg.speed;
        let translasi = mx.create_translasi(0, langkahy);
        let posisi_baru = mx.transform_point({ x: garasi_skrg.x, y: garasi_skrg.y }, translasi);
        garasi_skrg.y = posisi_baru.y;

        if (garasi_skrg.y >= garasi_skrg.y2) {
            garasi_skrg.y = garasi_skrg.y2;
            garasi_skrg.arahy = -1;
        } else if (garasi_skrg.y <= garasi_skrg.y1) {
            garasi_skrg.y = garasi_skrg.y1;
            garasi_skrg.arahy = 1;
        }
    }

    if (sliding == false && selesai == false) {
        if (ceknabrak()) {
            ulanggame();
        } else {
            gambar();
        }
    }
    requestAnimationFrame(animasigarasi);
}

function slide(arahx, arahy) {
    if (sliding == false && selesai == false) {
        let targetx = posisi.x;
        let targety = posisi.y;
        if (arahx > 0) {
            targetx = canvas_handler.width - ukuran;
        }
        if (arahx < 0) {
            targetx = 0;
        }
        if (arahy > 0) {
            targety = canvas_handler.height - ukuran;
        }
        if (arahy < 0) {
            targety = 0;
        }

        for (let i = 0; i < dinding.length; i++) {
            let poly = dinding[i];
            let dx = poly[0].x;
            let dy = poly[0].y;
            let dw = poly[1].x - poly[0].x;
            let dh = poly[3].y - poly[0].y;

            if (arahx > 0) {
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx >= posisi.x) {
                    if (dx - ukuran < targetx) targetx = dx - ukuran;
                }
            } else if (arahx < 0) {
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx + dw <= posisi.x + ukuran) {
                    if (dx + dw > targetx) targetx = dx + dw;
                }
            } else if (arahy > 0) {
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy >= posisi.y) {
                    if (dy - ukuran < targety) targety = dy - ukuran;
                }
            } else if (arahy < 0) {
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy + dh <= posisi.y + ukuran) {
                    if (dy + dh > targety) targety = dy + dh;
                }
            }
        }

        // cek sudah nabrak atau blm
        if (targetx != posisi.x || targety != posisi.y) {
            sliding = true;
            let kecepatan = 18;
            let titik_awal = { x: posisi.x, y: posisi.y };

            function gerak() {
                if (sliding == true) {
                    let langkahx = arahx * kecepatan;
                    let langkahy = arahy * kecepatan;
                    let translasi = mx.create_translasi(langkahx, langkahy);
                    let posisi_baru = mx.transform_point(posisi, translasi);
                    posisi = { x: posisi_baru.x, y: posisi_baru.y };

                    if (arahx > 0 && posisi.x > targetx) posisi.x = targetx;
                    if (arahx < 0 && posisi.x < targetx) posisi.x = targetx;
                    if (arahy > 0 && posisi.y > targety) posisi.y = targety;
                    if (arahy < 0 && posisi.y < targety) posisi.y = targety;

                    if (arahx > 0) {
                        jejak_sekarang = { x: titik_awal.x, y: titik_awal.y, w: posisi.x - titik_awal.x + ukuran, h: ukuran };
                    } else if (arahx < 0) {
                        jejak_sekarang = { x: posisi.x, y: posisi.y, w: titik_awal.x - posisi.x + ukuran, h: ukuran };
                    } else if (arahy > 0) {
                        jejak_sekarang = { x: titik_awal.x, y: titik_awal.y, w: ukuran, h: posisi.y - titik_awal.y + ukuran };
                    } else if (arahy < 0) {
                        jejak_sekarang = { x: posisi.x, y: posisi.y, w: ukuran, h: titik_awal.y - posisi.y + ukuran };
                    }

                    if (ceknabrak()) {
                        ulanggame();
                        return;
                    }

                    gambar();

                    if (posisi.x == targetx && posisi.y == targety) {
                        sliding = false;
                        jejak.push(jejak_sekarang);
                        jejak_sekarang = null;
                        cek_win()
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
requestAnimationFrame(animasigarasi);

window.addEventListener("keydown", function (e) {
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
