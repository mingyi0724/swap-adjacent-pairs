import f from'fs'
let p=process.argv[2]=process.pid+'',r=''
process.stdout.write=s=>r+=s
f.writeFileSync(p,'abcd\nabc\n\n😀a',{flag:'wx'})
try{await import('./main.ts')}finally{f.unlinkSync(p)}
if(r!='badc\nbac\n\na😀\n')throw r
