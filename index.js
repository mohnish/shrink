#!/usr/bin/env node
const shrink = require('./lib/shrink');

if (require.main === module) {
  const program = require('commander');
  const { TOOLS } = require('./lib/tools');

  const toolList = Object.entries(TOOLS)
    .map(([name, t]) => `  ${name.padEnd(12)} ${t.description}`)
    .join('\n');

  program
    .version('0.0.5')
    .description('Shrink image sizes using multiple compression tools')
    .arguments('<files...>')
    .option('-o, --output <dir>', 'Output directory', 'shrunk')
    .option(
      '-t, --tool <name>',
      `Compression tool (default: auto)\n\n  auto         Pick best tool per file type\n${toolList}\n`
    )
    .option('-q, --quality <num>', 'Quality 1–100 (for lossy tools)', parseInt)
    .option('-l, --level <num>', 'Optimization level (for lossless tools)', parseInt)
    .on('--help', () => {
      console.log('\nExamples:');
      console.log('  $ shrink *.jpg -o compressed/');
      console.log('  $ shrink photo.png -t pngquant -q 80 -o out/');
      console.log('  $ shrink *.jpg *.png -t webp -o webp/');
    })
    .action((files, options) => {
      shrink(files, options.output, {
        tool: options.tool || 'auto',
        quality: options.quality,
        level: options.level,
      })
        .then((results) => {
          results.forEach((r) => console.log('Compressed:', r.destinationPath));
          console.log(`\nDone — ${results.length} file(s) written to ${options.output}/`);
        })
        .catch((err) => {
          console.error('Error:', err.message);
          process.exit(1);
        });
    });

  program.parse(process.argv);

  if (!process.argv.slice(2).length) {
    program.help();
  }
}

module.exports = shrink;
