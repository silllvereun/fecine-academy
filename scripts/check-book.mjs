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
// A total of 90 seconds can still hide a gap or an overlap between two shots.
function checkTimeline(name,rows,count){
 const seconds=t=>Number(t.slice(0,2))*60+Number(t.slice(3))
 const ends=[]
 let cursor=0
 for(const [,start,end,duration] of rows){
  if(seconds(start)!==cursor||seconds(end)-cursor!==Number(duration)||Number(duration)<=0){
   errors.push(name+' invalid interval '+start+'–'+end)
  }
  cursor=seconds(end)
  ends.push(cursor)
 }
 if(ends.length!==count||cursor!==90)errors.push(name+' must have '+count+' rows ending at 90s')
 return ends
}
const book=read('docs/v1/book/13.md')
const workbook=read('docs/v1/resources/workbook.md')
const intervals=/^\| (\d\d:[0-5]\d)–(\d\d:[0-5]\d) \| (\d+)초 \|/gm
const sections=checkTimeline('Chapter 13',book.matchAll(intervals),6)
const worksheet=checkTimeline('Worksheet',workbook.matchAll(/^\| (\d\d:[0-5]\d) \| (\d\d:[0-5]\d) \| (\d+)초 \|/gm),6)
const shots=checkTimeline('Worked example',workbook.matchAll(/^\| \d\d \| (\d\d:[0-5]\d)–(\d\d:[0-5]\d) \| (\d+)초 \|/gm),16)
if(sections.some((end,i)=>end!==worksheet[i]||!shots.includes(end)))errors.push('Workbook boundaries differ from chapter 13')
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log('Book checks: 24 chapters, downloads match, 6 sections and 16 shots aligned at 90s, retired content absent')
