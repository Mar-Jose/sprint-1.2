import path from 'path';

// definir ruta de archivo de ejemplo
const filePath = './data/example.txt';

//obtener el directorio base 
const dirName = path.dirname(filePath);
console.log('Directorio base:', dirName);

//obtener nombre de archivo sin extensión
const baseName = path.basename(filePath,'.txt');
console.log('Nombre del archivo:', baseName);

//la extensión del archivo
const extName = path.extname(filePath);
console.log('Extensiones del archivo:', extName);

//crear una ruta unida
const newPath = path.join('/user', 'docs', 'newfile.txt');
console.log('Nueva ruta:', newPath);