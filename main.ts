process.argv.length-3&&process.exit(1)
process.stdout.write((require('fs').readFileSync(process.argv[2])+'').replace(/[^\n]$/,'$&\n').replace(/([^\n\r])([^\n\r])/gu,'$2$1'))
