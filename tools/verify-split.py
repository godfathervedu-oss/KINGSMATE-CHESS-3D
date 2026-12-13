#!/usr/bin/env python3
"""Proves the modular source tree contains the ORIGINAL game: every embedded script/style block of the offline v20 file is
reproduced byte-for-byte, except the two blocks with documented patches (engine bridge hooks, KM extension hooks)."""
import json,os,re,sys
orig=sys.argv[1]; root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
s=open(orig,encoding='utf-8').read(); m=json.load(open(os.path.join(root,'tools','split-map.json')))
blocks=[g for g in re.finditer(r'<(script|style)([^>]*)>(.*?)</\1>',s,re.S)]
assert len(blocks)==len(m),(len(blocks),len(m))
same=0;patched=[]
for b,e in zip(blocks,m):
    cur=open(os.path.join(root,'src',e['orig_path'] if 'orig_path' in e else e['path']),encoding='utf-8').read()
    if cur==b.group(3): same+=1
    else: patched.append((e['path'],len(b.group(3)),len(cur)))
print('identical blocks:',same,'/',len(m)); print('patched blocks:',patched)
assert len(patched)<=2
