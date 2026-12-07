import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {translations,locales} from '../.ssr/prerender.js';
for(const locale of locales){
 assert.deepEqual(Object.keys(translations[locale]).sort(),Object.keys(translations.en).sort());
 const html=await readFile(`dist/${locale}/index.html`,'utf8');
 const base=process.env.VITE_BASE_PATH || '/';
 for(const match of html.matchAll(/(?:src|href)="(\/[^\"]+)"/g))assert.ok(match[1].startsWith(base),`Unprefixed URL: ${match[1]}`);
 if(process.env.SITE_URL)assert.ok(html.includes(`rel="canonical" href="${process.env.SITE_URL.replace(/\/$/,'')}/${locale}/"`));
 assert.equal((html.match(/class="project-link"/g)||[]).length,8);
 assert.equal((html.match(/<h1 /g)||[]).length,1);
 for(const text of ['ADMIT ONE','mailto:triciaux@gmail.com','rel="noopener noreferrer"','name="description"'])assert.ok(html.includes(text));
 assert.equal(translations[locale].descriptions.length,8);
 for (const url of ['https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=96-1619','https://once-upon-a-bitcoin-storybook.vercel.app/','https://github.com/tricialinewberg/once-upon-a-bitcoin']) assert.ok(html.includes(url),'Missing Bitcoin resource: '+url);
 assert.ok(html.includes('https://www.figma.com/design/m3vodx4bw6YMFY6prJYRWi/'),'Missing iFood Drone Figma link');
 assert.ok(!html.includes('Lumier'));
 assert.ok(!html.includes('Assistant to the Villain'));
 for(const url of ['https://agrofield-eight.vercel.app/','https://www.figma.com/design/RkvdVt8YDMc5H7oYUA5c0N/','images/agrofield-cover.webp'])assert.ok(html.includes(url),'Missing AgroField resource: '+url);
 const titles=['SATRA Wallet','AgroField','AquaWatch','iFood Drone','Once Upon a Bitcoin','Avec — Redesign','Bitcoin Beauty School','Sena Pinheiro'];
 const positions=titles.map(title=>html.indexOf(`>${title}</h3>`));
 assert.ok(positions.every((position,i)=>position>=0&&(i===0||position>positions[i-1])));
}
console.log('Static content, locale parity, project count and contact checks passed.');
