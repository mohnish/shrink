const path = require('path');
const imagemin = require('imagemin');
const { TOOLS, AUTO_MAP } = require('./tools');

function resolvePlugin(tool, ext, opts) {
  if (tool === 'auto') {
    const name = AUTO_MAP[ext.toLowerCase()];
    if (!name) throw new Error(`No auto tool available for ${ext} files`);
    return TOOLS[name].plugin(opts);
  }
  if (!TOOLS[tool]) throw new Error(`Unknown tool: "${tool}". Available: ${Object.keys(TOOLS).join(', ')}`);
  if (!TOOLS[tool].types.includes(ext.toLowerCase())) {
    throw new Error(`Tool "${tool}" does not support ${ext} files`);
  }
  return TOOLS[tool].plugin(opts);
}

function groupByExt(patterns) {
  const groups = {};
  for (const p of patterns) {
    const ext = path.extname(p);
    if (!groups[ext]) groups[ext] = [];
    groups[ext].push(p);
  }
  return groups;
}

async function shrink(patterns, outputDir, opts = {}) {
  const tool = opts.tool || 'auto';
  const inputs = Array.isArray(patterns) ? patterns : [patterns];
  const dest = outputDir || 'shrunk';

  if (tool === 'auto') {
    // Group globs by extension so each group gets the right plugin
    const groups = groupByExt(inputs);
    const results = await Promise.all(
      Object.entries(groups).map(([ext, group]) => {
        let plugin;
        try {
          plugin = resolvePlugin('auto', ext, opts);
        } catch (e) {
          return Promise.resolve([]);
        }
        return imagemin(group, { destination: dest, plugins: [plugin] });
      })
    );
    return results.flat();
  }

  const plugin = resolvePlugin(tool, path.extname(inputs[0]) || '', opts);
  return imagemin(inputs, { destination: dest, plugins: [plugin] });
}

shrink.TOOLS = TOOLS;
shrink.AUTO_MAP = AUTO_MAP;

module.exports = shrink;
