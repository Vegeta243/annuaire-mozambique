const fs = require('fs')
const path = require('path')

const dir = path.join(__dirname, '../data/cities')
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'))
const all = files.flatMap(f => {
  try {
    return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8'))
  } catch(e) {
    console.error('Error in', f, e.message)
    return []
  }
})

const unique = [...new Map(all.map(e => [e.id, e])).values()]
fs.writeFileSync(path.join(__dirname, '../data/entreprises.json'), JSON.stringify(unique, null, 2))
console.log('✅ Total merged:', unique.length, 'businesses')
console.log('Villes:', [...new Set(unique.map(e => e.ville))].length)
console.log('Provinces:', [...new Set(unique.map(e => e.province))].length)
