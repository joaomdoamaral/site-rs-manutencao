/*
 * Gera os manifest.json dos carrosséis a partir das imagens presentes nas pastas.
 * Uso:  node scripts/gerar-manifests.mjs
 *
 * Rode isto depois de adicionar/remover imagens, ANTES de publicar (deploy),
 * pois em hospedagem estática o site usa o manifest.json (não a listagem da pasta).
 */
import { readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const IMG_RE = /\.(jpe?g|png|webp|avif|gif)$/i;
const pastas = ['assets/hero-carrossel', 'assets/about-carrossel'];

for (const pasta of pastas) {
  const dir = join(root, pasta);
  const imagens = readdirSync(dir)
    .filter((f) => IMG_RE.test(f))
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(imagens, null, 2) + '\n');
  console.log(`${pasta}/manifest.json  ->  ${imagens.length} imagem(ns)`);
}
