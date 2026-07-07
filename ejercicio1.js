

const movimientos = [80000,30000,10000,-70000,-10000,-5000];

let total =0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    total += movimientos[i];
    if (movimientos[i] <= 0) {
        cantidadRetiros += movimientos[i];
    }
    
}
console.log("tus retiros son: ",cantidadRetiros);
console.log("el balance total es: ",total);