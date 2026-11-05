// Valentino Hose - 2472026
// Modul Frame Bubble Chat

let gradasi_putih = {r:222, g:225, b:255}
let gradasi_biru = {r:180, g:182, b:242}
const maxWidth = 950

export function gambar_bubble_chat(lib) {
    // corner kiri atas
    lib.kotak(124, 422, {r:1, g:1, b:1})
    lib.kotak(120, 426, {r:1, g:1, b:1})

    // corner kiri bawah
    lib.kotak(120, 502, {r:1, g:1, b:1})
    lib.kotak(124, 506, {r:1, g:1, b:1})

    lib.kotak(120, 498, gradasi_biru)
    lib.kotak(124, 502, gradasi_biru)
    lib.kotak(120, 498-4, gradasi_putih)
    lib.kotak(124, 502-4, gradasi_putih)

    for (let i = 4; i < maxWidth + 12; i += 4) {
        // batas paling bawah
        lib.kotak(124 + i, 510, {r:1, g:1, b:1})
        lib.kotak(124 + i, 502, gradasi_putih)
        lib.kotak(124 + i, 506, gradasi_biru)
    }
    for (let i = 4; i < maxWidth + 12; i += 4) {
        // batas paling atas
        lib.kotak(124 + i, 418, {r:1, g:1, b:1})
    }

    lib.kotak(maxWidth + 128 + 10, 506, {r:1, g:1, b:1})
    lib.kotak(maxWidth + 128 + 14, 502, {r:1, g:1, b:1})
    lib.kotak(maxWidth + 128 + 10, 502, gradasi_biru)
    lib.kotak(maxWidth + 128 + 14, 498, gradasi_biru)
    lib.kotak(maxWidth + 128 + 10, 502-4, gradasi_putih)
    lib.kotak(maxWidth + 128 + 14, 498-4, gradasi_putih)

    lib.kotak(maxWidth + 128 + 10, 422, {r:1, g:1, b:1})
    lib.kotak(maxWidth + 128 + 14, 426, {r:1, g:1, b:1})

    for (let i = 1; i < 19; i++) {
        lib.kotak(maxWidth + 128 + 18, 502 - i * 4, {r:1, g:1, b:1})
    }

    for (let i = 1; i < 19; i++) {
        lib.kotak(116, 502 - i * 4, {r:1, g:1, b:1})
    }
}

export function wrapText(context, text, maxW) {
    const words = text.split(' ')
    let lines = []
    let currentLine = words[0] || ''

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
