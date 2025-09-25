import { EventEmitter } from "events";

//Crear una instancia de EventEmitter
const emisor = new EventEmitter();

//Definir un evento personalizado
emisor.on('saludo', (nombre) => {
    console.log('¡Hola, ${María}!');
});

//Emitir el evento del 'saludo'
emisor.emit('saludo','Mundo');