#!/bin/sh
# Theme Check, minus the OrphanedSnippet noise. Usage: sh scripts/check.sh [path-filter]
cd "$(dirname "$0")/.." || exit 1
shopify theme check --output json 2>/dev/null | node -e '
let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{
  const {issues=[]}=JSON.parse(s); const f=process.argv[1]||""; const root=process.cwd()+"/";
  const list=issues.filter(i=>i.check!=="OrphanedSnippet"&&i.filePath.includes(f));
  for (const i of list) console.log(`${i.severity.padEnd(7)} ${i.check.padEnd(28)} ${i.filePath.replace(root,"")}:${i.startRow+1}  ${i.message.slice(0,220)}`);
  console.log(`-- ${list.length} issue(s) (${list.filter(i=>i.severity==="error").length} errors)`);
})' "$1"
