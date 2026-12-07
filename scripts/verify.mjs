import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {translations,locales} from '../.ssr/prerender.js';
for(const locale of locales){
 assert.deepEqual(Object.keys(translations[locale]).sort(),Object.keys(translations.en).sort());
 const html=await readFile(`dist/${locale}/index.html`,'utf8');
 const base=process.env.VITE_BASE_PATH || '/';
 for(const match of html.matchAll(/(?:src|href)="(\/[^\"]+)"/g))assert.ok(match[1].startsWith(base),`Unprefixed URL: ${match[1]}`);
 if(process.env.SITE_URL)assert.ok(html.includes(`rel="canonical" href="${process.env.SITE_URL.replace(/\/$/,'')}/${locale}/"`));
 assert.equal((html.match(/class="project-link"/g)||[]).length,7);
 assert.equal((html.match(/<h1 /g)||[]).length,1);
 for(const text of ['ADMIT ONE','mailto:triciaux@gmail.com','rel="noopener noreferrer"','name="description"'])assert.ok(html.includes(text));
 assert.equal(translations[locale].descriptions.length,7);
 for (const url of ['https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=96-1619','https://once-upon-a-bitcoin-storybook.vercel.app/','https://github.com/tricialinewberg/once-upon-a-bitcoin']) assert.ok(html.includes(url),'Missing Bitcoin resource: '+url);
 assert.ok(!html.includes('Lumier'));
 const expectedIds=['satra-wallet','aquawatch','ifood-drone','once-upon-a-bitcoin','avec-redesign','bitcoin-beauty-school','sena-pinheiro'];
 const actualIds=[...html.matchAll(/<article class="project project--([^"]+)"/g)].map(match=>match[1]);
 assert.deepEqual(actualIds,expectedIds,`Unexpected project order in ${locale}`);
 assert.ok(!html.includes('Assistant to the Villain'),'Retired project must not appear');
 assert.ok(html.includes('iFood Drone — Designing the Future of Urban Delivery'));
 assert.ok(html.includes('https://ifood-drone-conceito.vercel.app/?demo=case'));
}
console.log('Static content, locale parity, project count and contact checks passed.');
