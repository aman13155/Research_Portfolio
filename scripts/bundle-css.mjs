import {readFileSync,writeFileSync} from 'node:fs';
const order=JSON.parse(readFileSync(new URL('./portfolio-css-order.json',import.meta.url),'utf8'));
const dir=new URL('../dist/',import.meta.url);
writeFileSync(new URL('portfolio.css',dir),order.map(name=>readFileSync(new URL(name,dir),'utf8')).join('\n'));
