import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();

let inner = { r: 255, g: 233, b: 77 };
let ukuran = 54;
let ukuran_sponge = 54;
let offset_x = 166;
let offset_y = 20;
let jml_kolom = 17;
let jml_baris = 10;

let level_sekarang = 0;
let posisi = { x: 0, y: 0 };
let sliding = false;
let jejak = [];
let jejaksekarang = null;
let kipas_list = [];
let objek_ventilasi = { x: 0, y: 0, terbuka: false };
let map_level = [];

let daftar_level = [
    {
        start: { r: 7, c: 7 },
        vent: { r: 4, c: 8 },
        kipas: [
            { r: 4, c: 7, arahx: -1, arahy: 0, lubangr: 4, lubangc: 0, tombolr: 5, tombolc: 3 },
            { r: 4, c: 9, arahx: 1, arahy: 0, lubangr: 4, lubangc: 16, tombolr: 8, tombolc: 15 }
        ],
        grid: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,1,0,0,0,1,1,0,0,0,1],
            [1,0,1,1,1,1,0,1,0,1,0,1,1,0,1,0,1],
            [1,0,1,1,1,1,0,1,0,1,0,1,1,0,1,0,1],
            [4,0,0,0,0,0,0,2,3,2,0,0,0,0,0,0,4],
            [1,0,1,0,0,0,0,0,1,1,1,1,1,1,1,0,1],
            [1,0,1,0,1,1,1,0,1,1,1,1,1,1,1,0,1],
            [1,0,1,0,0,0,0,0,1,1,1,1,1,1,1,0,1],
            [1,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ]
    },
    {
        start: { r: 7, c: 9 },
        vent: { r: 4, c: 8 },
        kipas: [
            { r: 4, c: 9, arahx: 1, arahy: 0, lubangr: 4, lubangc: 16, tombolr: 5, tombolc: 13 },
            { r: 4, c: 7, arahx: -1, arahy: 0, lubangr: 4, lubangc: 0, tombolr: 6, tombolc: 3 },
            { r: 5, c: 7, arahx: 0, arahy: 1, lubangr: 9, lubangc: 7, tombolr: 1, tombolc: 10 }
        ],
        grid: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,1,1,0,0,0,1,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,0,1,0,1,0,1,1,1,1,0,1],
            [1,0,1,0,1,1,0,1,0,1,0,1,1,1,1,0,1],
            [4,0,0,0,0,0,0,2,3,2,0,0,0,0,0,0,4],
            [1,0,1,1,1,1,1,2,1,0,0,0,0,0,1,0,1],
            [1,0,1,0,0,0,0,0,1,0,1,1,1,0,1,0,1],
            [1,0,1,0,1,1,1,0,1,0,0,0,0,0,1,0,1],
            [1,0,0,0,1,1,1,0,0,0,0,1,1,0,0,0,1],
            [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1,1,1]
        ]
    },
    {
        start: { r: 7, c: 7 },
        vent: { r: 4, c: 8 },
        kipas: [
            { r: 4, c: 7, arahx: -1, arahy: 0, lubangr: 4, lubangc: 0, tombolr: 5, tombolc: 3 },
            { r: 4, c: 9, arahx: 1, arahy: 0, lubangr: 4, lubangc: 16, tombolr: 6, tombolc: 12 },
            { r: 5, c: 9, arahx: 0, arahy: 1, lubangr: 9, lubangc: 9, tombolr: 4, tombolc: 1 },
            { r: 3, c: 9, arahx: 0, arahy: -1, lubangr: 0, lubangc: 9, tombolr: 2, tombolc: 12 }
        ],
        grid: [
            [1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1],
            [1,0,1,1,1,1,0,1,0,1,0,1,0,0,1,0,1],
            [1,0,1,1,1,1,0,1,0,2,0,1,1,0,1,0,1],
            [4,0,0,0,0,0,0,2,3,2,0,0,0,0,0,0,4],
            [1,0,1,0,0,0,0,0,1,2,1,1,1,1,1,0,1],
            [1,0,1,0,1,1,1,0,1,0,0,0,0,1,1,0,1],
            [1,0,1,0,0,0,0,0,1,0,1,1,0,1,1,0,1],
            [1,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1],
            [1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
        ]
    }
];

function koorkotak(r, c) {
    return {
        x: offset_x + c * ukuran,
        y: offset_y + r * ukuran
    };
}

function mulaigame() {
    let data = daftar_level[level_sekarang];
    map_level = data.grid.map(row => row.slice());
    ukuran_sponge = ukuran;
    let awal = koorkotak(data.start.r, data.start.c);
    posisi = { x: awal.x, y: awal.y };
    sliding = false;
    jejak = [{ x: awal.x, y: awal.y, w: ukuran, h: ukuran }];
    jejaksekarang = null;

    let pos_vent = koorkotak(data.vent.r, data.vent.c);
    objek_ventilasi = {
        x: pos_vent.x,
        y: pos_vent.y,
        r: data.vent.r,
        c: data.vent.c,
        terbuka: false
    };

    kipas_list = data.kipas.map(k => {
        let pk = koorkotak(k.r, k.c);
        let pl = koorkotak(k.lubangr, k.lubangc);
        let pt = koorkotak(k.tombolr, k.tombolc);
        return {
            x: pk.x,
            y: pk.y,
            arahx: k.arahx,
            arahy: k.arahy,
            lubangx: pl.x,
            lubangy: pl.y,
            tombolx: pt.x,
            tomboly: pt.y,
            aktif: true,
            sudut: 0
        };
    });
}
mulaigame();

function bersihkan_kotak(x, y, w, h) {
    for (let py = Math.max(0, y); py < Math.min(canvas_handler.height, y + h); py++) {
        for (let px = Math.max(0, x); px < Math.min(canvas_handler.width, x + w); px++) {
            let idx = 4 * (px + py * canvas_handler.width);
            image_data.data[idx] = 0;
            image_data.data[idx + 1] = 0;
            image_data.data[idx + 2] = 0;
            image_data.data[idx + 3] = 0;
        }
    }
}

function isi_kotak(x, y, w, h, warna) {
    let ex = Math.min(canvas_handler.width, x + w);
    let ey = Math.min(canvas_handler.height, y + h);
    for (let py = Math.max(0, y); py < ey; py++) {
        for (let px = Math.max(0, x); px < ex; px++) {
            let idx = 4 * (px + py * canvas_handler.width);
            image_data.data[idx] = warna.r;
            image_data.data[idx + 1] = warna.g;
            image_data.data[idx + 2] = warna.b;
            image_data.data[idx + 3] = 255;
        }
    }
}

function gambar_satu_dinding(x, y, w, h) {
    let warnadinding = { r: 95, g: 105, b: 115 };
    let warnagaris = { r: 50, g: 55, b: 62 };
    isi_kotak(x, y, w, h, warnadinding);

    let poly = [
        { x: x, y: y },
        { x: x + w - 1, y: y },
        { x: x + w - 1, y: y + h - 1 },
        { x: x, y: y + h - 1 }
    ];
    lib.polygon(poly, warnagaris.r, warnagaris.g, warnagaris.b);

    let tinggibata = 18;
    let lebarbata = 27;
    for (let ry = y + tinggibata; ry < y + h - 2; ry += tinggibata) {
        lib.dda_line(x + 1, ry, x + w - 2, ry, warnagaris);
    }

    let baris = 0;
    for (let ry = y; ry < y + h; ry += tinggibata) {
        let bawah = Math.min(ry + tinggibata, y + h - 1);
        let geser = (baris % 2 == 1) ? Math.round(lebarbata / 2) : 0;
        for (let vx = x + geser; vx < x + w - 2; vx += lebarbata) {
            if (vx > x + 2) {
                lib.dda_line(vx, ry + 1, vx, bawah, warnagaris);
            }
        }
        baris++;
    }
}

function gambardinding() {
    let kanan_x = offset_x + jml_kolom * ukuran;
    let bawah_y = offset_y + jml_baris * ukuran;

    gambar_satu_dinding(0, 0, offset_x, canvas_handler.height);
    gambar_satu_dinding(kanan_x, 0, canvas_handler.width - kanan_x, canvas_handler.height);
    gambar_satu_dinding(offset_x, 0, jml_kolom * ukuran, offset_y);
    gambar_satu_dinding(offset_x, bawah_y, jml_kolom * ukuran, canvas_handler.height - bawah_y);

    for (let r = 0; r < jml_baris; r++) {
        for (let c = 0; c < jml_kolom; c++) {
            if (map_level[r][c] === 1) {
                let pos = koorkotak(r, c);
                gambar_satu_dinding(pos.x, pos.y, ukuran, ukuran);
            }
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
        isi_kotak(j.x, j.y, j.w, j.h, warnajejak);
    }
}

function gambarangin() {
    let warnaangin = { r: 80, g: 190, b: 240 };
    for (let i = 0; i < kipas_list.length; i++) {
        let v = kipas_list[i];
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
    let warnaborder = { r: 35, g: 40, b: 45 };
    let warnatepi = { r: 75, g: 80, b: 88 };
    let warnadalam = { r: 18, g: 20, b: 24 };

    for (let i = 0; i < kipas_list.length; i++) {
        let v = kipas_list[i];
        let x = v.lubangx;
        let y = v.lubangy;
        let cx = x + Math.floor(ukuran / 2);
        let cy = y + Math.floor(ukuran / 2);

        bersihkan_kotak(x, y, ukuran, ukuran);

        let kotak = [
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ];
        lib.polygon(kotak, warnaborder.r, warnaborder.g, warnaborder.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnatepi);

        lib.lingkaran_polar(cx, cy, 20, warnaborder);
        lib.floodFillStack(cx, cy, warnatepi, warnadalam);
    }
}

function gambartombol() {
    let warnaborder = { r: 50, g: 55, b: 60 };
    let warnaalas = { r: 195, g: 200, b: 205 };
    let warnaaktif = { r: 220, g: 55, b: 55 };
    let warnanonaktif = { r: 55, g: 190, b: 80 };

    for (let i = 0; i < kipas_list.length; i++) {
        let v = kipas_list[i];
        let x = v.tombolx;
        let y = v.tomboly;
        let cx = x + Math.floor(ukuran / 2);
        let cy = y + Math.floor(ukuran / 2);

        bersihkan_kotak(x, y, ukuran, ukuran);

        let kotak = [
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ];
        lib.polygon(kotak, warnaborder.r, warnaborder.g, warnaborder.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnaalas);

        let warnatombol = v.aktif ? warnaaktif : warnanonaktif;
        lib.lingkaran_polar(cx, cy, 15, warnaborder);
        lib.floodFillStack(cx, cy, warnaalas, warnatombol);
    }
}

function gambarobjekventilasi() {
    let x = objek_ventilasi.x;
    let y = objek_ventilasi.y;
    let cx = x + Math.floor(ukuran / 2);
    let cy = y + Math.floor(ukuran / 2);
    let outline = { r: 45, g: 52, b: 60 };
    let frame = objek_ventilasi.terbuka ? { r: 70, g: 195, b: 105 } : { r: 150, g: 158, b: 168 };
    let dalam = objek_ventilasi.terbuka ? { r: 15, g: 22, b: 28 } : { r: 55, g: 62, b: 70 };

    bersihkan_kotak(x, y, ukuran, ukuran);

    lib.polygon([
        { x: x, y: y },
        { x: x + ukuran - 1, y: y },
        { x: x + ukuran - 1, y: y + ukuran - 1 },
        { x: x, y: y + ukuran - 1 }
    ], outline.r, outline.g, outline.b);
    lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, frame);

    let inset = 6;
    lib.polygon([
        { x: x + inset, y: y + inset },
        { x: x + ukuran - 1 - inset, y: y + inset },
        { x: x + ukuran - 1 - inset, y: y + ukuran - 1 - inset },
        { x: x + inset, y: y + ukuran - 1 - inset }
    ], outline.r, outline.g, outline.b);
    lib.floodFillStack(cx, cy, frame, dalam);

    if (!objek_ventilasi.terbuka) {
        let warnajeruji = { r: 185, g: 192, b: 200 };
        for (let gy = y + inset + 7; gy <= y + ukuran - inset - 7; gy += 7) {
            lib.dda_line(x + inset + 3, gy, x + ukuran - inset - 4, gy, warnajeruji);
            lib.dda_line(x + inset + 3, gy + 1, x + ukuran - inset - 4, gy + 1, outline);
        }
    } else {
        let inset2 = 14;
        lib.polygon([
            { x: x + inset2, y: y + inset2 },
            { x: x + ukuran - 1 - inset2, y: y + inset2 },
            { x: x + ukuran - 1 - inset2, y: y + ukuran - 1 - inset2 },
            { x: x + inset2, y: y + ukuran - 1 - inset2 }
        ], 40, 120, 70);
    }
}

function gambarkipas() {
    let outline = { r: 85, g: 92, b: 100 };
    let frameColor = { r: 178, g: 184, b: 190 };
    let panelColor = { r: 62, g: 68, b: 76 };

    for (let i = 0; i < kipas_list.length; i++) {
        let v = kipas_list[i];
        let x = v.x;
        let y = v.y;
        let cx = x + Math.floor(ukuran / 2);
        let cy = y + Math.floor(ukuran / 2);
        let bladeColor = v.aktif ? { r: 205, g: 210, b: 215 } : { r: 110, g: 115, b: 120 };

        bersihkan_kotak(x, y, ukuran, ukuran);

        lib.polygon([
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ], outline.r, outline.g, outline.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, frameColor);

        let inset = 5;
        lib.polygon([
            { x: x + inset, y: y + inset },
            { x: x + ukuran - 1 - inset, y: y + inset },
            { x: x + ukuran - 1 - inset, y: y + ukuran - 1 - inset },
            { x: x + inset, y: y + ukuran - 1 - inset }
        ], outline.r, outline.g, outline.b);
        lib.floodFillStack(cx, cy, frameColor, panelColor);

        lib.lingkaran_polar(cx, cy, 19, frameColor);

        let bilah = [
            { x: cx + 4, y: cy - 2 },
            { x: cx + 16, y: cy - 5 },
            { x: cx + 16, y: cy + 5 },
            { x: cx + 4, y: cy + 2 }
        ];
        for (let k = 0; k < 4; k++) {
            let sudut = v.sudut + k * Math.PI / 2;
            let mat_rotasi = mx.create_fixedp_rotation(cx, cy, sudut);
            let pts = mx.transform_points(bilah, mat_rotasi)
                .map(p => ({ x: Math.round(p.x), y: Math.round(p.y) }));
            lib.polygon(pts, outline.r, outline.g, outline.b);

            let seed = mx.transform_point({ x: cx + 10, y: cy }, mat_rotasi);
            lib.floodFillStack(Math.round(seed.x), Math.round(seed.y), panelColor, bladeColor);
        }
    }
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

function cek_semua_terwarnai() {
    for (let r = 0; r < jml_baris; r++) {
        for (let c = 0; c < jml_kolom; c++) {
            if (map_level[r][c] === 0) {
                let pos = koorkotak(r, c);
                let tx = pos.x + Math.floor(ukuran / 2);
                let ty = pos.y + Math.floor(ukuran / 2);
                if (!apakah_cat(tx, ty)) {
                    return false;
                }
            }
        }
    }
    return true;
}

function gambar() {
    image_data.data.fill(0);
    gambarjejak();
    gambardinding();
    gambarangin();
    gambarlubang();
    gambartombol();
    gambarobjekventilasi();
    gambarkipas();

    bersihkan_kotak(posisi.x, posisi.y, ukuran_sponge, ukuran_sponge);
    lib.sponge2(posisi.x, posisi.y, ukuran_sponge, inner);
    context.putImageData(image_data, 0, 0);

    context.fillStyle = "white";
    context.font = "bold 20px Arial";
    context.textAlign = "left";
    context.fillText("Level: " + (level_sekarang + 1) + " / " + daftar_level.length, 25, 45);
    context.font = "bold 16px Arial";
    context.fillStyle = objek_ventilasi.terbuka ? "#69f0ae" : "#ff8a80";
    context.fillText(
        objek_ventilasi.terbuka ? "Ventilasi: TERBUKA" : "Ventilasi: TERKUNCI",
        25,
        75
    );
}

function animasikipas() {
    let ada_aktif = false;
    for (let i = 0; i < kipas_list.length; i++) {
        if (kipas_list[i].aktif) {
            kipas_list[i].sudut += 0.02;
            ada_aktif = true;
        }
    }
    if (!sliding && ada_aktif) {
        gambar();
    }
    requestAnimationFrame(animasikipas);
}

function cektombol() {
    for (let i = 0; i < kipas_list.length; i++) {
        let v = kipas_list[i];
        let kena = posisi.x < v.tombolx + ukuran && posisi.x + ukuran > v.tombolx &&
                   posisi.y < v.tomboly + ukuran && posisi.y + ukuran > v.tomboly;
        if (kena) {
            v.aktif = false;
        }
    }
}

function cekkipas() {
    for (let i = 0; i < kipas_list.length; i++) {
        let v = kipas_list[i];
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
    function animasi_jatuh() {
        ukuran_sponge -= 4;
        let translasi = mx.create_translasi(2, 2);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };

        if (ukuran_sponge <= 20) {
            mulaigame();
            gambar();
        } else {
            gambar();
            requestAnimationFrame(animasi_jatuh);
        }
    }
    requestAnimationFrame(animasi_jatuh);
}

function masukventilasi() {
    sliding = true;
    function animasi_masuk() {
        ukuran_sponge -= 4;
        let translasi = mx.create_translasi(2, 2);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };

        if (ukuran_sponge <= 20) {
            if (level_sekarang < daftar_level.length - 1) {
                level_sekarang++;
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
                }, 100);
            }
        } else {
            gambar();
            requestAnimationFrame(animasi_masuk);
        }
    }
    requestAnimationFrame(animasi_masuk);
}

function dorongangin(v) {
    sliding = true;
    let kecepatan_angin = 12;

    function gerak_angin() {
        let dx = v.lubangx - posisi.x;
        let dy = v.lubangy - posisi.y;
        let arahx = dx == 0 ? 0 : (dx > 0 ? 1 : -1);
        let arahy = dy == 0 ? 0 : (dy > 0 ? 1 : -1);
        let langkahx = arahx * Math.min(kecepatan_angin, Math.abs(dx));
        let langkahy = arahy * Math.min(kecepatan_angin, Math.abs(dy));

        let translasi = mx.create_translasi(langkahx, langkahy);
        let posisibaru = mx.transform_point(posisi, translasi);
        posisi = { x: Math.round(posisibaru.x), y: Math.round(posisibaru.y) };
        gambar();

        if (posisi.x == v.lubangx && posisi.y == v.lubangy) {
            jatuhkelubang();
        } else {
            requestAnimationFrame(gerak_angin);
        }
    }
    requestAnimationFrame(gerak_angin);
}

function slide(arahx, arahy) {
    if (sliding == false) {
        let targetx = posisi.x;
        let targety = posisi.y;
        if (arahx > 0) {
            targetx = offset_x + (jml_kolom - 1) * ukuran;
        }
        if (arahx < 0) {
            targetx = offset_x;
        }
        if (arahy > 0) {
            targety = offset_y + (jml_baris - 1) * ukuran;
        }
        if (arahy < 0) {
            targety = offset_y;
        }

        for (let r = 0; r < jml_baris; r++) {
            for (let c = 0; c < jml_kolom; c++) {
                let kode = map_level[r][c];
                let penghalang = (kode === 1 || kode === 2 || kode === 4 || (kode === 3 && !objek_ventilasi.terbuka));
                if (!penghalang) continue;

                let pos = koorkotak(r, c);
                let dx = pos.x;
                let dy = pos.y;
                let dw = ukuran;
                let dh = ukuran;

                if (arahx > 0) {
                    if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx >= posisi.x + ukuran) {
                        targetx = Math.min(targetx, dx - ukuran);
                    }
                } else if (arahx < 0) {
                    if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx + dw <= posisi.x) {
                        targetx = Math.max(targetx, dx + dw);
                    }
                } else if (arahy > 0) {
                    if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy >= posisi.y + ukuran) {
                        targety = Math.min(targety, dy - ukuran);
                    }
                } else if (arahy < 0) {
                    if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy + dh <= posisi.y) {
                        targety = Math.max(targety, dy + dh);
                    }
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
                    if (cek_semua_terwarnai()) {
                        objek_ventilasi.terbuka = true;
                    }

                    let kenakipas = cekkipas();
                    gambar();

                    if (kenakipas) {
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        dorongangin(kenakipas);
                        return;
                    }

                    if (objek_ventilasi.terbuka && posisi.x == objek_ventilasi.x && posisi.y == objek_ventilasi.y) {
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        masukventilasi();
                        return;
                    }

                    if (posisi.x == targetx && posisi.y == targety) {
                        sliding = false;
                        jejak.push(jejaksekarang);
                        jejaksekarang = null;
                        if (cek_semua_terwarnai()) {
                            objek_ventilasi.terbuka = true;
                            gambar();
                        }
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
