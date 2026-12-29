import {mkdir,copyFile} from 'node:fs/promises';
import {build} from 'esbuild';
await mkdir('dist/vendor',{recursive:true});
await Promise.all([
  copyFile('node_modules/animejs/dist/bundles/anime.esm.min.js','dist/vendor/anime.esm.min.js'),
  copyFile('node_modules/animejs/LICENSE.md','dist/vendor/ANIME-LICENSE.md'),
  copyFile('node_modules/three/LICENSE','dist/vendor/THREE-LICENSE.txt')
]);
await build({
  entryPoints:['src/three-particles.js'],outfile:'dist/three-particles.js',
  bundle:true,format:'esm',target:'es2020',minify:true,legalComments:'eof',logLevel:'info',external:['./vendor/anime.esm.min.js']
});
