"""Re-computes every worked example in course_calculations.md and checks cited numbers exist in cited sources."""
import re, os, math, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
# Raw course transcripts cited by course_calculations.md are not in the repo; point COURSE_FILES at a copy to run the source grep.
COURSE_FILES = os.environ.get('COURSE_FILES', '').rstrip('/') + '/'
ok=True
def chk(name, got, want, tol=1e-6):
    global ok
    good = abs(got-want)<=tol*max(1,abs(want))
    ok &= good
    print(('PASS' if good else 'FAIL'), name, got, want)
# C2
chk('workout MC',48-26,22); chk('Barry MC',920-750,170); chk('Leo net',900-400+700-500+600-550,750)
# C4
chk('pizza CS',(12-3)+(9-3)+(6-3)+(3-3),18); chk('dodgers CS',30+15+0,45); chk('tri CS',0.5*10*(20-10),50)
# C6
P=600/30; chk('haircut P',P,20); chk('haircut Q',300-10*P,100)
P=700/30; chk('shift P',P,23.3333,1e-4); chk('shift Q',400-10*P,166.667,1e-4)
P=433.33/16.67; chk('France shift P',P,26,1e-3); chk('France Q',400-10*26,140)
chk('OH Q',4/0.01,400); chk('OH P',5-0.005*400,3)
# C8
chk('cigars E',((950-1000)/1000)/((11-10)/10),-0.5); chk('cigar TR',11*950,10450)
chk('coffee base',((1800-1200)/1200)/((30-45)/45),-1.5); chk('coffee arc',((600)/1500)/((-15)/37.5),-1.0)
chk('rivian',-40/11,-3.636,1e-3)
# C9
chk('slides E',-4*200/(1600-4*200),-1); chk('boeing E',-1*140/110,-14/11)
for P,Q,E in [(2,2,-4),(1.25,5,-1),(0.5,8,-0.25)]: chk('10-4P at %s'%P,-4*P/(10-4*P),E)
chk('gin Q',2176.55-56.6*20,1044.55); chk('gin E',-56.6*20/1044.55,-1.084,1e-3)
chk('gin Q from full', 2202-56.6*20-23.3*2+42.3*0.5, 1044.55)
# C10-C12
chk('ramen',-2/5,-0.4); chk('rivian income',20/10,2)
chk('carrot Q before',75-5*10+5+2*10,50); chk('carrot Q after',75-5*10+10+2*10,55); chk('carrot cross',1*5/50,0.1)
chk('coffee dQ',-1.5*10,-15)
for E,Q in [(-0.5,95),(-1,90),(-2,80)]: print('TR',E,Q,11*Q)
chk('studio',3*5000-2*9000,-3000)
# C13
chk('MR at 9',400-0.5*9,395.5); chk('electricity Q',(50-30)/0.5,40); chk('electricity MR',50-40,10)
chk('boeing MR',250-2*110,30)
# Sprinkles
Q=9099.533-1022.37*6; chk('sprinkles Q',Q,2965.313,1e-6)
a=9099.533/1022.37; b=1/1022.37; chk('sprinkles a',a,8.9004304,1e-6); chk('sprinkles b',b,0.00097812,1e-4)
chk('sprinkles MR',8.9004304-0.00195624*Q,3.0995665,1e-5)
# C14
chk('universal MR',150*(1-1/5),120); chk('boeing E from MR',-140/(140-30),-14/11)
chk('gin MR',20*(1-1/1.084),1.55,1e-2)
# C15
chk('AI Q',50/5,10); chk('airbus mono Q',(100-10)/2,45); chk('mono P',(100+10)/2,55); chk('mono profit',(55-10)*45,2025)
chk('TA mono Q',(100-20)/2,40); chk('TA mono profit',(60-20)*40,1600)
chk('gin profit Q',(38.455-5)*28.3,946.78,1e-3); chk('gin profit P',38.455-946.78/56.6,21.73,1e-3)
# C16
chk('markup',10/(1-1/2),20); chk('BMW US',20000/0.5,40000); chk('BMW DE',20000/(2/3),30000)
chk('BMW MR US',36000*0.5,18000); chk('BMW MR DE',36000*2/3,24000); chk('iPhone E',1100/600,1.8333,1e-3)
chk('gin markup',5/(1-1/1.299),21.73,1e-3)
# C17
chk('airline Q',478.55-1.63*230,103.65); chk('airline E',-1.63*230/103.65,-3.617,1e-3)
# C18
chk('Boeing BE',6000/40,150); chk('Boeing profit',110*40-6000,-1600)
# C19
chk('Cindy',100000-150000,-50000); chk('Priya',500000-380000-90000,30000)
# C20
chk('elec rev max P',50-0.5*50,25); chk('gin rev max Q',2176.55/2,1088.275,1e-5); chk('gin rev P',38.455-1088.28/56.6,19.23,1e-3)
# C21
chk('MC 0->1',(10+2+1)-10,3); chk('MC 1->2',18-13,5)
chk('min ATC Q',math.sqrt(1000/10),10); chk('ATC at 10',1000/10+100+10*10,300); chk('MC at 10',100+20*10,300)
chk('TA W6 minATC Q',math.sqrt(20),4.4721,1e-4)
chk('sriracha 5k',30000/5000,6); chk('sriracha 10k',50000/10000,5)
# C22
print('MPL',[b-a for a,b in zip([263,293,321,346,368],[293,321,346,368,388])])
chk('RTS',2*93,186)
# C23
for n,w,p in [('Mexico',2.10,25),('Spain',12.66,100),('US',16.98,61),('Britain',13.74,44)]: print(n,round(p/w,2))
# C24
chk('waterworld remaining',175-100,75); chk('finish result',150-175,-25)
# C25
chk('pd profit',0.5*10*10,50)
# C26
chk('US Q',(100-5)*10000,950000); chk('US P',100-950000/20000,52.5)
chk('US profit',52.5*950000-(40_000_000+5*950000),5125000)
# C27
chk('boba 190',100-0.5*190,5); chk('boba 50',(100-25)+(150-50),175); chk('joint 50',250-1.5*50,175)
# C28
tw=[25,48,69,88,105,120,133,144,153,160,165,168,169,169]
mw=[tw[0]]+[tw[i]-tw[i-1] for i in range(1,len(tw))]
print('MWTP',mw)
best=max(((p,sum(1 for m in mw if m>=p)*p) for p in set(mw) if p>0), key=lambda x:x[1]); print('best simple',best)
chk('Q4 best price',best[0],13); chk('Q4 revenue',best[1],91); chk('Q5 incr',125-91,34); chk('max flat - simple',169-91,78)
# C29
chk('netflix flat',0.5*20*20,200); chk('netflix simple',20/2*20/2,100); chk('gold visits',30/3,10)
# C30
chk('mp simple profit',(15-10)*5,25); chk('mp fixed fee',0.5*10*(20-10),50); chk('mp 2part profit',50+10*10-10*10,50)
chk('coffee simple profit',(3.5-1)*5,12.5); chk('coffee flat',0.5*12*6-12,24); chk('coffee 2part',0.5*10*(6-1),25)
chk('sc business fee',0.5*8*(10-2),32); chk('sc academic fee',0.5*6*(8-2),18); chk('sc total',10*32+10*18,500)
chk('sc single Q',(9-2)*10,70); chk('sc single P',9-70/20,5.5); chk('sc single profit',(5.5-2)*70,245)
chk('combined',10*(10-1)+10*(8-1),180-20*1)
# C31
for B in (5,1,9): print('1 rival EV',B,B/10*(10-B))
print('n=3 best B',max((b/100*(b/100)*0 + (b/100*1.0)**2*(10-b/100) ,b/100) for b in range(1,1000)))
chk('LA zoo',400-310,90)
# C32/33
chk('soy Q',600/5,120); chk('soy profit',602*120-(2*120+2.5*120**2),36000); chk('rose Q',(44-4)/2,20)
chk('corn Q200',(200-20)/0.6,300); chk('corn TC200',25000+20*300+0.3*300**2,58000); chk('corn profit',200*300-58000,2000)
chk('corn Q80',(80-20)/0.6,100); chk('corn TC80',25000+20*100+0.3*100**2,30000); chk('corn profit80',8000-30000,-22000); chk('corn AVC80',20+0.3*100,50)
chk('Q19 4 units',(13-36.25)*4,-93); chk('Q19 6 units',(13-28.33)*6,-91.98,1e-3)
chk('Q20 9',9*(31-26.56),39.96,1e-4); chk('Q20 10',10*(31-27.30),37,1e-3); chk('Q21 8',8*(26-26.13),-1.04,1e-3)
chk('Pink loss op',11-10,1); chk('Pink loss shut',11-5,6)
# C34
chk('tree Q',math.sqrt(10000),100); chk('tree P',20+2*100,220); chk('tree ATC',10000/100+20+100,220)
chk('eggs N1',800000/2400,333.33,1e-4); chk('eggs N2',1600000/2000,800)
# C35
chk('PC Q',100-20,80); chk('CS pc',0.5*80*80,3200); chk('CS m',0.5*40*40,800); chk('DWL',0.5*40*40,800); chk('TS check',800+1600+800,3200)
chk('airbus DWL',0.5*45*45,1012.5)
# C36
Qa=22.5/0.75; chk('cournot Qa',Qa,30); chk('react 50',45-0.5*50,20); chk('react 20',45-0.5*20,35)
chk('Q 15->',45-0.5*15,37.5); chk('then',45-0.5*37.5,26.25); chk('next',45-0.5*26.25,31.875); chk('next2',45-0.5*31.875,29.0625)
chk('cournot profit',30*(40-10),900); chk('sym formula',(100-10)/3,30)
# C37
chk('undercut',(39-10)*61,1769); chk('CS bert',0.5*90*90,4050); chk('CS cournot',0.5*60*60,1800)
# C38 / game
chk('cell A',22.5*(100-45-10),1012.5); chk('cell B',22.5*(100-52.5-10),843.75); chk('cell C',30*(100-52.5-10),1125); chk('cell D',30*(100-60-10),900)
# C39/C40
chk('avo Q',(70-10)/3,20); chk('avo CS',0.5*20*40,400); chk('avo PS',0.5*20*20,200); chk('avo DWL16',0.5*4*(38-26),24)
chk('tax Q',(70-22)/3,16); chk('PB',70-2*16,38); chk('PS',10+16,26); chk('rev',12*16,192); chk('DWL tax',0.5*12*(20-16),24)
chk('shortcut Q',(70-10-12)/3,16); chk('shortcut buyers',2/3,8/12); chk('shortcut DWL',144/(2*3),24)
chk('PS3 Q',(200-100)/0.5,200); chk('PS3 QT',(200-120)/0.5,160); chk('PB',200-0.2*160,168); chk('PS',100+0.3*160,148)
chk('PS3 buyers',(168-160)/20,0.4); chk('PS3 rev',20*160,3200); chk('PS3 DWL',0.5*20*40,400)
chk('shortcut PS3 buyers',0.2/0.5,0.4); chk('shortcut PS3 DWL',400/(2*0.5),400)
chk('bike buyers',230-200,30); chk('CS_T',0.5*16*(70-38),256); chk('PS_T',0.5*16*(26-10),128)
chk('surplus check',256+128+192+24,600)
# C42
chk('beauty',2/3*48.46,32.31,1e-3); print([round(50*(2/3)**k,2) for k in range(4)])
# C43
chk('HHI',0.92**2+0.02**2+0.01**2+0.01**2,0.8470,1e-3)
# C45
chk('sell now',1_000_000*0.95,950000); chk('wait',1_200_000*0.95,1140000); chk('gain',1140000-950000,190000)
chk('realtor now',0.05*1e6,50000); chk('realtor wait',0.05*1.2e6,60000); chk('dentists',50/180,0.28,0.01)
# C46
vals=[2,4,6,8,10,12,14]; offers=[]
while vals:
    o=sum(vals)/len(vals); offers.append(o); vals=[v for v in vals if v<=o] if len([v for v in vals if v<=o])<len(vals) else []
print('cars offers',offers)
m=[4500,5500,6500,13500]; o=[]
while m:
    a=sum(m)/len(m); o.append(a); new=[v for v in m if v<=a]
    if new==m: break
    m=new
print('motorcycle offers',o)
print('ALL PASS' if ok else 'SOME FAIL')

# --- source greps: cited numbers present in cited files
checks=[
 ('m3pack/ta/TA_Fall26_Week1_transcript_CLEANED.txt',[r'300 *[-−] *10',r'33\.33']),
 ('ta_slides/w2.txt',[r'Red Hot',r'950',r'carrots']),
 ('m3pack/ta/TA_Fall26_Week2_transcript_CLEANED.txt',[r'1,200',r'BREAK-EVEN VOLUME = 150',r'-1\.5',r'E_arc']),
 ('m3pack/ta/TA_Fall26_Week3_transcript_CLEANED.txt',[r'1,200']),
 ('ta_slides/w3.txt',[r'MR\(Q = 40\) = 10 cents',r'Q = 50, P = 50 − 25 = 25 cents',r'−140/\(140 − 30\)']),
 ('ta_slides/w4.txt',[r'2176\.55',r'1,044\.55',r'−1\.084',r'19\.23',r'21\.73',r'946\.78',r'0\.8542']),
 ('ta_slides/w7.txt',[r'25,000 \+ 20Q',r'Q\* = 300',r'−\$22,000',r'800,000',r'2400',r'1,600,000']),
 ('ta_slides/w8.txt',[r'CS = ½ × 80 × \(100 − 20\) = 3,200',r'Profit = \(60 − 20\) × 40 = 1,600',r'8/12 = 2/3']),
 ('m3pack/ta/TA_Fall26_Week7_transcript_CLEANED.txt',[r'8,400',r'Q\^2 = 10,000',r'\$220']),
 ('m3pack/ta/TA_Fall26_Week8_transcript_CLEANED.txt',[r'168',r'148',r'perfectly inelastic']),
 ('m3pack/ta/TA_Fall26_Week5_transcript_CLEANED.txt',[r'950,000',r'52\.5',r'245',r'500',r'180']),
 ('m2pack/Elasticities.txt',[r'-3\.636',r'income elasticity equal to 2']),
 ('m2pack/Examples of Elasticities.txt',[r'-6\.1',r'0\.15']),
 ('m2pack/Calculus Refresher and Point Elasticity.txt',[r'1600']),
 ('m2pack/Calculating Marginal Revenue.txt',[r'395\.75',r'395\.50']),
 ('m2pack/Linear Regression Interpreting Regression Output.txt',[r'478\.55',r'103\.65',r'3\.617',r'2\.124',r'4\.45']),
 ('sample-final-solutions.txt',[r'-2%/5%= -0\.4',r'Q = 10',r'3\.0995665',r'2965\.313',r'39\.96',r'1\.04',r'\$34',r'Pink']),
 ('m4pack/txt/Bertrand Competition.txt',[r'price of 55 and a quantity of 45',r'price of 40 and a quantity of 60']),
 ('m4pack/txt/Cournot Competition.txt',[r'QA = 45 - 0\.5QB']),
 ('m4pack/cap/live_11_7.txt',[r'48\.46',r'22\.2',r'14\.8']),
 ('m5pack/Slides Module 5 In-Person Lecture (will update after class).txt',[r'0\.847',r'Google: 92%',r'14% of all online advertising',r'3\.4% of all advertising']),
 ('m5pack/Solutions to the Principal-Agent Model.txt',[r'950,000',r'190,000',r'50,000',r'60,000']),
 ('m3pack/txt/Fixed Costs and Sunk Costs.txt',[r'75 million']),
 ('m3pack/txt/Law of Diminishing Returns.txt',[r'30, to 28, to 25']),
 ('m3pack/txt/Returns to Scale.txt',[r'190',r'186']),
 ('m3pack/txt/Principle of Cost Effectiveness.txt',[r'11\.9',r'12\.66',r'13\.74',r'16\.98']),
 ('m3pack/txt/Adding Demand Curves.txt',[r'100 – 0\.5',r'150 – ']),
 ('m3pack/cap/26F MGMTFE 405 Sec 01_ Perez Truglia on 10_31_2026 2_00 PM_Captions_English (United States).txt',[r'we get 2\.5',r'6\.66']),
 ('m2_inperson.txt',[r'BMW']),
]
bad=0
for f,pats in (checks if os.environ.get('COURSE_FILES') else []):
    t=open(COURSE_FILES+f,errors='ignore').read()
    for p in pats:
        if not re.search(p,t):
            print('MISSING in',f,':',p); bad+=1
if os.environ.get('COURSE_FILES'):
    print('source-grep problems:',bad)
else:
    print('source grep skipped: set COURSE_FILES to the folder holding the raw course transcripts')
# cited paths exist
md=open(os.path.join(HERE,'course_calculations.md')).read()
paths=set(re.findall(r'`((?:m[1-5]text|m[1-5]pack|ta_slides|quiz|sf_work|sample-final[^`]*|m2_inperson)[^`]*?\.(?:txt|json|md))`',md))
miss=[p for p in paths if not os.path.exists(COURSE_FILES+p)] if os.environ.get('COURSE_FILES') else []
print('cited paths:',len(paths),'missing:',miss)
