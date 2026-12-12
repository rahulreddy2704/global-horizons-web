// Resolves a photo from src/assets/images by file name, with alt text from src/data/images.json.
// Use with astro:assets <Image>. Throws at build time if a name is wrong, so typos fail loudly.
import type { ImageMetadata } from 'astro';
import manifest from '../data/images.json';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.jpg', { eager: true });

export function photo(file: string) {
  const mod = modules[`../assets/images/${file}`];
  const meta = manifest.images.find((i) => i.file === file);
  if (!mod || !meta) throw new Error(`Missing photo: ${file}`);
  return { src: mod.default, alt: meta.alt };
}
