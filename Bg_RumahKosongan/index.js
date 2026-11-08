import grafLib from "../lib/graflib.js";
import matrixLib from "../lib/matriks.js";

export function make_house(lib, context){
    let batu_bata_1 = [
        {x:869, y:85},
        {x:920, y:85},
        {x:920, y:101},
        {x:869, y:101}
    ]

    let batu_bata_2 = [
        {x:768, y:75},
        {x:819, y:75},
        {x:819, y:91},
        {x:768, y:91}
    ]

    let batu_bata_3 = [
        {x:679, y:91},
        {x:730, y:91},
        {x:730, y:107},
        {x:679, y:107}
    ]

    let batu_bata_4 = [
        {x:640, y:155},
        {x:691, y:155},
        {x:691, y:171},
        {x:640, y:171}
    ]

    let batu_bata_5 = [
        {x:725, y:138},
        {x:776, y:138},
        {x:776, y:154},
        {x:725, y:154}
    ]

    let batu_bata_6 = [
        {x:820, y:134},
        {x:871, y:134},
        {x:871, y:150},
        {x:820, y:150}
    ]

    let batu_bata_7 = [
        {x:686, y:191},
        {x:737, y:191},
        {x:737, y:207},
        {x:686, y:207}
    ]

    let batu_bata_8 = [
        {x:790, y:193},
        {x:841, y:193},
        {x:841, y:209},
        {x:790, y:209}
    ]

    let batu_bata_9 = [
        {x:1029, y:96},
        {x:1080, y:96},
        {x:1080, y:112},
        {x:1029, y:112}
    ]

    let batu_bata_10 = [
        {x:1067, y:153},
        {x:1108, y:153},
        {x:1108, y:165},
        {x:1067, y:165}
    ]

    let koordinat_atap = [
        {x:473, y:228},
        {x:594, y:228},
        {x:628, y:138},
        {x:581, y:138},
        {x:581, y:189},
        {x:542, y:189},
        {x:542, y:138},
        {x:522, y:138}
    ]

    let koordinat_atap2 = [
        {x:594, y:228},
        {x:661, y:54},
        {x:1082, y:54},
        {x:1150, y:228},
        {x:1094, y:228},
        {x:985, y:80},
        {x:879, y:228}
    ]

    let koordinat_atap_segitiga = [
        {x:867, y:243},
        {x:884, y:243},
        {x:985, y:104},
        {x:1087, y:242},
        {x:1105, y:242},
        {x:985, y:80}
    ]

    let koordinat_ventilasi = [
        {x:542, y:103},
        {x:581, y:103},
        {x:581, y:189},
        {x:542, y:189}
    ]

    let koordinat_ventilasi_atas = [
        {x:533, y:77},
        {x:589, y:77},
        {x:589, y:103},
        {x:533, y:103}
    ]

    let koordinat_jendela_1 = [
        {x:542, y:261},
        {x:602, y:261},
        {x:602, y:336},
        {x:542, y:336}
    ]

    let koordinat_jendela_2 = [
        {x:812, y:261},
        {x:872, y:261},
        {x:872, y:336},
        {x:812, y:336}
    ]

    let koordinat_bawah_jendela_1 = [
        {x:532, y:343},
        {x:612, y:343},
        {x:612, y:336},
        {x:532, y:336}
    ]

    let koordinat_bawah_jendela_2 = [
        {x:802, y:343},
        {x:882, y:343},
        {x:882, y:336},
        {x:802, y:336}
    ]

    let koordinat_body_1 = [
        {x:501, y:228},
        {x:633, y:228},
        {x:633, y:400},
        {x:501, y:400}
    ]

    let koordinat_body_2 = [
        {x:633, y:400},
        {x:892, y:400},
        {x:892, y:230},
        {x:884, y:243},
        {x:867, y:243},
        {x:877, y:228},
        {x:633, y:228}
    ]

    let koordinat_body_3 = [
        {x:1112, y:400},
        {x:1080, y:400},
        {x:1080, y:230},
        {x:1087, y:242},
        {x:1105, y:242},
        {x:1094, y:228},
        {x:1112, y:228}
    ]

    let koordinat_garasi = [
        {x:892, y:232},
        {x:895, y:228},
        {x:1076, y:228},
        {x:1080, y:232},
        {x:1080, y:400},
        {x:892, y:400}
    ]

    let koordinat_gerbang_garasi = [
        {x:919, y:400},
        {x:1053, y:400},
        {x:1053, y:248},
        {x:919, y:248}
    ]

    let koordinat_pintu_garis_luar = [
        {x:705, y:261},
        {x:784, y:261},
        {x:784, y:400},
        {x:705, y:400}
    ]

    let koordinat_pintu_garis_dalam = [
        {x:720, y:277},
        {x:769, y:277},
        {x:769, y:400},
        {x:720, y:400}
    ]

    let kotak_bawah_rumah_1 = [
        {x:501, y:367},
        {x:633, y:367},
        {x:633, y:400},
        {x:501, y:400}
    ]

    let kotak_bawah_rumah_2 = [
        {x:633, y:367},
        {x:705, y:367},
        {x:705, y:400},
        {x:633, y:400}
    ]

    let kotak_bawah_rumah_3 = [
        {x:784, y:367},
        {x:892, y:367},
        {x:892, y:400},
        {x:784, y:400}
    ]

    let kotak_bawah_rumah_4 = [
        {x:1080, y:367},
        {x:1112, y:367},
        {x:1112, y:400},
        {x:1080, y:400}
    ]

    let koordinat_garis_jendela_1 = [
        {x:542, y:286},
        {x:602, y:286}
    ]

    let koordinat_garis_jendela_2 = [
        {x:542, y:311},
        {x:602, y:311}
    ]

    let koordinat_garis_jendela_3 = [
        {x:572, y:261},
        {x:572, y:336}
    ]

    let koordinat_garis_jendela_4 = [
        {x:812, y:286},
        {x:872, y:286}
    ]

    let koordinat_garis_jendela_5 = [
        {x:812, y:311},
        {x:872, y:311}
    ]

    let koordinat_garis_jendela_6 = [
        {x:842, y:261},
        {x:842, y:336}
    ]

    let koordinat_garis_garasi_1 = [
        {x:919, y:260},
        {x:1053, y:260}
    ]

    let koordinat_garis_garasi_2 = [
        {x:919, y:285},
        {x:1053, y:285}
    ]

    let koordinat_garis_garasi_3 = [
        {x:919, y:310},
        {x:1053, y:310}
    ]

    let koordinat_garis_garasi_4 = [
        {x:919, y:335},
        {x:1053, y:335}
    ]

    let koordinat_garis_garasi_5 = [
        {x:919, y:360},
        {x:1053, y:360}
    ]

    let koordinat_garis_garasi_6 = [
        {x:919, y:385},
        {x:1053, y:385}
    ]

    let koordinat_hiasan_lingkaran = [
        {x:985, y:182}
    ]

    lib.polygon(koordinat_atap,0,0,0);
    lib.polygon(koordinat_atap2,0,0,0);
    lib.polygon(koordinat_atap_segitiga,0,0,0);

    lib.polygon(koordinat_ventilasi,0,0,0);
    lib.polygon(koordinat_ventilasi_atas,0,0,0);

    lib.polygon(koordinat_jendela_1,0,0,0);
    lib.polygon(koordinat_jendela_2,0,0,0);

    lib.polygon(koordinat_body_1,0,0,0);
    lib.polygon(koordinat_body_2,0,0,0);
    lib.polygon(koordinat_body_3,0,0,0);
    lib.polygon(koordinat_garasi,0,0,0);
    lib.polygon(koordinat_gerbang_garasi,0,0,0);

    lib.polygon(koordinat_pintu_garis_luar,0,0,0);
    lib.polygon(koordinat_pintu_garis_dalam,0,0,0);
    lib.kotak(733, 330, {r:0, g:0, b:0});

    lib.polygon(kotak_bawah_rumah_1,0,0,0);
    lib.polygon(kotak_bawah_rumah_2,0,0,0);
    lib.polygon(kotak_bawah_rumah_3,0,0,0);
    lib.polygon(kotak_bawah_rumah_4,0,0,0);

    lib.polygon(koordinat_garis_jendela_1,0,0,0);
    lib.polygon(koordinat_garis_jendela_2,0,0,0);
    lib.polygon(koordinat_garis_jendela_3,0,0,0);
    lib.polygon(koordinat_garis_jendela_4,0,0,0);
    lib.polygon(koordinat_garis_jendela_5,0,0,0);
    lib.polygon(koordinat_garis_jendela_6,0,0,0);
    lib.polygon(koordinat_bawah_jendela_1,0,0,0);
    lib.polygon(koordinat_bawah_jendela_2,0,0,0);

    lib.polygon(koordinat_garis_garasi_1,0,0,0);
    lib.polygon(koordinat_garis_garasi_2,0,0,0);
    lib.polygon(koordinat_garis_garasi_3,0,0,0);
    lib.polygon(koordinat_garis_garasi_4,0,0,0);
    lib.polygon(koordinat_garis_garasi_5,0,0,0);
    lib.polygon(koordinat_garis_garasi_6,0,0,0);

    lib.lingkaran_polar(koordinat_hiasan_lingkaran[0].x,koordinat_hiasan_lingkaran[0].y,20,{r:0,g:0,b:0});

    lib.polygon(batu_bata_1,0,0,0);
    lib.polygon(batu_bata_2,0,0,0);
    lib.polygon(batu_bata_3,0,0,0);
    lib.polygon(batu_bata_4,0,0,0);
    lib.polygon(batu_bata_5,0,0,0);
    lib.polygon(batu_bata_6,0,0,0);
    lib.polygon(batu_bata_7,0,0,0);
    lib.polygon(batu_bata_8,0,0,0);
    lib.polygon(batu_bata_9,0,0,0);
    lib.polygon(batu_bata_10,0,0,0);

    context.putImageData(lib.image_data,0,0);
}