import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const docRoot = resolve(root, 'docs')
const read = p => readFileSync(resolve(root, p), 'utf8')
const field = (text, key) => {
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  return front.match(new RegExp('^' + key + ':\\s*"?([^"\\r\\n]+)"?\\s*$', 'm'))?.[1]?.trim()
}
const partNames = ["영상으로 표현하는 시대","내 생각을 이야기로 바꾸기","화면과 소리의 기초 익히기","마지막 용맥 90초 예고편 완성하기","짧은 영상과 긴 영상의 이야기 만들기","내 작품을 만들고 관객과 만나기"]
const chapters = Array.from({length:24},(_,i)=>{
 const key=String(i+1), slug=key.padStart(2,'0'), text=read('docs/v1/book/'+slug+'.md')
 return {key,title:field(text,'title'),link:'/v1/book/'+slug}
})
if(chapters.some(c=>!c.title)) throw Error('Missing chapter title')
const parts=partNames.map((name,i)=>({slug:'part-'+String(i+1).padStart(2,'0'),code:'PART '+String(i+1).padStart(2,'0'),name,chapters:chapters.slice(i*4,i*4+4)}))
const structure={textbook:'90s-revision',revised:'2026-12-08',parts}
const pages=[]
function walk(dir){
 for(const entry of readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
  if(entry.name.startsWith('.')||entry.name==='public')continue
  const full=resolve(dir,entry.name)
  if(entry.isDirectory())walk(full)
  else if(entry.name.endsWith('.md')){
   const text=readFileSync(full,'utf8')
   if(field(text,'legacy')==='true')continue
   const path=relative(docRoot,full).replaceAll('\\','/').replace(/(^|\/)index\.md$/,'$1').replace(/\.md$/,'')
   pages.push({key:path,title:field(text,'title')??path,link:'/'+path,status:field(text,'status')??'published',group:field(text,'part')??'보충 안내'})
  }
 }
}
walk(docRoot)
for(const [name,data] of Object.entries({structure,pages})){
 const path=resolve(docRoot,'.vitepress/generated/'+name+'.json'),next=JSON.stringify(data,null,2)+'\n'
 if(process.argv.includes('--check')){
  if(readFileSync(path,'utf8')!==next)throw Error(name+' is stale; run npm run index:book')
 }else writeFileSync(path,next)
}
console.log('Book index: 6 parts, 24 chapters, '+pages.length+' pages')
