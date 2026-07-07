const pinCorrecto = 5577; 
let intentos = 0;        
let pinUsuario;          
let ingresoExitoso = false; 

console.log("Bienvenido: Igrese el PIN ");


while (intentos < 3 && !ingresoExitoso) {
    
    pinUsuario = Number(prompt(`Intento ${intentos + 1}/3 - Ingrese su PIN: `));

    if (pinUsuario === pinCorrecto) {
        console.log("¡PIN correcto!");
        ingresoExitoso = true; 
    } else {
        console.log(" Incorrecto, intentelo de nuevo.");
        intentos++; 
    }
}

if (ingresoExitoso) {
    console.log("¡Bienvenido!!!");
} else {
    console.log("Se han agotado los 3 intentos. Cuenta bloqueada.");
}