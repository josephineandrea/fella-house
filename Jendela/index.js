// Info info seputar map jendelaa:
// 1. Ukuran map nya 660 x 420 px
// 2. Jumlah kolom 22, jumlah baris 14
import grafLib from "../lib/graflib.js";
import matrixLib from "../lib/matriks.js";

let canvas_handler = document.querySelector("#mycanvas");
let context = canvas_handler.getContext("2d");
const imageData = context.getImageData(0, 0, canvas_handler.width, canvas_handler.height);

let lib = new grafLib(canvas_handler, imageData);
let matriks_lib = new matrixLib();

// Variabel untuk kebutuhan game (sisa cat) dan animasi request animation frame
let sisa_cat = 150;
let geser;
let masih_animasi = false;

// Koordinat map dinding utama
let koordinat_dinding = [
    {x:493, y:55},
    {x:1153, y:55},
    {x:1153, y:475},
    {x:493, y:475}
]

// Koordinat tombol restart
let tombol_restart = [
    {x:90, y:440},
    {x:450, y:440},
    {x:450, y:475},
    {x:90, y:475}
]

// Koordinat spons cat
let koordinat_spons = [
    {x:677, y:119},
    {x:699, y:119},
    {x:699, y:141},
    {x:677, y:141}
]

// Mengassign letak spons di dinding (ada di kolom 6 dan baris 2)
let letak_spons_kolom = 6;
let letak_spons_baris = 2;

// Penanda si spons terakhir berenti dimana pas jalan
let kolom_terakhir = 6;
let baris_terakhir = 2;

// Fungsi I (fungsi untuk text dan tombol tombol)
// Fungsi untuk text Pick a Color
function pick_color_text(){
    context.font = "bold 40px 'Baloo 2', sans-serif";
    context.fillStyle = "rgb(61, 38, 30)";
    context.textAlign = "center";
    context.fillText("Pick a Color!", 270, 65);
}

// Fungsi untuk text sisa cat
function sisa_cat_text(){
    context.font = "bold 20px 'Baloo 2', sans-serif";
    context.fillStyle = "rgb(61, 38, 30)";
    context.textAlign = "center";
    context.fillText(`Sisa Cat: ${sisa_cat}`, 270, 100);
}

// Fungsi untuk text restart
function restart_text(){
    context.font = "bold 20px 'Baloo 2', sans-serif";
    context.fillStyle = "white";
    context.textAlign = "center";
    context.fillText("RESTART", 270, 464);
}

// Fungsi untuk membuat tombol restart
function make_restart_button(){
    lib.polygon(tombol_restart,184,75,42);
    lib.floodFillStack(270,455,{r:0,g:0,b:0},{r:184,g:75,b:42});
    lib.polygon(tombol_restart,0,0,0);
}

// Fungsi II
// Fungsi untuk kotak pilih warna
let koleksi_warna = [
    {r:255, g:255, b:255}, //warna untuk wadah color pallete nya (putih)
    {r:235, g:223, b:199},
    {r:183, g:170, b:135},
    {r:154, g:136, b:112},
    {r:163, g:100, b:67},
    {r:135, g:73, b:50},
    {r:67, g:70, b:75},
    {r:104, g:58, b:43},
    {r:83, g:54, b:40},
    {r:78, g:51, b:42}
]

// Koordinat wadah color pallete nya
let pick_color_container = [
    {x:90, y:120},
    {x:450, y:120},
    {x:450, y:420},
    {x:90, y:420}
]

// Fungsi buat langsung ngebuat wadah dan warna nya sekaligus jadi hanya panggil
// fungsi ini udah terbuat wadah dan color pallete yang dapat dipilih warnanya buat cat
function color_container(){
    lib.polygon(pick_color_container,koleksi_warna[0].r,koleksi_warna[0].g,koleksi_warna[0].b);
    lib.floodFillStack(180, 360, {r:0, g:0, b:0}, koleksi_warna[0]);
    lib.polygon(pick_color_container,0,0,0);

    let y_lingkaran = 180;
    let index_warna = 1;
    for(let i=0;i<3;i+=1){
        for(let j=160;j<=380;j+=110){
            lib.lingkaran_polar(j,y_lingkaran,34,koleksi_warna[index_warna]);
            lib.floodFillStack(j,y_lingkaran,koleksi_warna[0],koleksi_warna[index_warna]);
            lib.lingkaran_polar(j,y_lingkaran,34,{r:0,g:0,b:0});
            index_warna += 1;
        }
        y_lingkaran += 90;
    }
}

// Fungsi III
// Fungsi untuk mengambil warna untuk mewarnai dinding
let warna_spons_cat = koleksi_warna[9];
canvas_handler.addEventListener("click",(vt)=>{
    let acuan_canvas = canvas_handler.getBoundingClientRect();
    let x = (vt.clientX - acuan_canvas.left)*(canvas_handler.width/acuan_canvas.width);
    let y = (vt.clientY - acuan_canvas.top)*(canvas_handler.height/acuan_canvas.height);

    if(x>=90 && x<=450 && y>=440 &&y<=475){
        restart_game();
        return;
    }

    if(masih_animasi){
        return;
    }

    if(x>=160-34 && x<=160+34){
        if(y>=180-34 && y<=180+34){
            warna_spons_cat = koleksi_warna[1];
        } else if(y>=180+90-34 && y<=180+90+34){
            warna_spons_cat = koleksi_warna[4];
        } else if(y>=180+(90*2)-34 && y<=180+(90*2)+34){
            warna_spons_cat = koleksi_warna[7];
        }
    } else if(x>=160+110-34 && x<=160+110+34){
        if(y>=180-34 && y<=180+34){
            warna_spons_cat = koleksi_warna[2];
        } else if(y>=180+90-34 && y<=180+90+34){
            warna_spons_cat = koleksi_warna[5];
        } else if(y>=180+(90*2)-34 && y<=180+(90*2)+34){
            warna_spons_cat = koleksi_warna[8];
        }
    } else if(x>=160+(110*2)-34 && x<=160+(110*2)+34){
        if(y>=180-34 && y<=180+34){
            warna_spons_cat = koleksi_warna[3];
        } else if(y>=180+90-34 && y<=180+90+34){
            warna_spons_cat = koleksi_warna[6];
        } else if(y>=180+(90*2)-34 && y<=180+(90*2)+34){
            warna_spons_cat = koleksi_warna[9];
        }
    }
    lib.sponge2(koordinat_spons[0].x, koordinat_spons[0].y, 22, warna_spons_cat);
    context.putImageData(lib.image_data, 0, 0);
    document.fonts.ready.then(()=>{
        pick_color_text();
        sisa_cat_text();
        restart_text();
    });
})

// Fungsi IV
// Fungsi untuk mewarnai array yang punya kode 1 (sebagai penghambat atau dinding mentok)
function gambar_penghambat_map() {
    for (let baris=0; baris<14; baris++) {
        for (let kolom=0; kolom<22; kolom++) {
            if (maze_map[baris][kolom] === 1 || maze_map[baris][kolom] === 3) {
                let x_px = 493+(kolom*30);
                let y_px = 55+(baris*30);
                if(maze_map[baris][kolom] === 1){
                    lib.lumut(x_px, y_px, {r:226,g:114,b:91}); 
                } else if(maze_map[baris][kolom] === 3){
                    lib.lumut(x_px, y_px, {r:145,g:175,b:195});
                }
            }
        }
    }
}

// Ini tempat menyimpan penanda kotak kotak di map udah di warna apa belum
// Kalau 0 = belum di warna
// Kalau 1 = ini tembok (jadi ga bisa dilewatin, mentok gitu)
// Kalau 3 = ini bukan tembok jadi sebenernya bisa dilewatin user cuma ga boleh karena ibarat nya itu kaca jadinya kalau dilewatin ibaratnya pecah dan game over
// Nanti akan ada angka 2 selama proses game nya = 2 artinya sudah diwarna
let maze_map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,0,0,0,0,0,0,1,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,1,1,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,1,1,1,1,1,1],
    [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
    [1,1,1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Fungsi V
// Fungsi untuk render ulang stage jendela utama
function make_game(){
    maze_map = [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,0,0,0,0,0,0,1,0,0,0,0,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],
        [1,1,1,1,1,1,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,1,1,1,1,1,1],
        [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,3,3,3,0,3,3,0,3,3,3,0,1,1,1,1,1],
        [1,1,1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];
    maze_map[2][6] = 2;
    color_container();
    make_restart_button();
    gambar_penghambat_map();
    lib.sponge2(koordinat_spons[0].x, koordinat_spons[0].y, 22, warna_spons_cat);
    lib.polygon(koordinat_dinding, 0, 0, 0);
    
    context.putImageData(imageData,0,0);
    
    document.fonts.ready.then(()=>{
        pick_color_text();
        sisa_cat_text();
        restart_text();
    });
}

// Fungsi VI
// Fungsi untuk merestart game
function restart_game(){
    cancelAnimationFrame(geser);
    sisa_cat = 150;
    masih_animasi = false;
    koordinat_spons = [
        {x:677, y:119},
        {x:699, y:119},
        {x:699, y:141},
        {x:677, y:141}
    ];

    letak_spons_baris = 2;
    letak_spons_kolom = 6;
    kolom_terakhir = 6;
    baris_terakhir = 2;
    lib.clearScreen(context,canvas_handler);
    make_game();
}

function cek_win(){
    let ada_angka_nol = false;
    for(let i=0;i<22;i++){
        for(let j=0;j<14;j++){
            if(maze_map[j][i] == 0){
                ada_angka_nol = true;
            }
        }
    }

    if(ada_angka_nol == false){
        cancelAnimationFrame(geser);
        masih_animasi = true;
        localStorage.setItem("jendela_finish","true");
        localStorage.setItem("warna_jendela",JSON.stringify(warna_spons_cat));
        localStorage.setItem("baru_selesai", "jendela");
        setTimeout(() => {
            alert("Yeay! Jendela berhasil dicat!");
            window.location.href = "../Main/index.html";
        }, 100);
    }
}

// Fungsi VII
// Fungsi untuk menggerakan spons
function translate_spons(arrow_key, x_akhir, y_akhir, target_kolom, target_baris){
    if(arrow_key == "kanan"){
        if(koordinat_spons[0].x >= x_akhir){
            cancelAnimationFrame(geser);
            letak_spons_kolom = target_kolom;
            masih_animasi = false;
            cek_win();
            return
        }
        let matriks_translasi = matriks_lib.create_translasi(10,0);
        koordinat_spons = matriks_lib.transform_points(koordinat_spons, matriks_translasi);

    } else if(arrow_key == "kiri"){
        if(koordinat_spons[0].x <= x_akhir){
            cancelAnimationFrame(geser);
            letak_spons_kolom = target_kolom;
            masih_animasi = false;
            cek_win();
            return
        }
        let matriks_translasi = matriks_lib.create_translasi(-10,0);
        koordinat_spons = matriks_lib.transform_points(koordinat_spons, matriks_translasi);

    } else if(arrow_key == "atas"){
        if(koordinat_spons[0].y <= y_akhir){
            cancelAnimationFrame(geser);
            letak_spons_baris = target_baris;
            masih_animasi = false;
            cek_win();
            return
        }
        let matriks_translasi = matriks_lib.create_translasi(0,-10);
        koordinat_spons = matriks_lib.transform_points(koordinat_spons, matriks_translasi);

    } else if(arrow_key == "bawah"){
        if(koordinat_spons[0].y >= y_akhir){
            cancelAnimationFrame(geser);
            letak_spons_baris = target_baris;
            masih_animasi = false;
            cek_win();
            return
        }
        let matriks_translasi = matriks_lib.create_translasi(0,10);
        koordinat_spons = matriks_lib.transform_points(koordinat_spons, matriks_translasi);
    }

    lib.clearScreen(context, canvas_handler);
    color_container();
    make_restart_button();
    gambar_penghambat_map();

    let kolom_skrg = Math.floor((koordinat_spons[0].x-493)/30);
    let baris_skrg = Math.floor((koordinat_spons[0].y-55)/30);

    if (maze_map[baris_skrg] && maze_map[baris_skrg][kolom_skrg] === 3) {
        cancelAnimationFrame(geser);
        masih_animasi = false;
        context.putImageData(lib.image_data,0,0);
        document.fonts.ready.then(()=>{
            pick_color_text();
            sisa_cat_text();
            restart_text();
        });

        setTimeout(() => {
            alert("Game Over! Kaca jendelanya terkena cat! Coba lagi.");
            restart_game();
        }, 50);
        return;
    }

    if (maze_map[baris_skrg] && maze_map[baris_skrg][kolom_skrg] !== 1 && maze_map[baris_skrg][kolom_skrg] !== 3) {
        if(kolom_skrg !== kolom_terakhir || baris_skrg !== baris_terakhir){
            if(maze_map[baris_skrg][kolom_skrg] === 0){
                maze_map[baris_skrg][kolom_skrg] = 2;
            }
            sisa_cat-=1;
            kolom_terakhir = kolom_skrg;
            baris_terakhir = baris_skrg;

            if(sisa_cat<=0){
                sisa_cat = 0;
                cancelAnimationFrame(geser);
                masih_animasi = false;
                context.putImageData(lib.image_data,0,0)
                document.fonts.ready.then(()=>{
                    pick_color_text();
                    sisa_cat_text();
                    restart_text();
                });
    
                setTimeout(()=>{
                    alert("Cat Habis! Silakan ulangi permainan.");
                    restart_game();
                }, 50);
                return;
            }
        }
    }

    for (let b=0; b<14; b++) {
        for (let k=0; k<22; k++) {
            if (maze_map[b][k] === 2) {
                lib.warna_kotak(493+(k*30), 55+(b*30), warna_spons_cat);
            }
        }
    }

    lib.sponge2(koordinat_spons[0].x, koordinat_spons[0].y, 22, warna_spons_cat);

    context.putImageData(lib.image_data,0,0);
    document.fonts.ready.then(()=>{
        pick_color_text();
        sisa_cat_text();
        restart_text();
    });

    geser = requestAnimationFrame(()=>translate_spons(arrow_key,x_akhir,y_akhir,target_kolom,target_baris));
}

document.addEventListener("keydown",(e)=>{
    if(masih_animasi == true){
        return;
    }
    let arah = "";
    if(e.key == "ArrowRight"){
        arah = "kanan";
    } else if(e.key == "ArrowLeft"){
        arah = "kiri";
    } else if(e.key == "ArrowUp"){
        arah = "atas";
    } else if(e.key == "ArrowDown"){
        arah = "bawah";
    }

    if (arah != ""){
        let hasil = lib.ubah_isi_array_map(arah, maze_map, letak_spons_kolom, letak_spons_baris);
        let target_x = 493+(hasil.target_kolom*30)+4;
        let target_y = 55+(hasil.target_baris*30)+4;
        masih_animasi = true;
        translate_spons(arah, target_x, target_y, hasil.target_kolom, hasil.target_baris);
    }
})

make_game();