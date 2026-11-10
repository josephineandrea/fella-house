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
            { x: 436, y: 344, arahx: 1, arahy: 0, lubangx: 760, lubangy: 344, tombolx: 868, tomboly: 128 },
            { x: 814, y: 182, arahx: -1, arahy: 0, lubangx: 490, lubangy: 182, tombolx: 328, tomboly: 398 }
        ],
        dinding: [
            [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
            [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
            [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
            [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
            [{ x: 382, y: 74 }, { x: 490, y: 74 }, { x: 490, y: 128 }, { x: 382, y: 128 }],
            [{ x: 706, y: 74 }, { x: 760, y: 74 }, { x: 760, y: 128 }, { x: 706, y: 128 }],
            [{ x: 274, y: 128 }, { x: 328, y: 128 }, { x: 328, y: 236 }, { x: 274, y: 236 }],
            [{ x: 598, y: 128 }, { x: 652, y: 128 }, { x: 652, y: 182 }, { x: 598, y: 182 }],
            [{ x: 922, y: 182 }, { x: 976, y: 182 }, { x: 976, y: 290 }, { x: 922, y: 290 }],
            [{ x: 382, y: 236 }, { x: 436, y: 236 }, { x: 436, y: 290 }, { x: 382, y: 290 }],
            [{ x: 706, y: 290 }, { x: 760, y: 290 }, { x: 760, y: 344 }, { x: 706, y: 344 }],
            [{ x: 274, y: 398 }, { x: 328, y: 398 }, { x: 328, y: 452 }, { x: 274, y: 452 }],
            [{ x: 868, y: 398 }, { x: 922, y: 398 }, { x: 922, y: 452 }, { x: 868, y: 452 }]
        ]
    },
    {
        awal: { x: 652, y: 398 },
        ventilasi: { x: 490, y: 236, w: ukuran, h: ukuran },
        kipas: [
            { x: 274, y: 182, arahx: 1, arahy: 0, lubangx: 598, lubangy: 182, tombolx: 922, tomboly: 128 },
            { x: 922, y: 344, arahx: -1, arahy: 0, lubangx: 598, lubangy: 344, tombolx: 274, tomboly: 452 },
            { x: 706, y: 128, arahx: 0, arahy: 1, lubangx: 706, lubangy: 398, tombolx: 436, tomboly: 128 }
        ],
        dinding: [
            [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
            [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
            [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
            [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
            [{ x: 328, y: 74 }, { x: 382, y: 74 }, { x: 382, y: 128 }, { x: 328, y: 128 }],
            [{ x: 544, y: 74 }, { x: 598, y: 74 }, { x: 598, y: 128 }, { x: 544, y: 128 }],
            [{ x: 814, y: 74 }, { x: 868, y: 74 }, { x: 868, y: 182 }, { x: 814, y: 182 }],
            [{ x: 382, y: 182 }, { x: 436, y: 182 }, { x: 436, y: 236 }, { x: 382, y: 236 }],
            [{ x: 976, y: 182 }, { x: 1030, y: 182 }, { x: 1030, y: 236 }, { x: 976, y: 236 }],
            [{ x: 220, y: 290 }, { x: 328, y: 290 }, { x: 328, y: 344 }, { x: 220, y: 344 }],
            [{ x: 598, y: 236 }, { x: 652, y: 236 }, { x: 652, y: 290 }, { x: 598, y: 290 }],
            [{ x: 814, y: 290 }, { x: 868, y: 290 }, { x: 868, y: 344 }, { x: 814, y: 344 }],
            [{ x: 382, y: 398 }, { x: 490, y: 398 }, { x: 490, y: 452 }, { x: 382, y: 452 }],
            [{ x: 544, y: 452 }, { x: 598, y: 452 }, { x: 598, y: 506 }, { x: 544, y: 506 }],
            [{ x: 760, y: 452 }, { x: 814, y: 452 }, { x: 814, y: 506 }, { x: 760, y: 506 }],
            [{ x: 922, y: 452 }, { x: 976, y: 452 }, { x: 976, y: 506 }, { x: 922, y: 506 }]
        ]
    },
    {
        awal: { x: 544, y: 398 },
        ventilasi: { x: 544, y: 236, w: ukuran, h: ukuran },
        kipas: [
            { x: 328, y: 128, arahx: 0, arahy: 1, lubangx: 328, lubangy: 398, tombolx: 922, tomboly: 398 },
            { x: 868, y: 398, arahx: 0, arahy: -1, lubangx: 868, lubangy: 128, tombolx: 274, tomboly: 128 },
            { x: 382, y: 182, arahx: 1, arahy: 0, lubangx: 706, lubangy: 182, tombolx: 652, tomboly: 452 },
            { x: 760, y: 344, arahx: -1, arahy: 0, lubangx: 436, lubangy: 344, tombolx: 490, tomboly: 128 }
        ],
        dinding: [
            [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 220, y: 580 }, { x: 0, y: 580 }],
            [{ x: 1030, y: 0 }, { x: 1250, y: 0 }, { x: 1250, y: 580 }, { x: 1030, y: 580 }],
            [{ x: 220, y: 0 }, { x: 1030, y: 0 }, { x: 1030, y: 74 }, { x: 220, y: 74 }],
            [{ x: 220, y: 506 }, { x: 1030, y: 506 }, { x: 1030, y: 580 }, { x: 220, y: 580 }],
            [{ x: 436, y: 74 }, { x: 490, y: 74 }, { x: 490, y: 128 }, { x: 436, y: 128 }],
            [{ x: 652, y: 74 }, { x: 706, y: 74 }, { x: 706, y: 128 }, { x: 652, y: 128 }],
            [{ x: 922, y: 74 }, { x: 976, y: 74 }, { x: 976, y: 128 }, { x: 922, y: 128 }],
            [{ x: 220, y: 182 }, { x: 274, y: 182 }, { x: 274, y: 236 }, { x: 220, y: 236 }],
            [{ x: 544, y: 128 }, { x: 598, y: 128 }, { x: 598, y: 182 }, { x: 544, y: 182 }],
            [{ x: 760, y: 182 }, { x: 814, y: 182 }, { x: 814, y: 236 }, { x: 760, y: 236 }],
            [{ x: 976, y: 236 }, { x: 1030, y: 236 }, { x: 1030, y: 290 }, { x: 976, y: 290 }],
            [{ x: 382, y: 290 }, { x: 436, y: 290 }, { x: 436, y: 344 }, { x: 382, y: 344 }],
            [{ x: 652, y: 290 }, { x: 706, y: 290 }, { x: 706, y: 344 }, { x: 652, y: 344 }],
            [{ x: 220, y: 398 }, { x: 274, y: 398 }, { x: 274, y: 452 }, { x: 220, y: 452 }],
            [{ x: 490, y: 452 }, { x: 544, y: 452 }, { x: 544, y: 506 }, { x: 490, y: 506 }],
            [{ x: 706, y: 452 }, { x: 760, y: 452 }, { x: 760, y: 506 }, { x: 706, y: 506 }],
            [{ x: 976, y: 452 }, { x: 1030, y: 452 }, { x: 1030, y: 506 }, { x: 976, y: 506 }]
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
    let warnabata = { r: 80, g: 92, b: 108 };
    let warnagaris = { r: 35, g: 42, b: 52 };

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
                geser = 13;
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

function apakah_dinding(x,y){
    for(let i=0;i<dinding.length;i++){
        let poly = dinding[i]
        let x1 = poly[0].x
        let y1 = poly[0].y
        let width = poly[1].x-poly[0].x
        let height = poly[3].y-poly[0].y
        if(x>=x1 && x<x1+width && y>=y1 && y<y1+height){
            return true;
        }
    }
    return false;
}

function apakah_kipas(x,y){
    if(x>=ventilasi.x && x<ventilasi.x+ventilasi.w && y>=ventilasi.y && y<ventilasi.y+ventilasi.h){
        return true;
    }
    for(let i=0;i<datakipas.length;i++){
        let k = datakipas[i]
        if(x>=k.x && x<k.x+ukuran && y>=k.y && y<k.y+ukuran){
            return true;
        }
    }
    return false;
}

function apakah_cat(x,y){
    let semua = [];
    for(let i=0;i<jejak.length;i++){
        semua.push(jejak[i]);
    }
    if(jejaksekarang){
        semua.push(jejaksekarang);
    }
    for(let i=0;i<semua.length;i++){
        let j = semua[i];
        if(x>=j.x && x<j.x+j.w && y>=j.y && y<j.y+j.h){
            return true;
        }
    }
    return false;
}

function cek_win(){
    let ada_yang_belum_dicat = false;
    for(let i=0;i<8;i++){
        for(let j=0;j<15;j++){
            let x_tengah_kotak = 220+(j*54)+27
            let y_tengah_kotak = 74+(i*54)+27

            if(apakah_dinding(x_tengah_kotak,y_tengah_kotak)==false && apakah_kipas(x_tengah_kotak,y_tengah_kotak)==false && apakah_cat(x_tengah_kotak,y_tengah_kotak)==false){
                ada_yang_belum_dicat = true;
            }
        }
    }

    if(ada_yang_belum_dicat == false){
        ventilasi.terbuka = true;
    }
}

function gambarangin() {
    let warnaangin = { r: 70, g: 160, b: 225 };
    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        if (!v.aktif) continue;

        if (v.arahx > 0) {
            let mulai = v.x + ukuran + 4;
            let akhir = v.lubangx + 10;
            for (let b = 14; b <= 40; b += 13) {
                for (let gx = mulai; gx < akhir; gx += 22) {
                    lib.dda_line(gx, v.y + b, Math.min(gx + 12, akhir), v.y + b, warnaangin);
                }
            }
        } else if (v.arahx < 0) {
            let mulai = v.x - 4;
            let akhir = v.lubangx + ukuran - 10;
            for (let b = 14; b <= 40; b += 13) {
                for (let gx = mulai; gx > akhir; gx -= 22) {
                    lib.dda_line(gx, v.y + b, Math.max(gx - 12, akhir), v.y + b, warnaangin);
                }
            }
        } else if (v.arahy > 0) {
            let mulai = v.y + ukuran + 4;
            let akhir = v.lubangy + 10;
            for (let b = 14; b <= 40; b += 13) {
                for (let gy = mulai; gy < akhir; gy += 22) {
                    lib.dda_line(v.x + b, gy, v.x + b, Math.min(gy + 12, akhir), warnaangin);
                }
            }
        } else if (v.arahy < 0) {
            let mulai = v.y - 4;
            let akhir = v.lubangy + ukuran - 10;
            for (let b = 14; b <= 40; b += 13) {
                for (let gy = mulai; gy > akhir; gy -= 22) {
                    lib.dda_line(v.x + b, gy, v.x + b, Math.max(gy - 12, akhir), warnaangin);
                }
            }
        }
    }
}

function gambarlubang() {
    let warnaluar = { r: 20, g: 24, b: 30 };
    let warnabg = { r: 90, g: 100, b: 112 };
    let warnadlm = { r: 30, g: 35, b: 42 };

    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let x = v.lubangx;
        let y = v.lubangy;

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

function gambartombol() {
    let warnaluar = { r: 35, g: 40, b: 48 };
    let warnabg = { r: 165, g: 175, b: 185 };
    let warnaaktif = { r: 225, g: 60, b: 55 };
    let warnanonaktif = { r: 65, g: 185, b: 95 };

    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let x = v.tombolx;
        let y = v.tomboly;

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
        let jarak = 12;

        let kotakdalam = [
            { x: x + jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + jarak },
            { x: x + ukuran - 1 - jarak, y: y + ukuran - 1 - jarak },
            { x: x + jarak, y: y + ukuran - 1 - jarak }
        ];
        let warnatombol = v.aktif ? warnaaktif : warnanonaktif;
        lib.polygon(kotakdalam, warnaluar.r, warnaluar.g, warnaluar.b);
        lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnatombol);
    }
}

function gambarventilasi() {
    let x = ventilasi.x;
    let y = ventilasi.y;
    let w = ventilasi.w;
    let h = ventilasi.h;
    let warnaluar = ventilasi.terbuka ? { r: 20, g: 100, b: 45 } : { r: 45, g: 52, b: 60 };
    let warnabg = ventilasi.terbuka ? { r: 80, g: 200, b: 120 } : { r: 150, g: 160, b: 172 };
    let warnadlm = ventilasi.terbuka ? { r: 22, g: 32, b: 26 } : { r: 95, g: 105, b: 118 };
    let warnakisi = { r: 50, g: 58, b: 68 };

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
    lib.floodFillStack(x + jarak + 2, y + jarak + 2, warnabg, warnadlm);

    if (!ventilasi.terbuka) {
        for (let gy = y + jarak + 8; gy < y + h - jarak - 4; gy += 8) {
            lib.dda_line(x + jarak + 4, gy, x + w - jarak - 5, gy, warnakisi);
        }
    } else {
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

function gambarkipas() {
    let warnaluar = { r: 30, g: 36, b: 44 };
    let warnabg = { r: 120, g: 132, b: 145 };
    let warnadlm = { r: 52, g: 60, b: 70 };

    for (let i = 0; i < datakipas.length; i++) {
        let v = datakipas[i];
        let x = v.x;
        let y = v.y;
        let tengahx = x + 27;
        let tengahy = y + 27;
        let warnabilah = v.aktif ? { r: 85, g: 195, b: 250 } : { r: 135, g: 145, b: 155 };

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
        for (let k = 0; k < 4; k++) {
            let sudut = v.sudut + (k * Math.PI / 2);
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

function gambarjejak() {
    let semua = [];
    for (let i = 0; i < jejak.length; i++) {
        semua.push(jejak[i]);
    }
    if (jejaksekarang) {
        semua.push(jejaksekarang);
    }
    let warnajejak = { r: 130, g: 165, b: 195 };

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
}

function animasikipas(){
    for(let i=0;i<datakipas.length;i++){
        if(datakipas[i].aktif){
            datakipas[i].sudut += 0.02;
        }
    }
    if(!sliding){
        gambar();
    }
    requestAnimationFrame(animasikipas);
}

function cektombol(){
    for(let i=0;i<datakipas.length;i++){
        let v = datakipas[i];
        if(v.aktif && posisi.x < v.tombolx + ukuran && posisi.x + ukuran > v.tombolx &&
            posisi.y < v.tomboly + ukuran && posisi.y + ukuran > v.tomboly){
            v.aktif = false;
        }
    }
}

function cekkipas(){
    for(let i=0;i<datakipas.length;i++){
        let v = datakipas[i];
        if(!v.aktif) continue;

        if(v.arahx > 0){
            if(Math.abs(posisi.y - v.y) < 30 && posisi.x >= v.x + ukuran && posisi.x <= v.lubangx){
                posisi.y = v.y;
                return v;
            }
        } else if(v.arahx < 0){
            if(Math.abs(posisi.y - v.y) < 30 && posisi.x <= v.x - ukuran && posisi.x >= v.lubangx){
                posisi.y = v.y;
                return v;
            }
        } else if(v.arahy > 0){
            if(Math.abs(posisi.x - v.x) < 30 && posisi.y >= v.y + ukuran && posisi.y <= v.lubangy){
                posisi.x = v.x;
                return v;
            }
        } else if(v.arahy < 0){
            if(Math.abs(posisi.x - v.x) < 30 && posisi.y <= v.y - ukuran && posisi.y >= v.lubangy){
                posisi.x = v.x;
                return v;
            }
        }
    }
    return null;
}

function jatuhkelubang(){
    sliding = true;
    function animasijatuh(){
        ukuran_sponge -= 4;
        let translasi = mx.create_translasi(2, 2);
        let p_baru = mx.transform_point(posisi, translasi);
        posisi = { x: p_baru.x, y: p_baru.y };
        gambar();

        if(ukuran_sponge > 20){
            requestAnimationFrame(animasijatuh);
        } else {
            mulaigame();
            gambar();
        }
    }
    requestAnimationFrame(animasijatuh);
}

function masukventilasi(){
    sliding = true;
    function animasimasuk(){
        ukuran_sponge -= 4;
        let translasi = mx.create_translasi(2, 2);
        let p_baru = mx.transform_point(posisi, translasi);
        posisi = { x: p_baru.x, y: p_baru.y };
        gambar();

        if(ukuran_sponge > 20){
            requestAnimationFrame(animasimasuk);
        } else {
            if(level < daftarlevel.length - 1){
                level++;
                mulaigame();
                gambar();
            } else {
                localStorage.setItem("ventilasi_finish", "true");
                localStorage.setItem("warna_ventilasi", JSON.stringify({ r: 170, g: 215, b: 235 }));
                localStorage.setItem("baru_selesai", "ventilasi");
                setTimeout(() => {
                    alert("Yeay! Ventilasi berhasil dibersihkan!");
                    window.location.href = "../Main/index.html";
                }, 100);
            }
        }
    }
    requestAnimationFrame(animasimasuk);
}

function dorongangin(v){
    sliding = true;
    let kecepatan = 12;
    function gerakangin(){
        let sisax = Math.abs(v.lubangx - posisi.x);
        let sisay = Math.abs(v.lubangy - posisi.y);
        let langkahx = v.arahx * Math.min(kecepatan, sisax);
        let langkahy = v.arahy * Math.min(kecepatan, sisay);

        let translasi = mx.create_translasi(langkahx, langkahy);
        let p_baru = mx.transform_point(posisi, translasi);
        posisi = { x: p_baru.x, y: p_baru.y };

        gambar();

        if(posisi.x == v.lubangx && posisi.y == v.lubangy){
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
            let k = datakipas[i];
            let dx = k.x;
            let dy = k.y;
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

        // cek sudah nabrak atau blm
        if (targetx != posisi.x || targety != posisi.y) {
            sliding = true;
            let kecepatan = 18;
            let awalslide = { x: posisi.x, y: posisi.y };

            function gerak() {
                if (sliding == true) {
                    let langkahx = arahx * Math.min(kecepatan, Math.abs(targetx - posisi.x));
                    let langkahy = arahy * Math.min(kecepatan, Math.abs(targety - posisi.y));
                    let translasi = mx.create_translasi(langkahx, langkahy);
                    let p_baru = mx.transform_point(posisi, translasi);
                    let barux = Math.round(p_baru.x);
                    let baruy = Math.round(p_baru.y);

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
                        cek_win()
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
