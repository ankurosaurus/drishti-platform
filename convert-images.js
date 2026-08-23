const fs = require('fs');
const path = require('path');

const busPath = path.join(__dirname, 'frontend/src/assets/models/bus_model.jpg');
const carPath = path.join(__dirname, 'frontend/src/assets/models/car_model.jpg');

const busB64 = fs.readFileSync(busPath).toString('base64');
const carB64 = fs.readFileSync(carPath).toString('base64');

const content = `export const busModelImg = 'data:image/jpeg;base64,${busB64}';\nexport const carModelImg = 'data:image/jpeg;base64,${carB64}';\n`;

fs.writeFileSync(path.join(__dirname, 'frontend/src/assets/images.ts'), content);
console.log('Successfully generated inline Base64 data URIs in images.ts!');
