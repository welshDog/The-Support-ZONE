const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Create output directory if it doesn't exist
const outputDir = path.join(__dirname, 'public', 'icons');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// SVG template for the favicon
const svgTemplate = (size, color = '#bf00ff') => `
  <svg width="${size}" height="${size}" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="200" rx="40" fill="${color}"/>
    <path d="M100 40L120 80L140 90L120 100L100 140L80 100L60 90L80 80L100 40Z" fill="white"/>
  </svg>
`;

// Generate favicon.ico
const icoSizes = [16, 32, 48];
const icoCanvas = createCanvas(48, 48);
const icoCtx = icoCanvas.getContext('2d');

// Create a simple favicon with the first letter
icoCtx.fillStyle = '#bf00ff';
icoCtx.fillRect(0, 0, 48, 48);
icoCtx.fillStyle = '#ffffff';
icoCtx.font = 'bold 32px Arial';
icoCtx.textAlign = 'center';
icoCtx.textBaseline = 'middle';
icoCtx.fillText('H', 24, 24);

// Save favicon.ico
const icoPath = path.join(outputDir, 'favicon.ico');
const icoStream = fs.createWriteStream(icoPath);
const icoCanvasStream = icoCanvas.createPNGStream();

// Convert PNG to ICO using a simple approach (for demo purposes)
const { execSync } = require('child_process');
try {
  // This requires ImageMagick to be installed
  execSync(`convert -background none -define icon:auto-resize=16,32,48 ${icoPath} ${icoPath}`);
} catch (e) {
  console.warn('Could not generate ICO file. Make sure ImageMagick is installed.');
  // Fallback: Just save as PNG
  fs.writeFileSync(path.join(outputDir, 'favicon-48x48.png'), icoCanvas.toBuffer());
}

// Generate other required icons
const sizes = [
  { name: 'apple-touch-icon', size: 180 },
  { name: 'icon-192x192', size: 192 },
  { name: 'icon-512x512', size: 512 },
  { name: 'icon-32x32', size: 32 },
  { name: 'icon-16x16', size: 16 },
];

sizes.forEach(({ name, size }) => {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Draw background
  ctx.fillStyle = '#bf00ff';
  ctx.fillRect(0, 0, size, size);
  
  // Draw a simple logo (H in a circle)
  ctx.fillStyle = '#ffffff';
  const fontSize = Math.floor(size * 0.6);
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H', size / 2, size / 2);
  
  // Save as PNG
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outputDir, `${name}.png`), buffer);
});

// Generate site.webmanifest
const manifest = {
  name: 'Hyperfocus Empire',
  short_name: 'Hyperfocus',
  description: 'Neurodivergent-friendly creator tools',
  start_url: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#bf00ff',
  icons: [
    {
      src: '/icons/icon-192x192.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any maskable'
    },
    {
      src: '/icons/icon-512x512.png',
      sizes: '512x512',
      type: 'image/png'
    }
  ]
};

fs.writeFileSync(
  path.join(outputDir, 'site.webmanifest'),
  JSON.stringify(manifest, null, 2)
);

console.log('Icons and manifest generated successfully!');
