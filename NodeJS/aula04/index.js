const fs = require('fs').promises;
const path = require('path');

async function readdir(rootDir) {
    rootDir = rootDir || path.resolve(__dirname);
    const files = await fs.readdir(rootDir);
    walk(files, rootDir);
}

async function walk(files, rootDir) {
    for (let file of files) {
        const filePath = path.resolve(rootDir, file);
        const stats = await fs.stat(filePath);

        if (/\.git/g.test(filePath)) continue;
        if (/node_modules/g.test(filePath)) continue;


        if (stats.isDirectory()) {
            readdir(filePath);
            continue;
        } 

        if (!/\.css/g.test(filePath)) continue;
        console.log(filePath);


            // console.log(file, stats.isDirectory());
    }
}

readdir('/Users/FAMILY MALUTO/Desktop/JS-completo/');
