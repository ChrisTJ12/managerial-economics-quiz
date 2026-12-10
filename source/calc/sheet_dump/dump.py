import json,csv,io,sys,re
def colname(i):
    s=''
    i+=1
    while i: i,r=divmod(i-1,26); s=chr(65+r)+s
    return s
def dump(path):
    t=open(path).read()
    j=json.loads(t[t.index('{"spreadsheetId"'):t.rindex('}')+1])
    out={}
    for r in j['ranges']:
        rows=list(csv.reader(io.StringIO(r['content'])))
        d={}
        for ri,row in enumerate(rows):
            for ci,c in enumerate(row):
                if c!='': d[f"{colname(ci)}{ri+1}"]=c
        out[r['sheet']]=d
    return out
if __name__=='__main__':
    f=dump(sys.argv[1]); v=dump(sys.argv[2]) if len(sys.argv)>2 else {}
    for s,d in f.items():
        print('=====',s)
        for k,c in d.items():
            val=v.get(s,{}).get(k)
            if c.startswith('='): print(f"{k}: {c}   -> {val}")
            else: print(f"{k}: {c}")
