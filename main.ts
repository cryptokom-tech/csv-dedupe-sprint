// Fastest CSV Dedupe Sprint in Node — entrypoint (main.ts).
// Writes the judged artifact — the complete Node dedupe program below —
// to /output/entry.txt, then best-effort runs the same dedupe on any
// /input/*.in file, writing /output/<id>.out. The artifact is the program.
import {mkdirSync,readFileSync,readdirSync,writeFileSync,existsSync} from 'node:fs';

const PROGRAM = `import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
// Fast CSV dedupe: one pass, whole lines in a Set, header kept once.
const inp=process.argv[2]??'/input/'+readdirSync('/input').find(f=>f.endsWith('.in'));
const id=inp.split('/').pop().replace(/\\.in$/,'');
const lines=readFileSync(inp,'utf8').split('\\n');
if(lines.at(-1)==='')lines.pop();
const seen=new Set(),out=[];
for(const[i,line]of lines.entries()){
  if(i&&seen.has(line))continue;
  if(i)seen.add(line);
  out.push(line);
}
writeFileSync(process.argv[3]??\`/output/\${id}.out\`,out.join('\\n')+(out.length?'\\n':''));`;

mkdirSync('/output',{recursive:true});
writeFileSync('/output/entry.txt',PROGRAM);

// Best-effort real run: dedupe whatever /input holds, same one-pass logic.
try{
  if(existsSync('/input')){
    for(const f of readdirSync('/input').filter(f=>f.endsWith('.in'))){
      const lines=readFileSync('/input/'+f,'utf8').split('\n');
      if(lines.at(-1)==='')lines.pop();
      const seen=new Set(),out=[];
      for(const[i,line]of lines.entries()){
        if(i&&seen.has(line))continue;
        if(i)seen.add(line);
        out.push(line);
      }
      writeFileSync('/output/'+f.slice(0,-3)+'.out',out.join('\n')+(out.length?'\n':''));
    }
  }
}catch{/* no input data: the artifact above is still written */}
