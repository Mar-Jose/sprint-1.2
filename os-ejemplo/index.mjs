import os from 'os';

//Obtener la arquitectura del sistema
console.log('Arquitectura:', os.arch());

//Obtener el tipo de sistema operativo
console.log('Plataforma:', os.platform());

//Cantidad total de memoria
console.log('memoria total:', os.totalmem());

//memoria libre
console.log('Memoria libre:', os.freemem());

//información de la CPU
console.log("Información de la CPU:", os.cpus());