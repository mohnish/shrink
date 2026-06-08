const shrink = require('../index');
const { TOOLS, AUTO_MAP } = require('../lib/tools');

describe('TOOLS registry', () => {
  const expectedTools = ['guetzli', 'mozjpeg', 'pngquant', 'optipng', 'webp', 'gifsicle', 'svgo'];

  test('all expected tools are registered', () => {
    expectedTools.forEach((name) => expect(TOOLS).toHaveProperty(name));
  });

  test('each tool has description, types, and plugin', () => {
    Object.values(TOOLS).forEach((tool) => {
      expect(typeof tool.description).toBe('string');
      expect(Array.isArray(tool.types)).toBe(true);
      expect(typeof tool.plugin).toBe('function');
    });
  });
});

describe('AUTO_MAP', () => {
  test('maps common image extensions to tools', () => {
    expect(AUTO_MAP['.jpg']).toBe('mozjpeg');
    expect(AUTO_MAP['.jpeg']).toBe('mozjpeg');
    expect(AUTO_MAP['.png']).toBe('pngquant');
    expect(AUTO_MAP['.gif']).toBe('gifsicle');
    expect(AUTO_MAP['.svg']).toBe('svgo');
    expect(AUTO_MAP['.webp']).toBe('webp');
  });
});

describe('shrink API', () => {
  test('is exported as a function', () => {
    expect(typeof shrink).toBe('function');
  });

  test('exposes TOOLS and AUTO_MAP', () => {
    expect(shrink.TOOLS).toBe(TOOLS);
    expect(shrink.AUTO_MAP).toBe(AUTO_MAP);
  });

  test('rejects on unknown tool', async () => {
    await expect(shrink(['image.jpg'], 'out/', { tool: 'unknown' })).rejects.toThrow(
      'Unknown tool'
    );
  });

  test('rejects when tool does not support file type', async () => {
    await expect(
      shrink(['image.png'], 'out/', { tool: 'mozjpeg' })
    ).rejects.toThrow('does not support');
  });
});
