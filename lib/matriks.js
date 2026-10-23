export default class Matrix {
    constructor(){}

    multiply(matA, matB){
        let result = [
            [0,0,0],
            [0,0,0],
            [0,0,0]
        ]
        console.log(matA)
        console.log(matB)
        for (let i=0;i<3;i++){
            for (let j=0;j<3; j++){
                for (let k=0;k<3;k++){
                    result[i][k] += matA[i][j] * matB[j][k]
                }
            }
        }
        return result;
    }

    transform_point(point,matT){
        let new_x = matT[0][0]*point.x + matT[0][1]*point.y + matT[0][2]*1;
        let new_y = matT[1][0]*point.x + matT[1][1]*point.y + matT[1][2]*1;
        return {x:new_x, y:new_y};
    }

    transform_points(points,matT){
        let result = [];
        for(let i=0;i<points.length;i++){
            let point_result;
            point_result = this.transform_point(points[i],matT);
            result.push(point_result);
        }
        return result;

    }
    
    create_identity(){
        return[
            [1,0,0],
            [0,1,0],
            [0,0,1]
        ];
    }

    create_translasi(tx, ty){
        return [
            [1,0,tx],
            [0,1,ty],
            [0,0,1]
        ];
    }

    create_scale(sx,sy){
        return [
            [sx,0,0],
            [0,sy,0],
            [0,0,1]
        ]
    }

    create_rotation(degree){
        return[
            [Math.cos(degree),-Math.sin(degree),0],
            [Math.sin(degree),Math.cos(degree),0],
            [0,0,1]
        ]
    }

    create_fixedp_rotation(xc,yc,degree){
        let m1 = this.create_translasi(-xc, -yc);
        let m2 = this.create_rotation(degree);
        let m3 = this.create_translasi(xc,yc);

        let result;
        result = this.multiply(m3,m2);
        result = this.multiply(result,m1);
        return result;
    }

    create_fixedp_scale(xc,yc,sx,sy){
        let m1 = this.create_translasi(-xc, -yc);
        let m2 = this.create_scale(sx,sy);
        let m3 = this.create_translasi(xc,yc);

        let result;
        result = this.multiply(m3,m2);
        result = this.multiply(result,m1);
        return result;
    }
}