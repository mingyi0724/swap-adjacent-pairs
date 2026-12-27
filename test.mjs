import f from'fs'
let p=process.argv[2]=process.pid+'',r='',w=process.stdout.write
process.stdout.write=s=>r+=s
f.writeFileSync(p,'abcd\nabc\n\n😀a')
try{await import('./main.ts')}finally{f.unlinkSync(p);process.stdout.write=w}
if(r!='badc\nbac\n\na😀\n')throw r
