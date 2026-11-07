export default class graflib {
    constructor(canvas, image_data){
        this.canvas_width = canvas.width;
        this.image_data = image_data;
    }

    gambar_titik(x, y, color) {
        let index = 4*(x+(y* this.canvas_width));
        this.image_data.data[index] = color.r;
        this.image_data.data[index+1] = color.g;
        this.image_data.data[index+2]= color.b;
        this.image_data.data[index+3]= 255;
    }

    dda_line(x1, y1, x2, y2, color){
        let dx = Math.abs(x2-x1);
        let dy = Math.abs(y2-y1);
        let m = dy/dx;
        let plotx, ploty;
        if(dx >= dy){
            if(x2 <= x1){
                let y = y1;
                for(let i = x1; i>=x2; i--){
                    plotx = i
                    if(i==x1){
                        ploty = y
                    } else{
                        if(y2 > y1){
                            y += m
                        } else {
                            y -= m
                        }
                        ploty = y;
                    }
                    this.gambar_titik(Math.round(plotx), Math.round(ploty), color)
                }
            } else {
                let y = y1;
                for(let i = x1; i<=x2; i++){
                    plotx = i
                    if(i==x1){
                        ploty = y
                    } else{
                        if(y2 > y1){
                            y += m
                        } else {
                            y -= m
                        }
                        ploty = y;
                    }
                    this.gambar_titik(Math.round(plotx), Math.round(ploty), color)
                }
            }
        } else {
            if(y2 <= y1){
                let x = x1;
                for(let i = y1; i>=y2; i--){
                    ploty = i
                    if(i==y1){
                        plotx = x
                    } else{
                        if(x2 > x1){
                            x += (dx/Math.abs(dy))
                        } else {
                            x -= (dx/Math.abs(dy))
                        }
                        plotx = x;
                    }
                    this.gambar_titik(Math.round(plotx), Math.round(ploty), color)
                }
            } else {
                let x = x1;
                for(let i = y1; i<=y2; i++){
                    ploty = i
                    if(i==y1){
                        plotx = x
                    } else{
                        if(x2 > x1){
                            x += (dx/Math.abs(dy))
                        } else {
                            x -= (dx/Math.abs(dy))
                        }
                        plotx = x;
                    }
                    this.gambar_titik(Math.round(plotx), Math.round(ploty), color)
                }
            }
        }
    }

    kotak(x, y,color){
        for (let i=x-2; i<x+2; i++){
            for (let j=y-2; j<y+2; j++){
                this.gambar_titik(i, j, color)
            }
        }
    }

    kotak_dari_nol_nol(x,y){
        for (let i=x; i<=x+645; i+=30){
            for (let j=y; j<=y+400;j+=30){
                let koordinat_kotak = [
                    {x:i, y:j},
                    {x:i+30, y:j},
                    {x:i+30, y:j+30},
                    {x:i, y:j+30}
                ]
                this.polygon(koordinat_kotak,0,0,0);
            }
        }
    }

    ubah_isi_array_map(arah_arrow_key, maze_map, kolom_spons, baris_spons){
        let koordinat_awal_x = kolom_spons*30;
        let koordinat_awal_y = baris_spons*30;
        let koordinat_awal = {x1:koordinat_awal_x, y1:koordinat_awal_y};

        if(arah_arrow_key == "kanan"){
            kolom_spons += 1;

            while(maze_map[baris_spons][kolom_spons] != 1){
                kolom_spons += 1;
            }
            kolom_spons -= 1;

        } else if (arah_arrow_key == "kiri"){
            kolom_spons -= 1;

            while(maze_map[baris_spons][kolom_spons] != 1){
                kolom_spons -= 1;
            }
            kolom_spons += 1;

        } else if (arah_arrow_key == "atas"){
            baris_spons -= 1;

            while(maze_map[baris_spons][kolom_spons] != 1){
                baris_spons -= 1;
            }
            baris_spons += 1;

        } else if (arah_arrow_key == "bawah"){
            baris_spons += 1;

            while(maze_map[baris_spons][kolom_spons] != 1){
                baris_spons += 1;
            }
            baris_spons -= 1; 
        }
        return {awal:koordinat_awal, target_kolom:kolom_spons, target_baris:baris_spons};
    }

    warna_kotak(x,y,color,width=30,height=30){
        for(let i=x;i<x+width;i++){
            for(let j=y;j<y+height;j++){
                this.gambar_titik(i,j,color);
            }
        }
    }

    lumut(x,y,color){
        for(let i=x;i<x+30;i++){
            for(let j=y;j<y+30;j++){
                this.gambar_titik(i,j,color);
            }
        }
        // this.lingkaran_polar(x+9,y+9,2,{r:198,g:230,b:21})
        // this.floodFillStack(x+9,y+9,color, {r:198,g:230,b:21})
        // this.lingkaran_polar(x+20,y+18,4,{r:198,g:230,b:21})
        // this.floodFillStack(x+20,y+18,color, {r:198,g:230,b:21})
    }

    cardiod(xc, yc, r, color){
        for (let teta = 0; teta <= 2*Math.PI; teta += 0.001){
            x = xc + (r+r*sin(teta)*cos(teta));
            y = yc + (r+r*sin(teta)*sin(teta));
            this.gambar_titik(Math.round(x), Math.round(y), color);
        }
    }
    
    elips_polar(xc, yc, rx, ry, color){
        for (let teta = 0; teta <= 2*Math.PI; teta += 0.001){
            x = xc + rx * Math.cos(teta);
            y = yc + ry * Math.sin(teta);
            this.gambar_titik(Math.round(x), Math.round(y), color);
        }
    }
    
    lingkaran_polar(xc, yc, r, color){
        for (let teta = 0; teta <= 2*Math.PI; teta += 0.001){
            let x = xc + r * Math.cos(teta);
            let y = yc + r * Math.sin(teta);
            this.gambar_titik(Math.round(x), Math.round(y), color);
        }
    }
    
    gbr_lingkaran(xc, yc, r, color) {
        for (let x = xc-r; x <= xc+r; x++) {
            var y = yc + Math.sqrt(Math.pow(r, 2) - Math.pow(x-xc, 2));
            this.gambar_titik(Math.round(x),Math.round(y),color);
    
            var y = yc - Math.sqrt(Math.pow(r, 2) - Math.pow(x-xc, 2));
            this.gambar_titik(Math.round(x),Math.round(y),color);
        }
    
        for (let x = xc-r; x <= xc+r; x++) {
            var y = yc + Math.sqrt(Math.pow(r, 2) - Math.pow(x-xc, 2));
            this.gambar_titik(Math.round(y),Math.round(x),color);
    
            var y = yc - Math.sqrt(Math.pow(r, 2) - Math.pow(x-xc, 2));
            this.gambar_titik(Math.round(y),Math.round(x),color);
        }
    }
    
    polyLine(point_array, r, g, b){
        var point = point_array[0];
    
        this.dda_line(point.x, point.y, 150, 100, {r:255, g:0, b:0});
    
        for (var i=1; i<point_array.length; i++) {
            var point_2 = point_array[i];
    
            this.dda_line(point.x, point.y, point_2.x, point_2.y, {r:r,g:g,b:b});
            point = point_2;
        }
    }
    
    polygon(point_array, r,g,b){
        var point = point_array[0];
    
        for (var i=1;i<point_array.length;i++) {
            var point_2 = point_array[i];
    
            this.dda_line(point.x, point.y, point_2.x, point_2.y, {r:r,g:g,b:b});
            point = point_2;
        }
        this.dda_line(point.x, point.y, point_array[0].x, point_array[0].y, {r:r,g:g,b:b});
    }
    
    floodFillNaive(x, y, toFlood, color){
        var index = 4 * (x + y * this.canvas_width);
        var r1 = this.imageData.data[index];
        var g1 = this.imageData.data[index+1];
        var b1 = this.imageData.data[index+2];
    
        if(r1 == toFlood.r && g1 == toFlood.g && b1 == toFlood.b){
            this.imageData.data[index] = color.r;
            this.imageData.data[index+1] = color.g;
            this.imageData.data[index+2] = color.b;
            this.imageData.data[index+3] = 255;
    
            floodFillNaive(x+1, y, toFlood, color);
            floodFillNaive(x, y+1, toFlood, color);
            floodFillNaive(x-1, y, toFlood, color);
            floodFillNaive(x, y-1, toFlood, color);
        }
    }
    
    floodFillStack(x0, y0, toFlood, color){
        // cegah infinite loop kalau warna target sama dengan warna isi
        if(toFlood.r == color.r && toFlood.g == color.g && toFlood.b == color.b) return;

        var canvas_height = this.image_data.height;
        var tumpukan = [];
        tumpukan.push({x: x0, y:y0});
        while(tumpukan.length >0){
            var titik_skrg = tumpukan.pop();
            // cegah keluar batas canvas
            if(titik_skrg.x < 0 || titik_skrg.y < 0 || titik_skrg.x >= this.canvas_width || titik_skrg.y >= canvas_height) continue;
            var index_skrg = 4 * (titik_skrg.x + titik_skrg.y *this.canvas_width);
    
            var r1 = this.image_data.data[index_skrg];
            var g1 = this.image_data.data[index_skrg+1];
            var b1 = this.image_data.data[index_skrg+2];
    
            if(r1 == toFlood.r && g1 == toFlood.g && b1 == toFlood.b){
                this.image_data.data[index_skrg] = color.r;
                this.image_data.data[index_skrg+1] = color.g;
                this.image_data.data[index_skrg+2] = color.b;
                this.image_data.data[index_skrg+3] = 255;
        
                tumpukan.push({x: titik_skrg.x+1, y: titik_skrg.y})
                tumpukan.push({x: titik_skrg.x-1, y: titik_skrg.y})
                tumpukan.push({x: titik_skrg.x, y: titik_skrg.y+1})
                tumpukan.push({x: titik_skrg.x, y: titik_skrg.y-1})
            }
        }
    }

    translate(point, translation){
        return {
            x: point.x + translation.x,
            y:point.y + translation.y
        }
    }

    translate_multiple(points, translation){
        let results = [];
        for(let i=0; i<points.length;i++){
            results.push(this.translate(points[i], translation))
        }
        return results;
    }

    rotation(points, sudut){
        return {
            x: points.x * Math.cos(sudut) - points.y * Math.sin(sudut),
            y: points.x * Math.sin(sudut) + points.y * Math.cos(sudut)
        }
    }

    scale(points, s){
        return {
            x: points.x * s.x,
            y:points.y * s.y
        }
    }

    rotation_fp(points, anchor_point, sudut){
        let point_1 = this.translate(points, {x:-anchor_point.x, y:-anchor_point.y});
        let point_2 = this.rotation(point_1, sudut);
        let point_3 = this.translate(point_2, {x:anchor_point.x, y:anchor_point.y});

        return point_3;
    }

    scale_fp(points, anchor_point, s){
        let point_1 = this.translate(points, {x:-anchor_point.x, y:-anchor_point.y});
        let point_2 = this.scale(point_1, s);
        let point_3 = this.translate(point_2, {x:anchor_point.x, y:anchor_point.y});

        return point_3;
    }

    rotation_multiple(points, anchor_point, sudut){
        let results = []
        for(let i=0;i<points.length;i++){
            let new_point = this.rotation_fp(points[i], anchor_point, sudut);
            results.push(new_point);
        }
        return results;
    }

    clearScreen(context, canvas_handler){
        context.clearRect(0,0,canvas_handler.width,canvas_handler.height);
        this.image_data = context.getImageData(0,0,canvas_handler.width,canvas_handler.height);
    }

    // gambar sponge (ukuran tetap), dataframe = {x, y} posisi kiri-atas
    sponge(dataframe, innerColor, outlineColor){
        const x = Math.round(dataframe.x);
        const y = Math.round(dataframe.y);
        const w = 90;
        const h = 90;
        const ukuran = Math.min(w, h);

        // warna lubang, turunan dari innerColor
        const holeColor   = { r: Math.round(innerColor.r*0.65), g: Math.round(innerColor.g*0.65), b: Math.round(innerColor.b*0.65) }; // isi lubang

        // warna pixel asli (sebelum diwarnai) sebagai target flood fill
        const cxBadan = x + Math.floor(w/2), cyBadan = y + Math.floor(h/2);
        const idx = 4 * (cxBadan + cyBadan * this.canvas_width);
        const warnaAwal = { r: this.image_data.data[idx], g: this.image_data.data[idx+1], b: this.image_data.data[idx+2] };

        // 1. Kotak luar (polygon), dibuat 2px supaya outline lebih tegas
        for(let t = 0; t < 2; t++){
            const kotak = [
                {x: x + t,     y: y + t},
                {x: x + w - t, y: y + t},
                {x: x + w - t, y: y + h - t},
                {x: x + t,     y: y + h - t}
            ];
            this.polygon(kotak, outlineColor.r, outlineColor.g, outlineColor.b);
        }
        // isi badan sponge
        this.floodFillStack(cxBadan, cyBadan, warnaAwal, innerColor);

        // 2. Area aman untuk lubang (margin dari tepi sponge)
        const inset = Math.max(4, Math.round(ukuran * 0.08));
        const ix = x + inset, iy = y + inset;
        const iw = w - 2*inset, ih = h - 2*inset;

        // 3. Lubang-lubang sponge (lingkaran_polar), posisi & radius relatif terhadap ukuran
        const lubang = [
            {fx: 0.50, fy: 0.22, fr: 0.10},
            {fx: 0.82, fy: 0.30, fr: 0.07},
            {fx: 0.12, fy: 0.14, fr: 0.04},
            {fx: 0.33, fy: 0.32, fr: 0.03},
            {fx: 0.76, fy: 0.10, fr: 0.03},
            {fx: 0.24, fy: 0.58, fr: 0.05},
            {fx: 0.62, fy: 0.66, fr: 0.08},
            {fx: 0.88, fy: 0.78, fr: 0.04},
            {fx: 0.42, fy: 0.86, fr: 0.035},
            {fx: 0.10, fy: 0.84, fr: 0.06},
            {fx: 0.45, fy: 0.55, fr: 0.025}
        ];

        for(const l of lubang){
            const r = Math.max(2, Math.round(l.fr * ukuran));
            // jaga lubang tetap di dalam area aman
            let cx = ix + l.fx * iw;
            let cy = iy + l.fy * ih;
            cx = Math.round(Math.max(ix + r + 2, Math.min(ix + iw - r - 2, cx)));
            cy = Math.round(Math.max(iy + r + 2, Math.min(iy + ih - r - 2, cy)));

            this.lingkaran_polar(cx, cy, r, outlineColor);
            this.floodFillStack(cx, cy, innerColor, holeColor);
        }
    }

    sponge2(x,y,size,warna){
        let koordinat_sponge = [
            {x:x, y:y},
            {x:x+size, y:y},
            {x:x+size, y:y+size},
            {x:x, y:y+size}
        ]

        this.polygon(koordinat_sponge, warna.r, warna.g, warna.b);
        this.floodFillStack(Math.round(x)+2, Math.round(y)+2, {r:0,g:0,b:0}, warna);
        this.polygon(koordinat_sponge,0,0,0);

        let warna_detail_sponge = {r:Math.round(warna.r*0.7),g:Math.round(warna.g*0.7),b:Math.round(warna.b*0.7)}

        this.lingkaran_polar(Math.round(x+size*0.3),Math.round(y+size*0.35),2,warna_detail_sponge);
        this.lingkaran_polar(Math.round(x+size*0.7),Math.round(y+size*0.3),3,warna_detail_sponge);
        this.lingkaran_polar(Math.round(x+size*0.45),Math.round(y+size*0.7),2,warna_detail_sponge);
        this.floodFillStack(Math.round(x+size*0.3),Math.round(y+size*0.35),warna,warna_detail_sponge);
        this.floodFillStack(Math.round(x+size*0.7),Math.round(y+size*0.3),warna,warna_detail_sponge);
        this.floodFillStack(Math.round(x+size*0.45),Math.round(y+size*0.7),warna,warna_detail_sponge);
    }
}