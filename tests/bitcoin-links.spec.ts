import {test,expect} from '@playwright/test';
import type {Locale} from '../src/locales';
const base=process.env.VITE_BASE_PATH||'/';
const urls=['https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=96-1619','https://once-upon-a-bitcoin-storybook.vercel.app/','https://github.com/tricialinewberg/once-upon-a-bitcoin'];
for(const locale of ['pt-br','en','es'] as Locale[])for(const width of [320,1440])test(`Bitcoin resource links ${locale} ${width}`,async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto(`${base}${locale}/`);
 const project=page.locator('.project--once-upon-a-bitcoin');await project.scrollIntoViewIfNeeded();await page.waitForTimeout(1100);
 const links=project.locator('.bitcoin-resources a');await expect(links).toHaveCount(3);
 await expect(project.locator('a')).toHaveCount(5);
 for(let i=0;i<3;i++){
  const link=links.nth(i);await expect(link).toHaveAttribute('href',urls[i]);await expect(link).toHaveAttribute('rel','noopener noreferrer');await expect(link).toHaveAttribute('target','_blank');
  await link.focus();await expect(link).toBeFocused();await expect(link).toHaveCSS('outline-style','solid');
  expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
 }
 await expect(page.locator('a a')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
