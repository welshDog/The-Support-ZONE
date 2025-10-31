const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Create output directory if it doesn't exist
const outputDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Icon sizes to generate
const sizes = [16, 32, 48, 72, 96, 128, 144, 152, 192, 384, 512];
const lightColor = '#bf00ff';
const darkColor = '#4a148c';

// Function to generate SVG content
function generateSvg(size, color) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" rx="40" fill="${color}"/>
      <text x="100" y="120" font-family="Arial" font-size="120" font-weight="bold" text-anchor="middle" fill="white">H</text>
    </svg>
  `;
}

// Generate icons
sizes.forEach(size => {
  // Generate light version
  fs.writeFileSync(
    path.join(outputDir, `icon-${size}x${size}.svg`),
    generateSvg(size, lightColor)
  );
  
  // Generate dark version
  fs.writeFileSync(
    path.join(outputDir, `icon-${size}x${size}-dark.svg`),
    generateSvg(size, darkColor)
  );
  
  console.log(`Generated ${size}x${size} icons`);
});

// Create a simple favicon.ico
fs.writeFileSync(
  path.join(outputDir, '../favicon.ico'),
  Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAADnSURBVDiNY2AYYMDCxMTERGQ8A8P//wz/GZgYGBgYGBgYGJgYGBgYGBgYGBgYGBgYGBgYGBgYGP4zMDAwMDIxMTExMjAwMDMyMjAzMjIwMDEyMDAwMDD8Z2BgYGBkYGBgYGRgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGAAAGh1F8DpZ4hMAAAAASUVORK5CYII=')
);

console.log('Icons generated successfully!');
