import graflib from "../lib/graflib.js";
import Matrix from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const image_data = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);
let lib = new graflib(canvas_handler, image_data);
let mx = new Matrix();

let inner = { r: 255, g: 233, b: 77 };
let out = { r: 1, g: 0, b: 0 };
let ukuran = 54;
let posisi = { x: 544, y: 398 };
let sliding = false;
let jejak = [{ x: 544, y: 398, w: ukuran, h: ukuran }];
let jejak_sekarang = null;
let level = 0;
let ventilasi = { x: 598, y: 236, w: ukuran, h: ukuran, terbuka: false };
let data_kipas = [];
let dinding = [];

let daftar_level = [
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

function mulaigame(){
    let data = daftar_level[level];
    posisi = { x: data.awal.x, y: data.awal.y };
    sliding = false;
    jejak = [{ x: data.awal.x, y: data.awal.y, w: ukuran, h: ukuran }];
    jejak_sekarang = null;
    ventilasi = {
        x: data.ventilasi.x,
        y: data.ventilasi.y,
        w: data.ventilasi.w,
        h: data.ventilasi.h,
        terbuka: false
    };
    dinding = data.dinding;

    data_kipas = [];
    for (let i = 0; i < data.kipas.length; i++){
        let kipas_skrg = data.kipas[i];
        data_kipas.push({
            x: kipas_skrg.x,
            y: kipas_skrg.y,
            arahx: kipas_skrg.arahx,
            arahy: kipas_skrg.arahy,
            lubangx: kipas_skrg.lubangx,
            lubangy: kipas_skrg.lubangy,
            tombolx: kipas_skrg.tombolx,
            tomboly: kipas_skrg.tomboly,
            aktif: true,
            sudut: 0
        });
    }
}
mulaigame();

function gambardinding(){
    let warnadinding = { r: 120, g: 120, b: 120 };
    let warnagaris = { r: 1, g: 0, b: 0 };

    for (let i = 0; i < dinding.length; i++){
        let poly = dinding[i];
        let x = poly[0].x;
        let y = poly[0].y;
        let w = poly[1].x - poly[0].x;
        let h = poly[3].y - poly[0].y;

        lib.warna_kotak(x, y, warnadinding, w, h);
        lib.polygon(poly, warnagaris.r, warnagaris.g, warnagaris.b);
    }
}

function apakah_dinding(x, y){
    for (let i = 0; i < dinding.length; i++){
        let poly = dinding[i]
        let x1 = poly[0].x
        let y1 = poly[0].y
        let width = poly[1].x - poly[0].x
        let height = poly[3].y - poly[0].y
        if (x >= x1 && x < x1 + width && y >= y1 && y < y1 + height){
            return true;
        }
    }
    return false;
}

function apakah_kipas(x, y){
    if (x >= ventilasi.x && x < ventilasi.x + ventilasi.w && y >= ventilasi.y && y < ventilasi.y + ventilasi.h){
        return true;
    }
    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i]
        if (x >= kipas_skrg.x && x < kipas_skrg.x + ukuran && y >= kipas_skrg.y && y < kipas_skrg.y + ukuran){
            return true;
        }
    }
    return false;
}

function apakah_cat(x, y){
    for (let i = 0; i < jejak.length; i++){
        let jejak_skrg = jejak[i];
        if (x >= jejak_skrg.x && x < jejak_skrg.x + jejak_skrg.w && y >= jejak_skrg.y && y < jejak_skrg.y + jejak_skrg.h){
            return true;
        }
    }
    if (jejak_sekarang){
        if (x >= jejak_sekarang.x && x < jejak_sekarang.x + jejak_sekarang.w && y >= jejak_sekarang.y && y < jejak_sekarang.y + jejak_sekarang.h){
            return true;
        }
    }
    return false;
}

function cek_win(){
    let ada_yang_belum_dicat = false;
    for (let i = 0; i < 8; i++){
        for (let j = 0; j < 15; j++){
            let x_tengah_kotak = 220 + (j * 54) + 27
            let y_tengah_kotak = 74 + (i * 54) + 27

            if (apakah_dinding(x_tengah_kotak, y_tengah_kotak) == false && apakah_kipas(x_tengah_kotak, y_tengah_kotak) == false && apakah_cat(x_tengah_kotak, y_tengah_kotak) == false){
                ada_yang_belum_dicat = true;
            }
        }
    }

    if (ada_yang_belum_dicat == false){
        ventilasi.terbuka = true;
    }
}

function gambarangin(){
    let warnaangin = { r: 70, g: 160, b: 225 };
    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i];
        if (kipas_skrg.aktif == true){
            if (kipas_skrg.arahx > 0){
                for (let baris_angin = 14; baris_angin <= 40; baris_angin += 13){
                    for (let gx = kipas_skrg.x + ukuran + 6; gx < kipas_skrg.lubangx - 10; gx += 22){
                        lib.dda_line(gx, kipas_skrg.y + baris_angin, gx + 12, kipas_skrg.y + baris_angin, warnaangin);
                    }
                }
            } else if (kipas_skrg.arahx < 0){
                for (let baris_angin = 14; baris_angin <= 40; baris_angin += 13){
                    for (let gx = kipas_skrg.x - 6; gx > kipas_skrg.lubangx + ukuran + 10; gx -= 22){
                        lib.dda_line(gx, kipas_skrg.y + baris_angin, gx - 12, kipas_skrg.y + baris_angin, warnaangin);
                    }
                }
            } else if (kipas_skrg.arahy > 0){
                for (let baris_angin = 14; baris_angin <= 40; baris_angin += 13){
                    for (let gy = kipas_skrg.y + ukuran + 6; gy < kipas_skrg.lubangy - 10; gy += 22){
                        lib.dda_line(kipas_skrg.x + baris_angin, gy, kipas_skrg.x + baris_angin, gy + 12, warnaangin);
                    }
                }
            } else if (kipas_skrg.arahy < 0){
                for (let baris_angin = 14; baris_angin <= 40; baris_angin += 13){
                    for (let gy = kipas_skrg.y - 6; gy > kipas_skrg.lubangy + ukuran + 10; gy -= 22){
                        lib.dda_line(kipas_skrg.x + baris_angin, gy, kipas_skrg.x + baris_angin, gy - 12, warnaangin);
                    }
                }
            }
        }
    }
}

function gambarlubang(){
    let warnaluar = { r: 20, g: 24, b: 30 };
    let warnabg = { r: 90, g: 100, b: 112 };
    let warnadlm = { r: 30, g: 35, b: 42 };

    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i];
        let x = kipas_skrg.lubangx;
        let y = kipas_skrg.lubangy;

        lib.warna_kotak(x, y, { r: 0, g: 0, b: 0 }, ukuran, ukuran);

        let kotakluar = [
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ];
        lib.polygon(kotakluar, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);
        let jarak = 10;

        let kotakdalam = [
            { x: x + jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + ukuran - 1 - jarak },
            { x: x + jarak, y: y + ukuran - 1 - jarak }
        ];
        lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnadlm);
    }
}

function gambartombol(){
    let warnaluar = { r: 35, g: 40, b: 48 };
    let warnabg = { r: 165, g: 175, b: 185 };
    let warnaaktif = { r: 225, g: 60, b: 55 };
    let warnanonaktif = { r: 65, g: 185, b: 95 };

    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i];
        let x = kipas_skrg.tombolx;
        let y = kipas_skrg.tomboly;

        lib.warna_kotak(x, y, { r: 0, g: 0, b: 0 }, ukuran, ukuran);

        let kotakluar = [
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ];
        lib.polygon(kotakluar, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);
        let jarak = 12;

        let kotakdalam = [
            { x: x + jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + ukuran - 1 - jarak },
            { x: x + jarak, y: y + ukuran - 1 - jarak }
        ];
        let warnatombol = warnanonaktif;
        if (kipas_skrg.aktif == true){
            warnatombol = warnaaktif;
        }
        lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnatombol);
    }
}

function gambarventilasi(){
    let x = ventilasi.x;
    let y = ventilasi.y;
    let w = ventilasi.w;
    let h = ventilasi.h;
    let warnaluar = { r: 45, g: 52, b: 60 };
    let warnabg = { r: 150, g: 160, b: 172 };
    let warnadlm = { r: 95, g: 105, b: 118 };
    let warnakisi = { r: 50, g: 58, b: 68 };

    if (ventilasi.terbuka == true){
        warnaluar = { r: 20, g: 100, b: 45 };
        warnabg = { r: 80, g: 200, b: 120 };
        warnadlm = { r: 22, g: 32, b: 26 };
    }

    lib.warna_kotak(x, y, { r: 0, g: 0, b: 0 }, w, h);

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
    lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnadlm);

    if (ventilasi.terbuka == false){
        for (let gy = y + jarak + 8; gy < y + h - jarak - 4; gy += 8){
            lib.dda_line(x + jarak + 4, gy, x + w - jarak - 5, gy, warnakisi);
        }
    } else{
        let jarak2 = 14;
        let kotaklubang = [
            { x: x + jarak2, y: y + jarak2 },
            { x: x + w - 1 - jarak2, y: y + jarak2 },
            { x: x + w - 1 - jarak2, y: y + h - 1 - jarak2 },
            { x: x + jarak2, y: y + h - 1 - jarak2 }
        ];
        lib.polygon(kotaklubang, warnabg.r, warnabg.g, warnabg.b);
    }
}

function gambarkipas(){
    let warnaluar = { r: 30, g: 36, b: 44 };
    let warnabg = { r: 120, g: 132, b: 145 };
    let warnadlm = { r: 52, g: 60, b: 70 };

    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i];
        let x = kipas_skrg.x;
        let y = kipas_skrg.y;
        let tengahx = x + 27;
        let tengahy = y + 27;
        let warnabilah = { r: 135, g: 145, b: 155 };
        if (kipas_skrg.aktif == true){
            warnabilah = { r: 85, g: 195, b: 250 };
        }

        lib.warna_kotak(x, y, { r: 0, g: 0, b: 0 }, ukuran, ukuran);

        let kotakluar = [
            { x: x, y: y },
            { x: x + ukuran - 1, y: y },
            { x: x + ukuran - 1, y: y + ukuran - 1 },
            { x: x, y: y + ukuran - 1 }
        ];
        lib.polygon(kotakluar, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + 2, y + 2, { r: 0, g: 0, b: 0 }, warnabg);
        let jarak = 6;

        let kotakdalam = [
            { x: x + jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + ukuran - 1 - jarak },
            { x: x + jarak, y: y + ukuran - 1 - jarak }
        ];
        lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnadlm);

        let bilah = [
            { x: tengahx + 3, y: tengahy - 3 },
            { x: tengahx + 17, y: tengahy - 5 },
            { x: tengahx + 17, y: tengahy + 5 },
            { x: tengahx + 3, y: tengahy + 3 }
        ];
        for (let k = 0; k < 4; k++){
            let sudut = kipas_skrg.sudut + (k * Math.PI / 2);
            let rotasi = mx.create_fixedp_rotation(tengahx, tengahy, sudut);
            let titik_rotasi = mx.transform_points(bilah, rotasi);

            lib.polygon(titik_rotasi, warnaluar.r, warnaluar.g, warnaluar.b);

            let titik_fill = mx.transform_point({ x: tengahx + 10, y: tengahy }, rotasi);
            let fx = Math.round(titik_fill.x);
            let fy = Math.round(titik_fill.y);

            lib.floodFillStack(fx, fy, warnadlm, warnabilah);
        }
    }
}

function gambarjejak(){
    let warnajejak = { r: 130, g: 165, b: 195 };
    for (let i = 0; i < jejak.length; i++){
        let jejak_skrg = jejak[i];
        lib.warna_kotak(jejak_skrg.x, jejak_skrg.y, warnajejak, jejak_skrg.w, jejak_skrg.h);
    }
    if (jejak_sekarang){
        lib.warna_kotak(jejak_sekarang.x, jejak_sekarang.y, warnajejak, jejak_sekarang.w, jejak_sekarang.h);
    }
}

function gambar(){
    lib.clearScreen(context, canvas_handler);
    gambarjejak();
    gambardinding();
    gambarangin();
    gambarlubang();
    gambartombol();
    gambarventilasi();
    gambarkipas();

    lib.warna_kotak(posisi.x, posisi.y, { r: 0, g: 0, b: 0 }, ukuran, ukuran);
    lib.sponge2(posisi.x, posisi.y, ukuran, inner);
    context.putImageData(lib.image_data, 0, 0);
}

function animasikipas(){
    for (let i = 0; i < data_kipas.length; i++){
        if (data_kipas[i].aktif == true){
            data_kipas[i].sudut += 0.02;
        }
    }
    if (sliding == false){
        gambar();
    }
    requestAnimationFrame(animasikipas);
}

function cektombol(){
    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i];
        if (kipas_skrg.aktif == true && posisi.x < kipas_skrg.tombolx + ukuran && posisi.x + ukuran > kipas_skrg.tombolx &&
            posisi.y < kipas_skrg.tomboly + ukuran && posisi.y + ukuran > kipas_skrg.tomboly){
            kipas_skrg.aktif = false;
        }
    }
}

function cekkipas(){
    for (let i = 0; i < data_kipas.length; i++){
        let kipas_skrg = data_kipas[i];
        if (kipas_skrg.aktif == true){
            if (kipas_skrg.arahx > 0){
                if (posisi.y + ukuran > kipas_skrg.y + 12 && posisi.y < kipas_skrg.y + ukuran - 12 && posisi.x >= kipas_skrg.x + ukuran && posisi.x <= kipas_skrg.lubangx){
                    posisi.y = kipas_skrg.y;
                    return kipas_skrg;
                }
            } else if (kipas_skrg.arahx < 0){
                if (posisi.y + ukuran > kipas_skrg.y + 12 && posisi.y < kipas_skrg.y + ukuran - 12 && posisi.x <= kipas_skrg.x - ukuran && posisi.x >= kipas_skrg.lubangx){
                    posisi.y = kipas_skrg.y;
                    return kipas_skrg;
                }
            } else if (kipas_skrg.arahy > 0){
                if (posisi.x + ukuran > kipas_skrg.x + 12 && posisi.x < kipas_skrg.x + ukuran - 12 && posisi.y >= kipas_skrg.y + ukuran && posisi.y <= kipas_skrg.lubangy){
                    posisi.x = kipas_skrg.x;
                    return kipas_skrg;
                }
            } else if (kipas_skrg.arahy < 0){
                if (posisi.x + ukuran > kipas_skrg.x + 12 && posisi.x < kipas_skrg.x + ukuran - 12 && posisi.y <= kipas_skrg.y - ukuran && posisi.y >= kipas_skrg.lubangy){
                    posisi.x = kipas_skrg.x;
                    return kipas_skrg;
                }
            }
        }
    }
    return null;
}

function jatuhkelubang(){
    mulaigame();
    gambar();
}

function masukventilasi(){
    if (level < daftar_level.length - 1){
        level++;
        mulaigame();
        gambar();
    } else{
        sliding = true;
        localStorage.setItem("ventilasi_finish", "true");
        localStorage.setItem("warna_ventilasi", JSON.stringify({ r: 170, g: 215, b: 235 }));
        localStorage.setItem("baru_selesai", "ventilasi");
        setTimeout(() => {
            alert("Yeay! Ventilasi berhasil dibersihkan!");
            window.location.href = "../Main/index.html";
        }, 100);
    }
}

function dorongangin(kipas_skrg){
    sliding = true;
    let kecepatan = 9;
    function gerakangin(){
        let langkahx = kipas_skrg.arahx * kecepatan;
        let langkahy = kipas_skrg.arahy * kecepatan;

        let translasi = mx.create_translasi(langkahx, langkahy);
        let posisi_baru = mx.transform_point(posisi, translasi);
        posisi = { x: posisi_baru.x, y: posisi_baru.y };

        if (kipas_skrg.arahx > 0 && posisi.x > kipas_skrg.lubangx) posisi.x = kipas_skrg.lubangx;
        if (kipas_skrg.arahx < 0 && posisi.x < kipas_skrg.lubangx) posisi.x = kipas_skrg.lubangx;
        if (kipas_skrg.arahy > 0 && posisi.y > kipas_skrg.lubangy) posisi.y = kipas_skrg.lubangy;
        if (kipas_skrg.arahy < 0 && posisi.y < kipas_skrg.lubangy) posisi.y = kipas_skrg.lubangy;

        gambar();

        if (posisi.x == kipas_skrg.lubangx && posisi.y == kipas_skrg.lubangy){
            jatuhkelubang();
        } else{
            requestAnimationFrame(gerakangin);
        }
    }
    requestAnimationFrame(gerakangin);
}

function slide(arahx, arahy){
    if (sliding == false){
        let targetx = posisi.x;
        let targety = posisi.y;
        if (arahx > 0){
            targetx = canvas_handler.width - ukuran;
        }
        if (arahx < 0){
            targetx = 0;
        }
        if (arahy > 0){
            targety = canvas_handler.height - ukuran;
        }
        if (arahy < 0){
            targety = 0;
        }

        for (let i = 0; i < dinding.length; i++){
            let poly = dinding[i];
            let dx = poly[0].x;
            let dy = poly[0].y;
            let dw = poly[1].x - poly[0].x;
            let dh = poly[3].y - poly[0].y;

            if (arahx > 0){
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx >= posisi.x){
                    if (dx - ukuran < targetx) targetx = dx - ukuran;
                }
            } else if (arahx < 0){
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx + dw <= posisi.x + ukuran){
                    if (dx + dw > targetx) targetx = dx + dw;
                }
            } else if (arahy > 0){
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy >= posisi.y){
                    if (dy - ukuran < targety) targety = dy - ukuran;
                }
            } else if (arahy < 0){
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy + dh <= posisi.y + ukuran){
                    if (dy + dh > targety) targety = dy + dh;
                }
            }
        }

        for (let i = 0; i < data_kipas.length; i++){
            let kipas_skrg = data_kipas[i];
            let dx = kipas_skrg.x;
            let dy = kipas_skrg.y;
            let dw = ukuran;
            let dh = ukuran;

            if (arahx > 0){
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx >= posisi.x){
                    if (dx - ukuran < targetx) targetx = dx - ukuran;
                }
            } else if (arahx < 0){
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx + dw <= posisi.x + ukuran){
                    if (dx + dw > targetx) targetx = dx + dw;
                }
            } else if (arahy > 0){
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy >= posisi.y){
                    if (dy - ukuran < targety) targety = dy - ukuran;
                }
            } else if (arahy < 0){
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy + dh <= posisi.y + ukuran){
                    if (dy + dh > targety) targety = dy + dh;
                }
            }
        }

        if (ventilasi.terbuka == false){
            let dx = ventilasi.x;
            let dy = ventilasi.y;
            let dw = ventilasi.w;
            let dh = ventilasi.h;

            if (arahx > 0){
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx >= posisi.x){
                    if (dx - ukuran < targetx) targetx = dx - ukuran;
                }
            } else if (arahx < 0){
                if (posisi.y < dy + dh && posisi.y + ukuran > dy && dx + dw <= posisi.x + ukuran){
                    if (dx + dw > targetx) targetx = dx + dw;
                }
            } else if (arahy > 0){
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy >= posisi.y){
                    if (dy - ukuran < targety) targety = dy - ukuran;
                }
            } else if (arahy < 0){
                if (posisi.x < dx + dw && posisi.x + ukuran > dx && dy + dh <= posisi.y + ukuran){
                    if (dy + dh > targety) targety = dy + dh;
                }
            }
        }

        if (targetx != posisi.x || targety != posisi.y){
            sliding = true;
            let kecepatan = 18;
            let titik_awal = { x: posisi.x, y: posisi.y };

            function gerak(){
                if (sliding == true){
                    let langkahx = arahx * kecepatan;
                    let langkahy = arahy * kecepatan;
                    let translasi = mx.create_translasi(langkahx, langkahy);
                    let posisi_baru = mx.transform_point(posisi, translasi);
                    posisi = { x: posisi_baru.x, y: posisi_baru.y };

                    if (arahx > 0 && posisi.x > targetx) posisi.x = targetx;
                    if (arahx < 0 && posisi.x < targetx) posisi.x = targetx;
                    if (arahy > 0 && posisi.y > targety) posisi.y = targety;
                    if (arahy < 0 && posisi.y < targety) posisi.y = targety;

                    if (arahx > 0){
                        jejak_sekarang = { x: titik_awal.x, y: titik_awal.y, w: posisi.x - titik_awal.x + ukuran, h: ukuran };
                    } else if (arahx < 0){
                        jejak_sekarang = { x: posisi.x, y: posisi.y, w: titik_awal.x - posisi.x + ukuran, h: ukuran };
                    } else if (arahy > 0){
                        jejak_sekarang = { x: titik_awal.x, y: titik_awal.y, w: ukuran, h: posisi.y - titik_awal.y + ukuran };
                    } else if (arahy < 0){
                        jejak_sekarang = { x: posisi.x, y: posisi.y, w: ukuran, h: titik_awal.y - posisi.y + ukuran };
                    }

                    cektombol();
                    cek_win();
                    let kena_kipas = cekkipas();
                    gambar();

                    if (kena_kipas){
                        jejak.push(jejak_sekarang);
                        jejak_sekarang = null;
                        dorongangin(kena_kipas);
                        return;
                    }

                    if (ventilasi.terbuka && posisi.x == ventilasi.x && posisi.y == ventilasi.y){
                        jejak.push(jejak_sekarang);
                        jejak_sekarang = null;
                        masukventilasi();
                        return;
                    }

                    if (posisi.x == targetx && posisi.y == targety){
                        sliding = false;
                        jejak.push(jejak_sekarang);
                        jejak_sekarang = null;
                        cek_win()
                        gambar();
                    } else{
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

window.addEventListener("keydown", function (e){
    let tombol = e.key.toLowerCase();
    if (tombol == "arrowup" || tombol == "w"){
        slide(0, -1);
        e.preventDefault();
    } else if (tombol == "arrowdown" || tombol == "s"){
        slide(0, 1);
        e.preventDefault();
    } else if (tombol == "arrowleft" || tombol == "a"){
        slide(-1, 0);
        e.preventDefault();
    } else if (tombol == "arrowright" || tombol == "d"){
        slide(1, 0);
        e.preventDefault();
    }
});
