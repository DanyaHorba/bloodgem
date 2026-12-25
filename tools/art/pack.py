import base64,json,os,sys
os.makedirs('/home/claude/gc2/boss',exist_ok=True)
for k in('mb1','mb2','king','god'):
    p='/home/claude/boss/'+k
    if not(os.path.exists(p+'.webp') and os.path.exists(p+'.json')):print('ще нема',k);continue
    m=json.dumps(json.load(open(p+'.json')),separators=(',',':'))
    o='/home/claude/gc2/boss/'+k+'.js'
    open(o,'w').write("bossSet('%s',%s,'data:image/webp;base64,%s');\n"%(k,m,base64.b64encode(open(p+'.webp','rb').read()).decode()));print(k,os.path.getsize(o)//1024,'КБ')
