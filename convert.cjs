const sharp = require('sharp');
const fs = require('fs');
const path = './public/images/products';
const files = fs.readdirSync(path);

async function convert() {
  for (const file of files) {
    if (file.endsWith('.png')) {
      await sharp(path + '/' + file)
        .toFormat('avif')
        .toFile(path + '/' + file.replace('.png', '.avif'));
      console.log('Converted ' + file);
    }
  }
}

convert();
