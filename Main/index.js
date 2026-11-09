import grafLib from "../lib/graflib.js"
import { gambar_fella, gerak_mulut } from "../Fella/index.js"
import { gambar_bubble_chat, wrapText } from "../Bg_BubbleChat/index.js"
import {make_house} from "../Bg_RumahKosongan/index.js"

const canvas = document.querySelector("#mycanvas")
const ctx = canvas.getContext("2d")
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
for (let i=0;i<imageData.data.length;i+=4){
    imageData.data[i]=255;
    imageData.data[i+1]=255;
    imageData.data[i+2]=255;
    imageData.data[i+3]=255;
}
const lib = new grafLib(canvas, imageData)

gambar_fella(lib)
gambar_bubble_chat(lib)
make_house(lib, ctx)

let toflood = {r:255, g:255, b:255};
function render_cat(lib){
    if(localStorage.getItem("jendela_finish") === "true"){
        let warna = JSON.parse(localStorage.getItem("warna_jendela"));
        let kaca = {r:214,g:244,b:255};

        let titikJendelaKiri = [
            {x:557, y:273}, {x:587, y:273},
            {x:557, y:298}, {x:587, y:298},
            {x:557, y:323}, {x:587, y:323}
        ];

        let titikJendelaKanan = [
            {x:827, y:273}, {x:857, y:273},
            {x:827, y:298}, {x:857, y:298},
            {x:827, y:323}, {x:857, y:323}
        ];

        for(let i=0;i<6;i++){
            lib.floodFillStack(titikJendelaKiri[i].x, titikJendelaKiri[i].y, toflood, kaca);
            lib.floodFillStack(titikJendelaKanan[i].x, titikJendelaKanan[i].y, toflood, kaca);
        }

        lib.floodFillStack(572, 339, toflood, warna);
        lib.floodFillStack(842, 339, toflood, warna);
    }

    if(localStorage.getItem("dinding_utama_finish") === "true"){
        let warna = JSON.parse(localStorage.getItem("warna_dinding_utama"));

        let titikDindingUtama = [
            {x:520, y:280},
            {x:660, y:300},
            {x:798, y:300},
            {x:880, y:300},
            {x:1095, y:300},
            {x:550, y:385},
            {x:660, y:385},
            {x:830, y:385},
            {x:1095, y:385}
        ];

        for(let i=0;i<9;i++){
            lib.floodFillStack(titikDindingUtama[i].x, titikDindingUtama[i].y, toflood,warna);
        }
    }

    if (localStorage.getItem("atap_finish") === "true") {
        let warna = JSON.parse(localStorage.getItem("warna_atap"));
        let titikAtap = [
            { x: 500, y: 190 }, 
            { x: 530, y: 160 }, 
            { x: 600, y: 190 }, 
            { x: 800, y: 140 }, 
            { x: 985, y: 140 }, 
            { x: 985, y: 90 },  
            { x: 895, y: 93 },  
            { x: 794, y: 83 },  
            { x: 705, y: 99 },  
            { x: 665, y: 163 }, 
            { x: 750, y: 146 }, 
            { x: 845, y: 142 }, 
            { x: 711, y: 199 }, 
            { x: 815, y: 201 }, 
            { x: 1055, y: 104 },
            { x: 1087, y: 159 },
            { x: 985, y: 182 }  
        ];

        for (let i = 0; i < 17; i++) {
            lib.floodFillStack(titikAtap[i].x, titikAtap[i].y, toflood, warna);
        }
    }

    if (localStorage.getItem("pintu_finish") === "true") {
        let warna = JSON.parse(localStorage.getItem("warna_pintu"));
        let titikPintu = [
            {x:712, y:330},
            {x:745, y:330}
        ];

        for (let i=0;i<2;i++) {
            lib.floodFillStack(titikPintu[i].x, titikPintu[i].y, toflood, warna);
        }
    }

    if (localStorage.getItem("garasi_finish") === "true") {
        let warna = JSON.parse(localStorage.getItem("warna_garasi"));
        let titikGarasi = [
            { x: 905, y: 300 },
            { x: 985, y: 238 },
            { x: 1065, y: 300 },
            { x: 985, y: 250 }, 
            { x: 985, y: 270 }, 
            { x: 985, y: 295 }, 
            { x: 985, y: 320 }, 
            { x: 985, y: 345 }, 
            { x: 985, y: 370 }, 
            { x: 985, y: 395 } 
        ];

        for (let i = 0; i < 10; i++) {
            lib.floodFillStack(titikGarasi[i].x, titikGarasi[i].y, toflood, warna);
        }
    }

    if (localStorage.getItem("ventilasi_finish") === "true") {
        let warna = JSON.parse(localStorage.getItem("warna_ventilasi"));
        let titikVentilasi = [
            {x:560, y:140},
            {x:560, y:90}
        ];

        for (let i=0;i<2;i++) {
            lib.floodFillStack(titikVentilasi[i].x, titikVentilasi[i].y, toflood, warna);
        }
    }
}

render_cat(lib);

ctx.putImageData(lib.image_data, 0, 0)
const daftarDialog = [
    "Halo semuanya! Kenalin, namaku Fella!",
    "Wah, senang banget akhirnya bisa ketemu dan kenalan sama kamu di sini!",
    "Lihat deh, aku baru aja beli rumah baru ini! Keren kan?",
    "Tapi rumahnya masih polos banget, warnanya belum ada dan kelihatan sepi...",
    "Makanya Fella pengen banget ngecat rumah ini biar kelihatan ceria dan berwarna!",
    "Tapi kalau ngecat sendirian, Fella capek banget... Kamu mau kan bantuin Fella?",
    "Caranya gampang banget kok!",
    "Nanti kamu tinggal klik bagian rumah yang mau kamu cat, misalnya atap, dinding, pintu, atau jendela.",
    "Setelah kamu klik, nanti bakal kebuka teka-teki puzzle seru yang harus kamu selesaikan dulu.",
    "Kalau puzzlenya sudah beres, bagian rumah itu bakal langsung tercat dengan warna yang cantik!",
    "Yuk, coba klik salah satu bagian rumahnya sekarang buat mulai!"
]

let indeksDialog = 0
let indeksHuruf = 0
let sedangNgetik = false
let timerKetik = null
const kecepatanKetik = 40
const startX = 140
const startY = 460
const maxWidth = 950  
const lineHeight = 18 

let timerMulut = null
let buka = false
function mulai_gerak_mulut() {
    if (timerMulut !== null) clearInterval(timerMulut)
    timerMulut = setInterval(() => {
        buka = !buka
        gerak_mulut(lib, buka)
        renderDialog()
    }, 200)
}

function tutup_mulut() {
    if (timerMulut !== null) {
        clearInterval(timerMulut)
        timerMulut = null
    }
    buka = false
    gerak_mulut(lib, false)
    renderDialog()
}

function renderDialog() {
    ctx.putImageData(lib.image_data, 0, 0)
    ctx.font = "14px 'Press Start 2P'"
    ctx.fillStyle = "black"

    let kalimatSekarang = daftarDialog[indeksDialog]
    let teksTampil = kalimatSekarang.substring(0, indeksHuruf)
    let barisTeks = wrapText(ctx, teksTampil, maxWidth)
    for (let i = 0; i < barisTeks.length; i++) {
        ctx.fillText(barisTeks[i], startX, startY + (i * lineHeight))
    }
}

function ketikTeks() {
    let kalimatSekarang = daftarDialog[indeksDialog]
    if (indeksHuruf <= kalimatSekarang.length) {
        renderDialog()
        indeksHuruf++
        timerKetik = setTimeout(ketikTeks, kecepatanKetik)
    } else {
        sedangNgetik = false
        tutup_mulut()
    }
}

function mulaiDialog() {
    sedangNgetik = true
    indeksHuruf = 0
    mulai_gerak_mulut()
    ketikTeks()
}

canvas.addEventListener('click', (vt) => {
    let acuan_canvas = canvas.getBoundingClientRect();
    let x = (vt.clientX - acuan_canvas.left)*(canvas.width/acuan_canvas.width);
    let y = (vt.clientY - acuan_canvas.top)*(canvas.height/acuan_canvas.height);

    if (sedangNgetik) {
        clearTimeout(timerKetik)
        let kalimatSekarang = daftarDialog[indeksDialog]
        indeksHuruf = kalimatSekarang.length
        sedangNgetik = false
        tutup_mulut()
    } else if (indeksDialog<daftarDialog.length-1){
        indeksDialog++
        if (indeksDialog<daftarDialog.length) {
            mulaiDialog()
        }
    } else {
        if(end){
            window.location.href = "../Ending_Page/index.html";
            return;
        }
        if(x>=533 && x<=589 && y>=77 && y<=189){
            window.location.href = "../Ventilasi/index.html";
        } else if(x>=470 && x<=1150 && y>=50 && y<=228){
            window.location.href = "../Atap/index.html";
        } else if((x>=532 && x<=612 && y>=261 && y<=343) || (x>=802 && x<=882 && y>=261 && y<=343)){
            window.location.href = "../Jendela/index.html";
        } else if(x>=705 && x<=784 && y>=261 && y<=400){
            window.location.href = "../Pintu/index.html";
        } else if(x>=892 && x<=1080 && y>=228 && y<=400){
            window.location.href = "../Dinding_Garasi/index.html";
        } else if(x>=501 && x<=892 && y>=228 && y<=400){
            window.location.href = "../Dinding_Utama/index.html";
        } 
    }
})

export function selesai_puzzle(bagian) {
    daftarDialog.push(`Terima kasih banyak ya sudah mau repot-repot bantuin Fella ngecat ${bagian}! Kamu baik banget deh! Kamu bisa pilih bagian lain untuk lebih membantu Fella!!`)
    indeksDialog = daftarDialog.length - 1
}

window.selesai_puzzle = selesai_puzzle

let ada_yang_selesai = localStorage.getItem("jendela_finish") === "true" || localStorage.getItem("dinding_utama_finish") === "true" || localStorage.getItem("atap_finish") === "true" || localStorage.getItem("pintu_finish") === "true" || localStorage.getItem("garasi_finish") === "true" || localStorage.getItem("ventilasi_finish") === "true";

let end = localStorage.getItem("jendela_finish") === "true" && localStorage.getItem("dinding_utama_finish") === "true" && localStorage.getItem("atap_finish") === "true" && localStorage.getItem("pintu_finish") === "true" && localStorage.getItem("garasi_finish") === "true" && localStorage.getItem("ventilasi_finish") === "true";

let bagian_tertentu_selesai = localStorage.getItem("baru_selesai");
if(end){
    daftarDialog.push("YAAAY! Akhirnya seluruh rumah Fella selesai dicat! Rumahnya jadi indah banget! Terima kasih banyak!");
    indeksDialog = daftarDialog.length - 1;
    localStorage.removeItem("baru_selesai");
} else if(bagian_tertentu_selesai){
    selesai_puzzle(bagian_tertentu_selesai);
    localStorage.removeItem("baru_selesai")
} else if(ada_yang_selesai){
    indeksDialog = daftarDialog.length - 1;
}

mulaiDialog()