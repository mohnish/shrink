# Shrink
> Compress and optimize images from the command line

Shrink wraps [imagemin](https://github.com/imagemin/imagemin) to provide a simple CLI and Node.js API for compressing JPEGs, PNGs, GIFs, SVGs, and WebP images using best-in-class tools.

## Installation

```bash
npm i -g shrink
```

## CLI Usage

```bash
shrink <files...> [options]
```

### Options

| Flag | Description | Default |
|------|-------------|---------|
| `-o, --output <dir>` | Output directory | `shrunk` |
| `-t, --tool <name>` | Compression tool (see below) | `auto` |
| `-q, --quality <num>` | Quality 1–100 (lossy tools) | `85` |
| `-l, --level <num>` | Optimization level (lossless tools) | varies |

### Tools

| Name | Supports | Description |
|------|----------|-------------|
| `auto` | all | Pick best tool per file type |
| `mozjpeg` | `.jpg`, `.jpeg` | Mozilla's JPEG encoder — good quality/speed balance |
| `guetzli` | `.jpg`, `.jpeg` | Google's high-quality JPEG encoder (slow) |
| `pngquant` | `.png` | Lossy PNG compression |
| `optipng` | `.png` | Lossless PNG optimization |
| `webp` | `.jpg`, `.jpeg`, `.png` | Convert images to WebP format |
| `gifsicle` | `.gif` | GIF optimizer |
| `svgo` | `.svg` | SVG optimizer |

**Auto tool defaults:** `.jpg`/`.jpeg` → mozjpeg, `.png` → pngquant, `.gif` → gifsicle, `.svg` → svgo

### Examples

```bash
# Compress all JPEGs into shrunk/ (auto tool)
shrink *.jpg

# Specify output directory
shrink *.jpg -o compressed/

# Use pngquant at quality 80
shrink photo.png -t pngquant -q 80 -o out/

# Convert JPEGs and PNGs to WebP
shrink *.jpg *.png -t webp -o webp/

# Lossless PNG optimization at level 5
shrink *.png -t optipng -l 5
```

## Node.js API

```js
const shrink = require('shrink');

// Basic usage — auto tool, output to shrunk/
await shrink(['photo.jpg', 'banner.png'], 'output/');

// With options
await shrink(['photo.jpg'], 'output/', {
  tool: 'mozjpeg',
  quality: 75,
});

// Results
const results = await shrink(['*.png'], 'compressed/');
results.forEach(r => console.log(r.destinationPath));
```

### `shrink(patterns, outputDir, opts?)`

| Parameter | Type | Description |
|-----------|------|-------------|
| `patterns` | `string \| string[]` | File paths or globs |
| `outputDir` | `string` | Destination directory |
| `opts.tool` | `string` | Tool name or `'auto'` (default) |
| `opts.quality` | `number` | Quality 1–100 for lossy tools |
| `opts.level` | `number` | Optimization level for lossless tools |

Returns a `Promise<Array>` of imagemin result objects, each with a `destinationPath` property.

### Accessing tool metadata

```js
const { TOOLS, AUTO_MAP } = require('shrink');

console.log(TOOLS.mozjpeg.description); // "Mozilla's JPEG encoder..."
console.log(AUTO_MAP['.png']);          // "pngquant"
```

## Development

```bash
git clone https://github.com/mohnish/shrink.git
cd shrink
npm install
```

## Tests

```bash
npm test
```

## License

MIT © [Mohnish Thallavajhula](https://iam.mt)
