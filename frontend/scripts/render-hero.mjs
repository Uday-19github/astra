import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const path = name => fileURLToPath(new URL('../public/brand/' + name, import.meta.url));
const symbol = await readFile(path('symbol-color.svg'), 'utf8');
const [navy, blue] = [...symbol.matchAll(/<path fill="(#[0-9A-F]+)" d="([^"]+)"/g)];
const gradient = (id, colors, x=1,y=.65) =>
  '<linearGradient id="'+id+'" x2="'+x+'" y2="'+y+'">'+colors.split(' ').map(pair=>{
    const [stop, color] = pair.split(':');
    return '<stop offset="'+stop+'%" stop-color="#'+color+'"/>';
  }).join('')+'</linearGradient>';

function glass([,color,d], accent) {
  const id = accent ? 'accent' : 'body';
  const use = '<use xlink:href="#'+id+'" ';
  const plates = Array.from({length:10},(_,i)=>{
    const n=10-i;
    return use+'transform="translate('+n*.16+' '+n*.24+')" fill="url(#wall)" stroke="#001641" stroke-width=".45"/>'+
      use+'transform="translate('+n*.16+' '+n*.24+')" fill="url(#wall)" stroke="url(#edge)" stroke-width=".16"/>';
  }).join('');
  return `<defs><path id="${id}" d="${d}"/><clipPath id="${id}Clip">${use}/></clipPath></defs>
    ${plates}
    ${use}fill="${color}"/>
    <g clip-path="url(#${id}Clip)">
      ${use}fill="url(#${id}Glass)" opacity=".93"/>
      <path d="M-5 13L94 -4L0 64Z" fill="#69cdff" opacity=".13"/>
      <path d="M-4 85L69 0H77L-4 91Z" fill="#9aeeff" opacity=".16"/>
      <path d="M0 37L106 16L95 58L33 93Z" fill="#02184f" opacity=".13"/>
      ${use}fill="none" stroke="url(#edge)" stroke-width="3" opacity=".6"/>
      ${use}fill="none" stroke="url(#wall)" stroke-width="2.3"/>
      ${use}fill="none" stroke="url(#edge)" stroke-width=".9"/>
      ${use}fill="none" stroke="#e8ffff" stroke-width=".23"/>
    </g>`;
}
const defs = '<defs>'+
  gradient('bodyGlass','0:006ded 12:07337e 26:03255d 39:0656bd 49:002967 62:001944 74:004bb5 88:006eff 100:052265',.74,.74)+
  gradient('accentGlass','0:00cbff 12:0082ff 28:2563eb 49:0644ed 65:008bff 81:00caff 100:0041ff')+
  gradient('wall','0:003cbc 18:009bff 25:001351 44:0044bd 57:00ceff 74:00124e 89:007bff 100:00134f',.73,.32)+
  gradient('edge','0:faffff 11:22ccff 21:005bff 32:bafaff 46:008cff 57:efffff 66:25adff 77:002bb3 89:86ffff 100:158aff',.8,.75)+'</defs>';
for(const [name,part] of [['navy',glass(navy,false)],['accent',glass(blue,true)],['symbol',glass(navy,false)+glass(blue,true)]]) {
  const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2400" height="2400" viewBox="-9 -5 120 120">'+defs+part+'</svg>';
  for (const width of [540,1200]) {
    await sharp(Buffer.from(svg)).resize(width).webp({quality:94}).toFile(path(name+'-'+width+'.webp'));
  }
}
await writeFile(path('mask.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -5 120 120"><path d="'+navy[2]+blue[2]+'"/></svg>');
const icon=sharp(Buffer.from(symbol),{density:600});
for(const size of [32,180,192,512]) await icon.clone().resize(size).png().toFile(path('icon-'+size+'.png'));
await icon.clone().resize(64).webp().toFile(path('../favicon.webp'));
const wordmark=sharp(path('horizontal-color.svg'),{density:180});
await wordmark.clone().resize(570).png().toFile(path('email.png'));
await sharp({create:{width:1200,height:630,channels:3,background:'#f6f9ff'}})
  .composite([{input:await wordmark.resize(940).png().toBuffer()}]).png().toFile(path('social.png'));
