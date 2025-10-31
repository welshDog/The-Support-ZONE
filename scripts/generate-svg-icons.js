const fs = require('fs');
const path = require('path');

// Create output directory if it doesn't exist
const outputDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log(`Created directory: ${outputDir}`);
}

// Icon sizes to generate
const sizes = [16, 32, 48, 72, 96, 128, 144, 152, 192, 384, 512];
const lightColor = '#bf00ff';
const darkColor = '#4a148c';

// Function to generate SVG content
function generateSvg(size, color) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" rx="40" fill="${color}" />
  <text x="50%" y="50%" font-family="Arial" font-size="80" text-anchor="middle" dy=".3em" fill="white">HZ</text>
</svg>`;
}

// Generate icons
try {
  sizes.forEach(size => {
    // Generate light version
    const lightSvg = generateSvg(size, lightColor);
    const lightPath = path.join(outputDir, `icon-${size}x${size}.svg`);
    fs.writeFileSync(lightPath, lightSvg);
    console.log(`Generated: ${lightPath}`);
    
    // Generate dark version
    const darkSvg = generateSvg(size, darkColor);
    const darkPath = path.join(outputDir, `icon-${size}x${size}-dark.svg`);
    fs.writeFileSync(darkPath, darkSvg);
    console.log(`Generated: ${darkPath}`);
  });
  
  // Create manifest file
  const manifest = {
    name: "Hyperfocus Zone Icons",
    icons: sizes.map(size => ({
      src: `icons/icon-${size}x${size}.svg`,
      sizes: `${size}x${size}`,
      type: "image/svg+xml",
      purpose: "any maskable"
    }))
  };
  
  fs.writeFileSync(
    path.join(outputDir, '..', 'manifest.json'),
    JSON.stringify(manifest, null, 2)
  );
  
  console.log('\n✅ Icons generated successfully!');
  
  // Create a simple favicon.ico
  fs.writeFileSync(
    path.join(outputDir, '../favicon.ico'),
    Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAADnSURBVDiNY2AYYMDCxMTERGQ8A8P//wz/GZgYGBgYGBgYGJgYGBgYGBgYGBgYGBgYGBgYGBgYGP4zMDAwMDIxMTExMjAwMDMyMjAzMjIwMDEyKDAwMDD8Z2BgYGBkYGBgYGRgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGAAAGh1F8DpZ4hMAAAAASUVORK5CYII=')
  );
  
  console.log('✅ Favicon generated successfully!');
} catch (error) {
  console.error('\n❌ Error generating icons:', error.message);
  process.exit(1);
}
