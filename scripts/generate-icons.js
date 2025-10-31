const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Create output directory if it doesn't exist
const outputDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate different icon sizes
const sizes = [16, 32, 48, 72, 96, 128, 144, 152, 192, 384, 512];
const colors = {
  light: '#bf00ff',
  dark: '#4a148c'
};

// Function to generate a single icon
function generateIcon(size, color) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Draw background
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, size, size);
  
  // Draw a simple 'H' in the center
  ctx.fillStyle = '#ffffff';
  const fontSize = Math.floor(size * 0.6);
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H', size / 2, size / 2);
  
  return canvas;
}

// Generate all icons
sizes.forEach(size => {
  // Generate light version
  const lightCanvas = generateIcon(size, colors.light);
  fs.writeFileSync(
    path.join(outputDir, `icon-${size}x${size}.png`),
    lightCanvas.toBuffer('image/png')
  );
  
  // Generate dark version
  const darkCanvas = generateIcon(size, colors.dark);
  fs.writeFileSync(
    path.join(outputDir, `icon-${size}x${size}-dark.png`),
    darkCanvas.toBuffer('image/png')
  );
});

// Generate favicon.ico (using 32x32 as favicon)
const faviconCanvas = generateIcon(32, colors.light);
fs.writeFileSync(
  path.join(outputDir, '../favicon.ico'),
  faviconCanvas.toBuffer('image/x-icon')
);

console.log('Icons generated successfully!');
