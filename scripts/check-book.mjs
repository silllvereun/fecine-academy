import {readFileSync,readdirSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const read=p=>readFileSync(resolve(root,p),'utf8')
const structure=JSON.parse(read('docs/.vitepress/generated/structure.json'))
const errors=[]
if(structure.parts.length!==6||structure.parts.some(p=>p.chapters.length!==4))errors.push('Expected 6 parts of 4 chapters')
const chapters=structure.parts.flatMap(p=>p.chapters)
if(new Set(chapters.map(c=>c.link)).size!==24)errors.push('Expected 24 unique chapters')
for(const c of chapters){
 const text=read('docs'+c.link+'.md')
 if(!text.includes('**완료 확인:**'))errors.push(c.link+' missing completion criteria')
 if(!text.includes('## 오늘의'))errors.push(c.link+' missing exercise')
}
const forbidden=[['비 오는','정류장'].join(' '),'\\uC218\\uC544','\\uB3C4\\uC724'].map(x=>x.replace(/\\u([0-9A-Fa-f]{4})/g,(_,h)=>String.fromCharCode(parseInt(h,16))))
function walk(dir){
 for(const entry of readdirSync(resolve(root,dir),{withFileTypes:true})){
  if(entry.name.startsWith('.'))continue
  const p=dir+'/'+entry.name
  if(entry.isDirectory())walk(p)
  else if(/\.(md|txt|json|csv|vue|mts)$/.test(p)){
   const t=read(p)
   if(forbidden.some(x=>t.includes(x)))errors.push(p+' contains retired project content')
  }
 }
}
walk('docs');walk('templates');walk('publishing')
for(const [page,download] of [['workbook','workbook'],['checklists','checklists'],['prompts','prompts']]){
 const text=read('docs/v1/resources/'+page+'.md').replace(/^---[\s\S]*?---\s*/,'').replace(/^#[^\n]*\n\s*/,'').trim()
 const out=read('docs/public/downloads/v1/fecine-v1-'+download+(download==='prompts'?'.txt':'.md'))
 if(!out.includes(text))errors.push(page+' download differs')
}
const table=read('docs/v1/book/13.md')
const lengths=[...table.matchAll(/\| \d\d:\d\d–\d\d:\d\d \| (\d+)초 \|/g)].map(m=>Number(m[1]))
if(lengths.length!==6||lengths.reduce((a,b)=>a+b,0)!==90)errors.push('Trailer timeline must total 90 seconds')
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log('Book checks: 24 chapters, downloads match, timeline 90s, retired content absent')
