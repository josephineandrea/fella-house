import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();

if (!lib.sponge2) {
    lib.sponge2 = function (x, y, size, warna) {
        let rx = Math.round(x);
        let ry = Math.round(y);
        let s = Math.round(size);
        let koordinat_sponge = [
            { x: rx, y: ry },
            { x: rx + s, y: ry },
            { x: rx + s, y: ry + s },
            { x: rx, y: ry + s }
        ];

        this.polygon(koordinat_sponge, warna.r, warna.g, warna.b);
        this.floodFillStack(rx + 2, ry + 2, { r: 0, g: 0, b: 0 }, warna);
        this.polygon(koordinat_sponge, 0, 0, 0);

        let warna_detail_sponge = {
            r: Math.round(warna.r * 0.7),
            g: Math.round(warna.g * 0.7),
            b: Math.round(warna.b * 0.7)
        };

        this.lingkaran_polar(Math.round(rx + s * 0.3), Math.round(ry + s * 0.35), 2, warna_detail_sponge);
        this.lingkaran_polar(Math.round(rx + s * 0.7), Math.round(ry + s * 0.3), 3, warna_detail_sponge);
        this.lingkaran_polar(Math.round(rx + s * 0.45), Math.round(ry + s * 0.7), 2, warna_detail_sponge);
        this.floodFillStack(Math.round(rx + s * 0.3), Math.round(ry + s * 0.35), warna, warna_detail_sponge);
        this.floodFillStack(Math.round(rx + s * 0.7), Math.round(ry + s * 0.3), warna, warna_detail_sponge);
        this.floodFillStack(Math.round(rx + s * 0.45), Math.round(ry + s * 0.7), warna, warna_detail_sponge);
    };
}

let inner = { r: 255, g: 233, b: 77 };
let out = { r: 1, g: 0, b: 0 };
let ukuran = 54;
let ukuran_sponge = 54;
let posisi = { x: 220, y: 398 };
let sliding = false;
let selesai = false;
let jejak = [{ x: 220, y: 398, w: ukuran, h: ukuran }];
let jejaksekarang = null;
let kotakgarasi = [];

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
    ukuran_sponge = ukuran;
    posisi = { x: 220, y: 398 };
    sliding = false;
    selesai = false;
    jejak = [{ x: 220, y: 398, w: ukuran, h: ukuran }];
    jejaksekarang = null;
    kotakgarasi = [
        { x: 436, y: 150, x1: 436, y1: 74, x2: 436, y2: 452, arahx: 0, arahy: 1, speed: 1.8 },
        { x: 760, y: 300, x1: 760, y1: 74, x2: 760, y2: 452, arahx: 0, arahy: -1, speed: 2.0 }
    ];
}
mulaigame();

function gambardindingbatubata() {
    let warnabata = { r: 95, g: 105, b: 115 };
    let warnagaris = { r: 45, g: 52, b: 60 };

    for (let i = 0; i < dinding.length; i++) {
        let poly = dinding[i];
        let x = poly[0].x;
        let y = poly[0].y;
        let w = poly[1].x - poly[0].x;
        let h = poly[3].y - poly[0].y;

        for (let py = y; py < y + h; py++) {
            for (let px = x; px < x + w; px++) {
                if (px >= 0 && px < canvas_handler.width && py >= 0 && py < canvas_handler.height) {
                    let idx = 4 * (px + py * canvas_handler.width);
                    image_data.data[idx] = warnabata.r;
                    image_data.data[idx + 1] = warnabata.g;
                    image_data.data[idx + 2] = warnabata.b;
                    image_data.data[idx + 3] = 255;
                }
            }
        }
        lib.polygon(poly, warnagaris.r, warnagaris.g, warnagaris.b);
        let tinggibata = 18;
        let lebarbata = 27;

        for (let ry = y + tinggibata; ry < y + h - 2; ry += tinggibata) {
            lib.dda_line(x + 1, ry, x + w - 1, ry, warnagaris);
        }

        let baris = 0;
        for (let ry = y; ry < y + h; ry += tinggibata) {
            let bawah = ry + tinggibata;
            if (bawah > y + h - 1) {
                bawah = y + h - 1;
            }

            let geser = 0;
            if (baris % 2 == 1) {
                geser = Math.round(lebarbata / 2);
            }

            for (let vx = x + geser; vx < x + w - 2; vx += lebarbata) {
                if (vx > x + 2) {
                    lib.dda_line(vx, ry + 1, vx, bawah, warnagaris);
                }
            }
            baris++;
        }
    }
}

function apakah_dinding(x, y) {
    for (let i = 0; i < dinding.length; i++) {
        let poly = dinding[i];
        let x1 = poly[0].x;
        let y1 = poly[0].y;
        let width = poly[1].x - poly[0].x;
        let height = poly[3].y - poly[0].y;
        if (x >= x1 && x < x1 + width && y >= y1 && y < y1 + height) {
            return true;
        }
    }
    return false;
}

function apakah_track(x, y) {
    for (let i = 0; i < kotakgarasi.length; i++) {
        let g = kotakgarasi[i];
        let x1 = g.x1;
        let y1 = g.y1;
        let width = g.x2 - g.x1 + ukuran;
        let height = g.y2 - g.y1 + ukuran;
        if (x >= x1 && x < x1 + width && y >= y1 && y < y1 + height) {
            return true;
        }
    }
    return false;
}

function apakah_cat(x, y) {
    for (let i = 0; i < jejak.length; i++) {
        let j = jejak[i];
        if (x >= j.x && x < j.x + j.w && y >= j.y && y < j.y + j.h) {
            return true;
        }
    }
    return false;
}

function cek_win() {
    let ada_yang_belum_dicat = false;
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 15; j++) {
            let x_tengah_kotak = 220 + (j * 54) + 27;
            let y_tengah_kotak = 74 + (i * 54) + 27;

            if (apakah_dinding(x_tengah_kotak, y_tengah_kotak) == false &&
                apakah_track(x_tengah_kotak, y_tengah_kotak) == false &&
                apakah_cat(x_tengah_kotak, y_tengah_kotak) == false) {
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
        }, 150);
    }
}

function gambartrack() {
    let warnajalur = { r: 232, g: 236, b: 240 };
    let warnaluar = { r: 55, g: 62, b: 70 };

    for (let i = 0; i < kotakgarasi.length; i++) {
        let g = kotakgarasi[i];
        let x = Math.round(g.x1);
        let y = Math.round(g.y1);
        let w = Math.round(g.x2 - g.x1 + ukuran);
        let h = Math.round(g.y2 - g.y1 + ukuran);

        for (let py = y; py < y + h; py++) {
            for (let px = x; px < x + w; px++) {
                let idx = 4 * (px + py * canvas_handler.width);
                image_data.data[idx] = 0;
                image_data.data[idx + 1] = 0;
                image_data.data[idx + 2] = 0;
                image_data.data[idx + 3] = 0;
            }
        }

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

    for (let i = 0; i < kotakgarasi.length; i++) {
        let g = kotakgarasi[i];
        let x = Math.round(g.x);
        let y = Math.round(g.y);

        for (let py = y; py < y + ukuran; py++) {
            for (let px = x; px < x + ukuran; px++) {
                let idx = 4 * (px + py * canvas_handler.width);
                image_data.data[idx] = 0;
                image_data.data[idx + 1] = 0;
                image_data.data[idx + 2] = 0;
                image_data.data[idx + 3] = 0;
            }
        }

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
    let semua = [];
    for (let i = 0; i < jejak.length; i++) {
        semua.push(jejak[i]);
    }
    if (jejaksekarang) {
        semua.push(jejaksekarang);
    }

    for (let i = 0; i < semua.length; i++) {
        let j = semua[i];
        let ex = Math.min(canvas_handler.width, j.x + j.w);
        let ey = Math.min(canvas_handler.height, j.y + j.h);
        for (let py = Math.max(0, j.y); py < ey; py++) {
            for (let px = Math.max(0, j.x); px < ex; px++) {
                let idx = 4 * (px + py * canvas_handler.width);
                image_data.data[idx] = warnajejak.r;
                image_data.data[idx + 1] = warnajejak.g;
                image_data.data[idx + 2] = warnajejak.b;
                image_data.data[idx + 3] = 255;
            }
        }
    }
}

function gambar() {
    image_data.data.fill(0);
    gambarjejak();
    gambartrack();
    gambardindingbatubata();
    gambargarasi();

    for (let py = posisi.y; py < posisi.y + ukuran_sponge; py++) {
        for (let px = posisi.x; px < posisi.x + ukuran_sponge; px++) {
            let idx = 4 * (px + py * canvas_handler.width);
            image_data.data[idx] = 0;
            image_data.data[idx + 1] = 0;
            image_data.data[idx + 2] = 0;
            image_data.data[idx + 3] = 0;
        }
    }
    lib.sponge2(posisi.x, posisi.y, ukuran_sponge, inner);
    context.putImageData(image_data, 0, 0);
}

function ceknabrak() {
    let margin = 6;
    for (let i = 0; i < kotakgarasi.length; i++) {
        let g = kotakgarasi[i];
        let kena = posisi.x + margin < g.x + ukuran - margin &&
                   posisi.x + ukuran - margin > g.x + margin &&
                   posisi.y + margin < g.y + ukuran - margin &&
                   posisi.y + ukuran - margin > g.y + margin;
        if (kena) {
            return g;
        }
    }
    return null;
}

function jatuhgarasi() {
    function animasijatuh() {
        ukuran_sponge -= 4;
        let translasi = mx.create_translasi(2, 2);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };

        if (ukuran_sponge <= 20) {
            mulaigame();
            gambar();
        } else {
            gambar();
            requestAnimationFrame(animasijatuh);
        }
    }
    requestAnimationFrame(animasijatuh);
}

function doronggarasi(g) {
    sliding = true;
    let tujuanx = g.arahx >= 0 ? g.x2 : g.x1;
    let tujuany = g.arahy >= 0 ? g.y2 : g.y1;
    if (g.arahx == 0) {
        tujuanx = g.x1;
    }
    if (g.arahy == 0) {
        tujuany = g.y1;
    }
    let kecepatan = 10;

    function gerakdorong() {
        let dx = tujuanx - posisi.x;
        let dy = tujuany - posisi.y;
        let ax = dx == 0 ? 0 : (dx > 0 ? 1 : -1);
        let ay = dy == 0 ? 0 : (dy > 0 ? 1 : -1);
        let langkahx = ax * Math.min(kecepatan, Math.abs(dx));
        let langkahy = ay * Math.min(kecepatan, Math.abs(dy));

        let translasi = mx.create_translasi(langkahx, langkahy);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };
        g.x = posisi.x;
        g.y = posisi.y;
        gambar();

        if (posisi.x == tujuanx && posisi.y == tujuany) {
            jatuhgarasi();
        } else {
            requestAnimationFrame(gerakdorong);
        }
    }
    requestAnimationFrame(gerakdorong);
}

function animasigarasi() {
    for (let i = 0; i < kotakgarasi.length; i++) {
        let g = kotakgarasi[i];
        let langkahx = g.arahx * g.speed;
        let langkahy = g.arahy * g.speed;
        let translasi = mx.create_translasi(langkahx, langkahy);
        let posisibaru = mx.transform_point({ x: g.x, y: g.y }, translasi);
        g.x = posisibaru.x;
        g.y = posisibaru.y;

        if (g.arahy != 0) {
            if (g.y >= g.y2) {
                g.y = g.y2;
                g.arahy = -1;
            } else if (g.y <= g.y1) {
                g.y = g.y1;
                g.arahy = 1;
            }
        }
        if (g.arahx != 0) {
            if (g.x >= g.x2) {
                g.x = g.x2;
                g.arahx = -1;
            } else if (g.x <= g.x1) {
                g.x = g.x1;
                g.arahx = 1;
            }
        }
    }

    if (sliding == false && selesai == false) {
        let kena = ceknabrak();
        if (kena) {
            doronggarasi(kena);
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
                    targetx = Math.min(targetx, dx - ukuran);
                }
            } else if (arahx < 0) {
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx + dw <= posisi.x + ukuran) {
                    targetx = Math.max(targetx, dx + dw);
                }
            } else if (arahy > 0) {
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy >= posisi.y) {
                    targety = Math.min(targety, dy - ukuran);
                }
            } else if (arahy < 0) {
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy + dh <= posisi.y + ukuran) {
                    targety = Math.max(targety, dy + dh);
                }
            }
        }

        if (targetx != posisi.x || targety != posisi.y) {
            sliding = true;
            let kecepatan = 18;
            let awalslide = { x: posisi.x, y: posisi.y };

            function gerak() {
                if (sliding == true) {
                    let langkahx = arahx * Math.min(kecepatan, Math.abs(targetx - posisi.x));
                    let langkahy = arahy * Math.min(kecepatan, Math.abs(targety - posisi.y));
                    let translasi = mx.create_translasi(langkahx, langkahy);
                    let posisibaru = mx.transform_point(posisi, translasi);
                    let barux = Math.round(posisibaru.x);
                    let baruy = Math.round(posisibaru.y);

                    let minx = Math.min(awalslide.x, barux);
                    let miny = Math.min(awalslide.y, baruy);
                    let lebarjejak = Math.abs(barux - awalslide.x) + ukuran;
                    let tinggijejak = Math.abs(baruy - awalslide.y) + ukuran;
                    jejaksekarang = { x: minx, y: miny, w: lebarjejak, h: tinggijejak };
                    posisi = { x: barux, y: baruy };

                    let kena = ceknabrak();
                    gambar();

                    if (kena) {
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        doronggarasi(kena);
                        return;
                    }

                    if (posisi.x == targetx && posisi.y == targety) {
                        sliding = false;
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        cek_win();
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
