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
let posisi = { x: 544, y: 398 };
let sliding = false;
let jejak = [{ x: 544, y: 398, w: ukuran, h: ukuran }];
let jejaksekarang = null;
let level = 0;
let ventilasi = { x: 598, y: 236, w: ukuran, h: ukuran, terbuka: false };
let datakipas = [];
let dinding = [];

let daftarlevel = [
    {
        awal: { x: 544, y: 398 },
        ventilasi: { x: 598, y: 236, w: ukuran, h: ukuran },
        kipas: [
            { x: 544, y: 236, arahx: -1, arahy: 0, lubangx: 166, lubangy: 236, tombolx: 328, tomboly: 290 },
            { x: 652, y: 236, arahx: 1, arahy: 0, lubangx: 1030, lubangy: 236, tombolx: 976, tomboly: 452 }
        ],
        dinding: [
            [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
            [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
            [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
            [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
            [{ x: 544, y: 74 }, { x: 598, y: 74 }, { x: 598, y: 236 }, { x: 544, y: 236 }],
            [{ x: 760, y: 74 }, { x: 868, y: 74 }, { x: 868, y: 236 }, { x: 760, y: 236 }],
            [{ x: 274, y: 128 }, { x: 490, y: 128 }, { x: 490, y: 236 }, { x: 274, y: 236 }],
            [{ x: 652, y: 128 }, { x: 706, y: 128 }, { x: 706, y: 236 }, { x: 652, y: 236 }],
            [{ x: 922, y: 128 }, { x: 976, y: 128 }, { x: 976, y: 236 }, { x: 922, y: 236 }],
            [{ x: 274, y: 290 }, { x: 328, y: 290 }, { x: 328, y: 452 }, { x: 274, y: 452 }],
            [{ x: 598, y: 290 }, { x: 976, y: 290 }, { x: 976, y: 452 }, { x: 598, y: 452 }],
            [{ x: 382, y: 344 }, { x: 544, y: 344 }, { x: 544, y: 398 }, { x: 382, y: 398 }],
            [{ x: 382, y: 452 }, { x: 490, y: 452 }, { x: 490, y: 506 }, { x: 382, y: 506 }]
        ]
    },
    {
        awal: { x: 652, y: 398 },
        ventilasi: { x: 598, y: 236, w: ukuran, h: ukuran },
        kipas: [
            { x: 652, y: 236, arahx: 1, arahy: 0, lubangx: 1030, lubangy: 236, tombolx: 868, tomboly: 290 },
            { x: 544, y: 236, arahx: -1, arahy: 0, lubangx: 166, lubangy: 236, tombolx: 328, tomboly: 344 },
            { x: 544, y: 290, arahx: 0, arahy: 1, lubangx: 544, lubangy: 506, tombolx: 706, tomboly: 74 }
        ],
        dinding: [
            [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
            [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
            [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
            [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
            [{ x: 382, y: 74 }, { x: 490, y: 74 }, { x: 490, y: 236 }, { x: 382, y: 236 }],
            [{ x: 652, y: 74 }, { x: 706, y: 74 }, { x: 706, y: 236 }, { x: 652, y: 236 }],
            [{ x: 274, y: 128 }, { x: 328, y: 128 }, { x: 328, y: 236 }, { x: 274, y: 236 }],
            [{ x: 544, y: 128 }, { x: 598, y: 128 }, { x: 598, y: 236 }, { x: 544, y: 236 }],
            [{ x: 760, y: 128 }, { x: 976, y: 128 }, { x: 976, y: 236 }, { x: 760, y: 236 }],
            [{ x: 274, y: 290 }, { x: 544, y: 290 }, { x: 544, y: 344 }, { x: 274, y: 344 }],
            [{ x: 598, y: 290 }, { x: 652, y: 290 }, { x: 652, y: 452 }, { x: 598, y: 452 }],
            [{ x: 922, y: 290 }, { x: 976, y: 290 }, { x: 976, y: 452 }, { x: 922, y: 452 }],
            [{ x: 274, y: 344 }, { x: 328, y: 344 }, { x: 328, y: 452 }, { x: 274, y: 452 }],
            [{ x: 706, y: 344 }, { x: 868, y: 344 }, { x: 868, y: 398 }, { x: 706, y: 398 }],
            [{ x: 382, y: 398 }, { x: 544, y: 398 }, { x: 544, y: 506 }, { x: 382, y: 506 }],
            [{ x: 760, y: 452 }, { x: 868, y: 452 }, { x: 868, y: 506 }, { x: 760, y: 506 }]
        ]
    },
    {
        awal: { x: 544, y: 398 },
        ventilasi: { x: 598, y: 236, w: ukuran, h: ukuran },
        kipas: [
            { x: 544, y: 236, arahx: -1, arahy: 0, lubangx: 166, lubangy: 236, tombolx: 328, tomboly: 290 },
            { x: 652, y: 236, arahx: 1, arahy: 0, lubangx: 1030, lubangy: 236, tombolx: 814, tomboly: 344 },
            { x: 652, y: 290, arahx: 0, arahy: 1, lubangx: 652, lubangy: 506, tombolx: 220, tomboly: 236 },
            { x: 652, y: 182, arahx: 0, arahy: -1, lubangx: 652, lubangy: 20, tombolx: 814, tomboly: 128 }
        ],
        dinding: [
            [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
            [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
            [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
            [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
            [{ x: 544, y: 74 }, { x: 598, y: 74 }, { x: 598, y: 236 }, { x: 544, y: 236 }],
            [{ x: 760, y: 74 }, { x: 814, y: 74 }, { x: 814, y: 236 }, { x: 760, y: 236 }],
            [{ x: 274, y: 128 }, { x: 490, y: 128 }, { x: 490, y: 236 }, { x: 274, y: 236 }],
            [{ x: 652, y: 128 }, { x: 706, y: 128 }, { x: 706, y: 182 }, { x: 652, y: 182 }],
            [{ x: 922, y: 128 }, { x: 976, y: 128 }, { x: 976, y: 236 }, { x: 922, y: 236 }],
            [{ x: 814, y: 182 }, { x: 868, y: 182 }, { x: 868, y: 236 }, { x: 814, y: 236 }],
            [{ x: 274, y: 290 }, { x: 328, y: 290 }, { x: 328, y: 452 }, { x: 274, y: 452 }],
            [{ x: 598, y: 290 }, { x: 652, y: 290 }, { x: 652, y: 452 }, { x: 598, y: 452 }],
            [{ x: 706, y: 290 }, { x: 976, y: 290 }, { x: 976, y: 344 }, { x: 706, y: 344 }],
            [{ x: 382, y: 344 }, { x: 544, y: 344 }, { x: 544, y: 398 }, { x: 382, y: 398 }],
            [{ x: 868, y: 344 }, { x: 976, y: 344 }, { x: 976, y: 452 }, { x: 868, y: 452 }],
            [{ x: 706, y: 398 }, { x: 814, y: 398 }, { x: 814, y: 506 }, { x: 706, y: 506 }],
            [{ x: 382, y: 452 }, { x: 490, y: 452 }, { x: 490, y: 506 }, { x: 382, y: 506 }]
        ]
    }
];

function mulaigame() {
    let data = daftarlevel[level];
    ukuran_sponge = ukuran;
    posisi = { x: data.awal.x, y: data.awal.y };
    sliding = false;
    jejak = [{ x: data.awal.x, y: data.awal.y, w: ukuran, h: ukuran }];
    jejaksekarang = null;
    ventilasi = {
        x: data.ventilasi.x,
        y: data.ventilasi.y,
        w: data.ventilasi.w,
        h: data.ventilasi.h,
        terbuka: false
    };
    dinding = data.dinding;

    datakipas = [];
    for (let i = 0; i < data.kipas.length; i++) {
        let k = data.kipas[i];
        datakipas.push({
            x: k.x,
            y: k.y,
            arahx: k.arahx,
            arahy: k.arahy,
            lubangx: k.lubangx,
            lubangy: k.lubangy,
            tombolx: k.tombolx,
            tomboly: k.tomboly,
            aktif: true,
            sudut: 0
        });
    }
}
mulaigame();

function gambardindingbatubata() {
    let warnabata = { r: 95, g: 105, b: 115 };
    let warnagaris = { r: 50, g: 55, b: 62 };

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

function apakah_kipas(x, y) {
    if (x >= ventilasi.x && x < ventilasi.x + ventilasi.w &&
        y >= ventilasi.y && y < ventilasi.y + ventilasi.h) {
        return true;
    }
    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        if (x >= v.x && x < v.x + ukuran && y >= v.y && y < v.y + ukuran) {
            return true;
        }
    }
    return false;
}

function apakah_cat(x, y) {
    let semua = [];
    for (let i = 0; i < jejak.length; i++) {
        semua.push(jejak[i]);
    }
    if (jejaksekarang) {
        semua.push(jejaksekarang);
    }
    for (let i = 0; i < semua.length; i++) {
        let j = semua[i];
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
                apakah_kipas(x_tengah_kotak, y_tengah_kotak) == false &&
                apakah_cat(x_tengah_kotak, y_tengah_kotak) == false) {
                ada_yang_belum_dicat = true;
            }
        }
    }

    if (ada_yang_belum_dicat == false) {
        ventilasi.terbuka = true;
    }
}

function gambarangin() {
    let warnaangin = { r: 80, g: 190, b: 240 };
    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        if (!v.aktif) continue;

        if (v.arahx > 0) {
            let startx = v.x + ukuran + 6;
            let endx = v.lubangx - 6;
            for (let offset = 12; offset <= ukuran - 12; offset += 15) {
                for (let gx = startx; gx < endx; gx += 28) {
                    let gx2 = Math.min(gx + 16, endx);
                    lib.dda_line(gx, v.y + offset, gx2, v.y + offset, warnaangin);
                }
            }
        } else if (v.arahx < 0) {
            let startx = v.lubangx + ukuran + 6;
            let endx = v.x - 6;
            for (let offset = 12; offset <= ukuran - 12; offset += 15) {
                for (let gx = startx; gx < endx; gx += 28) {
                    let gx2 = Math.min(gx + 16, endx);
                    lib.dda_line(gx, v.y + offset, gx2, v.y + offset, warnaangin);
                }
            }
        } else if (v.arahy > 0) {
            let starty = v.y + ukuran + 6;
            let endy = v.lubangy - 6;
            for (let offset = 12; offset <= ukuran - 12; offset += 15) {
                for (let gy = starty; gy < endy; gy += 28) {
                    let gy2 = Math.min(gy + 16, endy);
                    lib.dda_line(v.x + offset, gy, v.x + offset, gy2, warnaangin);
                }
            }
        } else if (v.arahy < 0) {
            let starty = v.lubangy + ukuran + 6;
            let endy = v.y - 6;
            for (let offset = 12; offset <= ukuran - 12; offset += 15) {
                for (let gy = starty; gy < endy; gy += 28) {
                    let gy2 = Math.min(gy + 16, endy);
                    lib.dda_line(v.x + offset, gy, v.x + offset, gy2, warnaangin);
                }
            }
        }
    }
}

function gambarlubang() {
    let warnaluar = { r: 35, g: 40, b: 45 };
    let warnabg = { r: 75, g: 80, b: 88 };
    let warnadlm = { r: 18, g: 20, b: 24 };

    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let x = Math.round(v.lubangx);
        let y = Math.round(v.lubangy);
        let tengahx = x + Math.floor(ukuran / 2);
        let tengahy = y + Math.floor(ukuran / 2);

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
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);

        lib.lingkaran_polar(tengahx, tengahy, 20, warnaluar);
        lib.floodFillStack(tengahx, tengahy, warnabg, warnadlm);
    }
}

function gambartombol() {
    let warnaluar = { r: 50, g: 55, b: 60 };
    let warnabg = { r: 195, g: 200, b: 205 };
    let warnaaktif = { r: 220, g: 55, b: 55 };
    let warnanonaktif = { r: 55, g: 190, b: 80 };

    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let x = Math.round(v.tombolx);
        let y = Math.round(v.tomboly);
        let tengahx = x + Math.floor(ukuran / 2);
        let tengahy = y + Math.floor(ukuran / 2);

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
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);

        let warnatombol = v.aktif ? warnaaktif : warnanonaktif;
        lib.lingkaran_polar(tengahx, tengahy, 15, warnaluar);
        lib.floodFillStack(tengahx, tengahy, warnabg, warnatombol);
    }
}

function gambarventilasi() {
    let x = Math.round(ventilasi.x);
    let y = Math.round(ventilasi.y);
    let w = Math.round(ventilasi.w);
    let h = Math.round(ventilasi.h);
    let tengahx = x + Math.floor(w / 2);
    let tengahy = y + Math.floor(h / 2);
    let warnaluar = { r: 45, g: 52, b: 60 };
    let warnabg = ventilasi.terbuka ? { r: 70, g: 195, b: 105 } : { r: 150, g: 158, b: 168 };
    let warnadlm = ventilasi.terbuka ? { r: 15, g: 22, b: 28 } : { r: 55, g: 62, b: 70 };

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
    lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);
    let jarak = 6;

    let kotakdalam = [
        { x: x + jarak, y: y + jarak },
        { x: x + w - 1 - jarak, y: y + jarak },
        { x: x + w - 1 - jarak, y: y + h - 1 - jarak },
        { x: x + jarak, y: y + h - 1 - jarak }
    ];
    lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
    lib.floodFillStack(tengahx, tengahy, warnabg, warnadlm);

    if (!ventilasi.terbuka) {
        let warnajeruji = { r: 185, g: 192, b: 200 };
        for (let gy = y + jarak + 7; gy <= y + h - jarak - 7; gy += 7) {
            lib.dda_line(x + jarak + 3, gy, x + w - jarak - 4, gy, warnajeruji);
            lib.dda_line(x + jarak + 3, gy + 1, x + w - jarak - 4, gy + 1, warnaluar);
        }
    } else {
        let jarak2 = 14;
        let kotaklubang = [
            { x: x + jarak2, y: y + jarak2 },
            { x: x + w - 1 - jarak2, y: y + jarak2 },
            { x: x + w - 1 - jarak2, y: y + h - 1 - jarak2 },
            { x: x + jarak2, y: y + h - 1 - jarak2 }
        ];
        lib.polygon(kotaklubang, 40, 120, 70);
    }
}

function gambarkipas() {
    let warnaluar = { r: 85, g: 92, b: 100 };
    let warnabg = { r: 178, g: 184, b: 190 };
    let warnadlm = { r: 62, g: 68, b: 76 };

    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let x = Math.round(v.x);
        let y = Math.round(v.y);
        let tengahx = x + Math.floor(ukuran / 2);
        let tengahy = y + Math.floor(ukuran / 2);
        let warnabilah = v.aktif ? { r: 205, g: 210, b: 215 } : { r: 110, g: 115, b: 120 };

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
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);
        let jarak = 5;

        let kotakdalam = [
            { x: x + jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + ukuran - 1 - jarak },
            { x: x + jarak, y: y + ukuran - 1 - jarak }
        ];
        lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(tengahx, tengahy, warnabg, warnadlm);

        lib.lingkaran_polar(tengahx, tengahy, 19, warnabg);

        let bilah = [
            { x: tengahx + 4, y: tengahy - 2 },
            { x: tengahx + 16, y: tengahy - 5 },
            { x: tengahx + 16, y: tengahy + 5 },
            { x: tengahx + 4, y: tengahy + 2 }
        ];
        for (let k = 0; k < 4; k++) {
            let sudut = v.sudut + k * Math.PI / 2;
            let rotasi = mx.create_fixedp_rotation(tengahx, tengahy, sudut);
            let pts = mx.transform_points(bilah, rotasi);
            let polibilah = [];
            for (let m = 0; m < pts.length; m++) {
                polibilah.push({ x: Math.round(pts[m].x), y: Math.round(pts[m].y) });
            }
            lib.polygon(polibilah, warnaluar.r, warnaluar.g, warnaluar.b);

            let titikisi = mx.transform_point({ x: tengahx + 10, y: tengahy }, rotasi);
            lib.floodFillStack(Math.round(titikisi.x), Math.round(titikisi.y), warnadlm, warnabilah);
        }
    }
}

function gambarjejak() {
    let warnajejak = { r: 130, g: 165, b: 195 };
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
    gambardindingbatubata();
    gambarangin();
    gambarlubang();
    gambartombol();
    gambarventilasi();
    gambarkipas();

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

    context.fillStyle = "white";
    context.font = "bold 20px Arial";
    context.textAlign = "left";
    context.fillText("Level: " + (level + 1) + " / " + daftarlevel.length, 25, 45);
    context.font = "bold 16px Arial";
    context.fillStyle = ventilasi.terbuka ? "#69f0ae" : "#ff8a80";
    context.fillText(
        ventilasi.terbuka ? "Ventilasi: TERBUKA" : "Ventilasi: TERKUNCI",
        25,
        75
    );
}

function animasikipas() {
    let ada_aktif = false;
    for (let i = 0; i < datakipas.length; i++) {
        if (datakipas[i].aktif) {
            datakipas[i].sudut += 0.02;
            ada_aktif = true;
        }
    }
    if (sliding == false && ada_aktif) {
        gambar();
    }
    requestAnimationFrame(animasikipas);
}

function cektombol() {
    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let kena = posisi.x < v.tombolx + ukuran && posisi.x + ukuran > v.tombolx &&
                   posisi.y < v.tomboly + ukuran && posisi.y + ukuran > v.tomboly;
        if (kena) {
            v.aktif = false;
        }
    }
}

function cekkipas() {
    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        if (!v.aktif) continue;

        if (v.arahx > 0) {
            if (Math.abs(posisi.y - v.y) < 18 && posisi.x + ukuran > v.x + ukuran && posisi.x < v.lubangx + ukuran) {
                posisi.y = v.y;
                return v;
            }
        } else if (v.arahx < 0) {
            if (Math.abs(posisi.y - v.y) < 18 && posisi.x + ukuran > v.lubangx && posisi.x < v.x) {
                posisi.y = v.y;
                return v;
            }
        } else if (v.arahy > 0) {
            if (Math.abs(posisi.x - v.x) < 18 && posisi.y + ukuran > v.y + ukuran && posisi.y < v.lubangy + ukuran) {
                posisi.x = v.x;
                return v;
            }
        } else if (v.arahy < 0) {
            if (Math.abs(posisi.x - v.x) < 18 && posisi.y + ukuran > v.lubangy && posisi.y < v.y) {
                posisi.x = v.x;
                return v;
            }
        }
    }
    return null;
}

function jatuhkelubang() {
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

function masukventilasi() {
    sliding = true;
    function animasimasuk() {
        ukuran_sponge -= 4;
        let translasi = mx.create_translasi(2, 2);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };

        if (ukuran_sponge <= 20) {
            if (level < daftarlevel.length - 1) {
                level++;
                mulaigame();
                gambar();
            } else {
                sliding = false;
                localStorage.setItem("ventilasi_finish", "true");
                localStorage.setItem("warna_ventilasi", JSON.stringify({ r: 130, g: 165, b: 195 }));
                localStorage.setItem("baru_selesai", "ventilasi");
                setTimeout(() => {
                    alert("Yeay! Semua level ventilasi berhasil diselesaikan!");
                    window.location.href = "../Main/index.html";
                }, 150);
            }
        } else {
            gambar();
            requestAnimationFrame(animasimasuk);
        }
    }
    requestAnimationFrame(animasimasuk);
}

function dorongangin(v) {
    sliding = true;
    let kecepatan = 12;

    function gerakangin() {
        let dx = v.lubangx - posisi.x;
        let dy = v.lubangy - posisi.y;
        let arahx = dx == 0 ? 0 : (dx > 0 ? 1 : -1);
        let arahy = dy == 0 ? 0 : (dy > 0 ? 1 : -1);
        let langkahx = arahx * Math.min(kecepatan, Math.abs(dx));
        let langkahy = arahy * Math.min(kecepatan, Math.abs(dy));

        let translasi = mx.create_translasi(langkahx, langkahy);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };
        gambar();

        if (posisi.x == v.lubangx && posisi.y == v.lubangy) {
            jatuhkelubang();
        } else {
            requestAnimationFrame(gerakangin);
        }
    }
    requestAnimationFrame(gerakangin);
}

function slide(arahx, arahy) {
    if (sliding == false) {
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

        for (let i = 0; i < datakipas.length; i++) {
            let v = datakipas[i];
            let dx = v.x;
            let dy = v.y;
            let dw = ukuran;
            let dh = ukuran;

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

        if (ventilasi.terbuka == false) {
            let dx = ventilasi.x;
            let dy = ventilasi.y;
            let dw = ventilasi.w;
            let dh = ventilasi.h;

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

                    cektombol();
                    cek_win();

                    let kenakipas = cekkipas();
                    gambar();

                    if (kenakipas) {
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        dorongangin(kenakipas);
                        return;
                    }

                    if (ventilasi.terbuka && posisi.x == ventilasi.x && posisi.y == ventilasi.y) {
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        masukventilasi();
                        return;
                    }

                    if (posisi.x == targetx && posisi.y == targety) {
                        sliding = false;
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        cek_win();
                        gambar();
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
requestAnimationFrame(animasikipas);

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
