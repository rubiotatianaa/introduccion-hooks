export function generarToken(){
    return Math.random().toString(36) + Math.random().toString(36) +
    Math.random().toString(36) + Math.random().toString(36) +
    Math.random().toString(36) + Math.random().toString(36);

}

//* Math.random() -> genera un numero random entre 0 y 1
// con máximo 16 dígitos decimales
// Ej: 0.1234567890123456
