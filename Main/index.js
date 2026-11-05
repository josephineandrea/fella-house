import grafLib from "../lib/graflib.js"
import matrixLib from "../lib/matriks.js"
import { gambar_fella, gerak_mulut } from "../Fella/index.js"
import { gambar_bubble_chat, wrapText } from "../Bg_BubbleChat/index.js"

// import { gambar_jendela } from "../Jendela/index.js"
// import { gambar_atap } from "../Atap/index.js"

const canvas = document.querySelector("#mycanvas")
const ctx = canvas.getContext("2d")
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
const lib = new grafLib(canvas, imageData)

gambar_fella(lib)
gambar_bubble_chat(lib)

ctx.putImageData(imageData, 0, 0)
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
    ctx.putImageData(imageData, 0, 0)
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
canvas.addEventListener('click', () => {
    if (indeksDialog >= daftarDialog.length - 1 && !sedangNgetik) {
        return
    }
    let kalimatSekarang = daftarDialog[indeksDialog]
    if (sedangNgetik) {
        clearTimeout(timerKetik)
        indeksHuruf = kalimatSekarang.length
        sedangNgetik = false
        tutup_mulut()
    } else {
        indeksDialog++
        if (indeksDialog < daftarDialog.length) {
            mulaiDialog()
        }
    }
})
export function selesai_puzzle() {
    daftarDialog.push("Terima kasih banyak ya sudah mau repot-repot bantuin Fella! Kamu baik banget deh!")
    indeksDialog = daftarDialog.length - 1
    mulaiDialog()
}
window.selesai_puzzle = selesai_puzzle
mulaiDialog()