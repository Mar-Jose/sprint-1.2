import http from "http";

//crear un servidor HTTP básico
const server = http.createServer((req, res) => {
    res.statusCode=200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('¡Hola, Mundo!');
});

// Configurar la solucioón para que escuche en el puerto 3000
server.listen(3000, '127.0.0.1', () => {
    console.log('Servidor de María J. corriendo en http://127.0.0.1:3000/');
});