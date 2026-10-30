import grafLib from "../lib/graflib.js"
import matrixLib from "../lib/matriks.js"

const canvas = document.querySelector("#mycanvas")
const ctx = canvas.getContext("2d")
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

let lib = new grafLib(canvas, imageData)
let matrix = new matrixLib(canvas, imageData)

lib.lingkaran_polar(300,300,20,{r:1,g:1,b:1})

let koordinat_atap = [
    {x:521.561, y:137.6431},
    {x:628.7495, y:137.3232},
    {x:593.5, y:227.5},
    {x:472.2579, y:228.7622}
]

let batas_bawah = [
    {x:501.3229,y:401},
    {x:1010.3229,y:401},   
]

let frame_fellanya  = [
    {x:50,y:171},
    {x:50,y:400},
    {x:300,y:400},
    {x:300,y:171}
]
lib.polygon(koordinat_atap,1,1,1)
lib.polygon(batas_bawah,1,1,1)
lib.polygon(frame_fellanya ,1,1,1)

ctx.putImageData(imageData, 0, 0)

const daftarDialog = [
    "Halloo semua aku fellaa aku mau kenalan dlu dungg",
    "Bantu aku dong buat rumah, Soalnya rumahku yang kemarin roboh kena badai deras banget!",
    "Terima kasih banyak ya sudah mau bantuin Fella!"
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

function wrapText(context, text, maxW) {
    const words = text.split(' ')
    let lines = []
    let currentLine = words[0]

    for (let i = 1; i < words.length; i++) {
        let word = words[i]
        let width = context.measureText(currentLine + " " + word).width
        if (width < maxW) {
            currentLine += " " + word
        } else {
            lines.push(currentLine)
            currentLine = word
        }
    }
    lines.push(currentLine)
    return lines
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
    }
}

function mulaiDialog() {
    sedangNgetik = true
    indeksHuruf = 0
    ketikTeks()
}

let gradasi_putih = {r:222,g:225,b:255}
let gradasi_biru = {r:180, g:182, b:242}

// corner kiri atas
lib.kotak(124,422,{r:1,g:1,b:1})
lib.kotak(120,426,{r:1,g:1,b:1})

// corner kiri bawah
lib.kotak(120,502,{r:1,g:1,b:1})
lib.kotak(124,506,{r:1,g:1,b:1})

lib.kotak(120,498,gradasi_biru)
lib.kotak(124,502,gradasi_biru)
lib.kotak(120,498-4,gradasi_putih)
lib.kotak(124,502-4,gradasi_putih)

for (let i = 4; i<maxWidth+12; i+=4){
    // batas paling bawah
    lib.kotak(124+i,510,{r:1,g:1,b:1})
    lib.kotak(124+i,502,gradasi_putih)
    lib.kotak(124+i,506,gradasi_biru)
}
for (let i = 4; i<maxWidth+12; i+=4){
    // batas paling atas
    lib.kotak(124+i,418,{r:1,g:1,b:1})
}

lib.kotak(maxWidth+128+10,506,{r:1,g:1,b:1})
lib.kotak(maxWidth+128+14,502,{r:1,g:1,b:1})
lib.kotak(maxWidth+128+10,502,gradasi_biru)
lib.kotak(maxWidth+128+14,498,gradasi_biru)
lib.kotak(maxWidth+128+10,502-4,gradasi_putih)
lib.kotak(maxWidth+128+14,498-4,gradasi_putih)


lib.kotak(maxWidth+128+10,422,{r:1,g:1,b:1})
lib.kotak(maxWidth+128+14,426,{r:1,g:1,b:1})

// lib.kotak(maxWidth+128+18,490,{r:1,g:1,b:1})
// lib.kotak(maxWidth+128+18,494,{r:1,g:1,b:1})

for (let i =1 ; i<19; i++){
    lib.kotak(maxWidth+128+18,502-i*4,{r:1,g:1,b:1})
}

for (let i =1 ; i<19; i++){
    lib.kotak(116,502-i*4,{r:1,g:1,b:1})
}


canvas.addEventListener('click', () => {
    if (indeksDialog >= daftarDialog.length) return

    let kalimatSekarang = daftarDialog[indeksDialog]
    if (sedangNgetik) {
        clearTimeout(timerKetik)           
        indeksHuruf = kalimatSekarang.length 
        renderDialog()                     
        sedangNgetik = false              
    } 
    else {
        indeksDialog++
        if (indeksDialog < daftarDialog.length) {
            mulaiDialog()
        } else {
            ctx.putImageData(imageData, 0, 0) 
            console.log("Dialog selesai!")
        }
    }
})
mulaiDialog()
