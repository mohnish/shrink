const TOOLS = {
  guetzli: {
    description: "Google's high-quality JPEG encoder (slow)",
    types: ['.jpg', '.jpeg'],
    plugin: (opts) => require('imagemin-guetzli')({ quality: opts.quality || 85 }),
  },
  mozjpeg: {
    description: "Mozilla's JPEG encoder — good quality/speed balance",
    types: ['.jpg', '.jpeg'],
    plugin: (opts) => require('imagemin-mozjpeg')({ quality: opts.quality || 85 }),
  },
  pngquant: {
    description: 'Lossy PNG compression',
    types: ['.png'],
    plugin: (opts) => {
      const q = opts.quality || 85;
      return require('imagemin-pngquant')({ quality: [q / 100 - 0.1, q / 100] });
    },
  },
  optipng: {
    description: 'Lossless PNG optimization',
    types: ['.png'],
    plugin: (opts) => require('imagemin-optipng')({ optimizationLevel: opts.level || 3 }),
  },
  webp: {
    description: 'Convert images to WebP format',
    types: ['.jpg', '.jpeg', '.png'],
    plugin: (opts) => require('imagemin-webp')({ quality: opts.quality || 85 }),
  },
  gifsicle: {
    description: 'GIF optimizer',
    types: ['.gif'],
    plugin: (opts) => require('imagemin-gifsicle')({ optimizationLevel: opts.level || 2 }),
  },
  svgo: {
    description: 'SVG optimizer',
    types: ['.svg'],
    plugin: () => require('imagemin-svgo')(),
  },
};

const AUTO_MAP = {
  '.jpg': 'mozjpeg',
  '.jpeg': 'mozjpeg',
  '.png': 'pngquant',
  '.gif': 'gifsicle',
  '.svg': 'svgo',
  '.webp': 'webp',
};

module.exports = { TOOLS, AUTO_MAP };
