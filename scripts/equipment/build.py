"""Original parametric components. Run from package root with numpy and trimesh 4.12.2."""
import json,math,base64,hashlib
from pathlib import Path
import trimesh as tm
from scipy.interpolate import PchipInterpolator
import numpy as np
pi=math.pi
C=dict(orange='ed7920',brown='713920',metal='aabac5',bright='d8e4eb',dark='253344',black='14212c',ivory='e4eceb',blue='175f84',aqua='12989a',red='c34538',gold='c49546',glass='a1d7e4',lens='2b8396',screen='96b9ac',white='ffffff',ceramic='dfc9a9',copper='b97044',earth='b58963')
folder=Path('equipment/v1');folder.mkdir(parents=True,exist_ok=True)
library={}
def start(id,name):
 global key,title,groups,ports,params,notes,sources
 key,title=id,name;groups={};ports=[];params={};notes=[];sources=[]
def add(id,ko,m,c):
 if id not in groups:groups[id]=(ko,c,[])
 assert groups[id][1]==c
 groups[id][2].append(m)
def box(id,ko,center,size,c='ivory',bevel=0):
 if bevel:
  r=np.minimum(np.array(size)/2,bevel).min()
  sphere=tm.creation.icosphere(subdivisions=2,radius=r)
  m=tm.convex.convex_hull(sphere.vertices+np.sign(sphere.vertices)*(np.array(size)/2-r))
 else:m=tm.creation.box(size)
 add(id,ko,m.apply_translation(center),c)
def lat(id,ko,profile,c='metal',pos=(0,0,0),front=False,n=64):
 m=tm.creation.revolve(np.array(profile),sections=n)
 if not front:m.apply_transform(tm.transformations.rotation_matrix(-pi/2,[1,0,0]))
 add(id,ko,m.apply_translation(pos),c)
def cyl(id,ko,r,a,b,c='metal',x=0,z=0,r0=0,front=False):
 lat(id,ko,[(r0,a),(r,a),(r,b),(r0,b),(r0,a)],c,(x,0,z) if not front else (x,z,0),front)
def port(id,role,p,axis):ports.append(dict(id=id,role=role,xyz_mm=p,direction=axis))
def line(id,ko,pts,r,c='metal',n=12):
 p=np.array(pts);t=np.gradient(p,axis=0);t/=np.linalg.norm(t,axis=1)[:,None]
 v=np.eye(3)[np.argmin(abs(t[0]))];verts=[];faces=[]
 for i,w in enumerate(t):
  v=v-w*(w@v);v/=np.linalg.norm(v);u=np.cross(w,v)
  for j in range(n):
   q=2*pi*j/n;verts.append(p[i]+r*(v*np.cos(q)+u*np.sin(q)))
   if i:
    a=(i-1)*n+j;b=(i-1)*n+(j+1)%n;faces.extend([[a,b,a+n],[b,b+n,a+n]])
 for j in range(1,n-1):
  k=(len(p)-1)*n;faces.extend([[0,j+1,j],[k,k+j,k+j+1]])
 add(id,ko,tm.Trimesh(verts,faces),c)
def grip(id,ko,r,a,b,c='dark',n=36):
 for t in np.arange(n)*2*pi/n:
  m=tm.creation.box([r*.085,b-a,r*.06]);m.apply_translation((0,(a+b)/2,r));m.apply_transform(tm.transformations.rotation_matrix(t,[0,1,0]));add(id,ko,m,c)
def digits(id,ko,num,x,y,z,size,c='dark'):
 for i,d in enumerate(str(num)):
  for seg in ['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][int(d)]:
   j='abcdefg'.index(seg);a,b=[(0,1),(.5,.5),(.5,-.5),(0,-1),(-.5,-.5),(-.5,.5),(0,0)][j]
   box(id,ko,[x+size*(a+(i-(len(str(num))-1)/2)*1.55),y+b*size,z],np.array([.94,.13,.05] if a==0 else [.13,.94,.05])*size,c)
def save():
 scene=tm.Scene();parts=[]
 for id,(ko,c,meshes) in groups.items():
  m=tm.util.concatenate(meshes)
  assert len(m.faces) and np.isfinite(m.vertices).all()
  rgba=[*bytes.fromhex(C[c]),75 if c=='glass' else 255]
  mat=tm.visual.material.PBRMaterial(name=c,baseColorFactor=rgba,metallicFactor=.74 if c in ['metal','bright','gold','copper'] else 0,roughnessFactor=.19 if c in ['glass','lens','bright'] else .38,alphaMode='BLEND' if c=='glass' else 'OPAQUE',doubleSided=True)
  m.visual=tm.visual.TextureVisuals(material=mat)
  m.apply_scale(.001);scene.add_geometry(m,node_name=id,geom_name=id)
  parts.append(dict(key=id,name_ko=ko,nodes=[id],material=c,made=True))
 data=scene.export(file_type='glb',include_normals=True)
 (folder/(key+'.glb')).write_bytes(data)
 (folder/(key+'.glb.js')).write_text('export default "'+base64.b64encode(data).decode()+'";\n')
 library[key]=dict(id=key,name_ko=title,model=key+'.glb.js',units='m',up='+Y',bounds_mm=np.round(scene.bounds*1000,5).tolist(),parts=parts,ports=ports,parameters=params,approx_ko='교육용 생성 형상. 실측 및 실제 장비 교정용이 아님. '+' '.join(notes),sources=sources,sha256=hashlib.sha256(data).hexdigest())
up=[0,1,0];down=[0,-1,0];front=[0,0,1];right=[1,0,0];left=[-1,0,0]
start('spring','양 끝 고리 인장 용수철')
t=np.linspace(0,28*pi,673)
line('coil','나선 몸체',np.c_[9*np.cos(t),t*3.2/(2*pi),9*np.sin(t)],1.18)
for sign,base,id in [(-1,0,'bottom'),(1,44.8,'top')]:
 t=np.linspace(0,1.82*pi,56)
 line(id,'아래 고리' if sign<0 else '위 고리',[[9,base,0],[7,base+sign*3,0],*np.c_[6*np.cos(t),base+sign*(11+6*np.sin(t)),t*0]],1.18)
 port(id,'hook',[0,base+sign*11,0],[0,sign,0])
params=dict(turns=14,wire_mm=2.36,coil_span_mm=44.8);notes=['형상만으로 k를 추정할 수 없다.'];save()
start('ruler','150 mm 눈금자')
box('body','몸체',[75,0,0],[162,21,1.6],'bright',.6)
for i in range(151):
 h=7 if i%10==0 else 5 if i%5==0 else 3.2
 box('ticks','1 mm 눈금',[i,10-h/2,.84],[.16,h,.08],'dark')
 if i%10==0:digits('cm','cm 숫자',i//10,i,-1,.87,1.5)
box('edge','기준선',[75,-8,.84],[154,.4,.08],'blue')
port('zero','reference',[0,10,0],right);port('end','reference',[150,10,0],left);params={'detail_center_mm':[20,0,0],'detail_width_mm':40,'interval_mm':1,'divisions':150};save()
start('bob','단진자 추와 줄')
add('mass','추',tm.creation.icosphere(subdivisions=4,radius=16),'gold')
cyl('neck','추 머리',5,15,21,'metal')
line('wire','줄',[[0,21,0],[0,200,0]],.62,'dark')
add('loop','매듭',tm.creation.torus(major_radius=4,minor_radius=.75,major_sections=48,minor_sections=12).apply_translation([0,204,0]),'dark')
port('pivot','pivot',[0,204,0],up);port('center','mass_center',[0,0,0],down);params={'length_m':.204,'detail_center_mm':[0,0,0],'detail_width_mm':50};notes=['길이를 바꿀 때 줄만 조절하고 추 질량중심과 축 사이 거리를 다시 계산한다.'];save()
def volume(profile):
 return sum((b[1]-a[1])*(a[0]**2+a[0]*b[0]+b[0]**2)*64*math.sin(2*pi/64)/6 for a,b in zip(profile,profile[1:]))/1000
def smooth(profile):
 y=np.array([q[1] for q in profile]);z=np.unique(np.r_[y,np.linspace(y[0],y[-1],90)])
 return list(zip(PchipInterpolator(y,[q[0] for q in profile])(z),z))
def solve(fn,goal):
 lo,hi=1,40
 for i in range(55):
  mid=(lo+hi)/2
  if volume(smooth(fn(mid)))<goal:lo=mid
  else:hi=mid
 return smooth(fn(mid))
start('flask','50 mL 단일 표선 부피 플라스크')
p=solve(lambda r:[(r*.65,2),(r*.86,4),(r*.97,9),(r,16),(r*.96,24),(r*.83,32),(r*.59,40),(r*.32,47),(4.1,52),(4.1,88)],50)
lat('vessel','유리 몸체',[(0,0),(p[0][0]+1,0)]+[(r+1.25,y) for r,y in p]+[(5.35,102),(6.6,107),(7.3,109),(7.3,111),(5.4,111),(4.1,102)]+p[::-1]+[(0,2)],'glass')
cyl('mark','표선',5.48,87.75,88.25,'blue',r0=5.35)
lat('stopper','마개',[(0,101),(3.95,101),(5.25,111),(8,112),(8,121),(7,122),(0,122)],'blue')
grip('ribs','마개 홈',8,113,120,'aqua',24)
digits('capacity','표시 용량',50,0,20,max(r for r,y in p)+1.37,3,'blue')
params={'capacity_mL':50,'inner_profile_mm':p,'mark_mm':88};port('mouth','fill',[0,111,0],up);port('mark','level',[0,88,0],up);notes=['표선 아래 내부 다각형 회전체 부피 기준. 마개를 제거하고 사용.'];save()
start('pipette','5 mL 단일 표선 피펫')
p=solve(lambda r:[(.38,0),(.85,8),(1.6,27),(1.6,90),(r*.68,96),(r,101),(r,144),(r*.68,149),(1.6,155),(1.6,207)],5)
lat('tube','중공 유리관',[(r+(.5 if y<10 else .96),y) for r,y in p]+[(2.56,260),(1.6,260)]+p[::-1]+[(.88,0)],'glass')
for y in [207,245,248]:cyl('mark' if y==207 else 'bands','표선' if y==207 else '식별띠',2.63,y-.35,y+.35,'blue' if y==207 else 'aqua',r0=2.56)
digits('capacity','표시 용량',5,0,122,max(r for r,y in p)+1.03,2.8,'blue')
params={'detail_center_mm':[0,122,0],'detail_width_mm':76,'capacity_mL':5,'inner_profile_mm':p,'mark_mm':207};port('tip','liquid',[0,0,0],down);port('mouth','inlet',[0,260,0],up);notes=['내부 부피 기준. 잔류액·배출량 보정 없음. 임의 분취량용 가변 피펫이 아니다.'];save()
start('cuvette','광로 10 mm 큐벳')
box('bottom','바닥',[0,1.25,0],[12.5,2.5,12.5],'glass')
for s in [-1,1]:
 box('window_'+str(s+1),'입사창' if s<0 else '출사창',[s*5.625,23.75,0],[1.25,42.5,12.5],'glass')
 box('side','옆면',[0,23.75,s*5.625],[10,42.5,1.25],'glass')
 port('in' if s<0 else 'out','light',[6.25*s,15,0],[s,0,0])
box('frost','식별 영역',[0,39,6.27],[8,8,.04],'ivory')
port('mouth','fill',[0,45,0],up);params={'path_cm':1,'inner_width_mm':10,'bottom_mm':2.5,'depth_mm':42.5}
sources=['https://www.hellma.com/fileadmin/fos/Website/Broschueren_Flyer_Handhabung/Hellma_Analytics/Englisch/HA_Product_Catalog_Cuvettes_EN.PDF'];notes=['외형과 광로의 규격 참고. 창 높이와 바닥은 설계값.'];save()
def dial(id,ko,x,y,z,r,c='dark'):
 cyl(id,ko,r,z,z+2,'black',x,y,front=True)
 cyl(id+'cap',ko+' 손잡이',r*.92,z+2,z+9,c,x,y,front=True)
 box(id+'index',ko+' 지표',[x,y+.52*r,z+9.1],[r*.1,r*.65,.25],'white')
def terminal(id,x,y,z,c):
 ko='양극' if c=='red' else '음극'
 cyl(id,ko,5.5,z,z+4,c,x,y,r0=2,front=True)
 cyl(id+'ring',ko+' 금속 접점',3.1,z+4,z+4.6,'bright',x,y,r0=2,front=True)
 port(id,'electrical',[x,y,z+4.6],front)
def chassis(w,h,d):
 box('case','외함',[0,h/2,0],[w,h,d],'ivory',4)
 box('face','앞판',[0,h/2,d/2],[w-4,h-4,3],'dark',1.4)
 for x in [-w*.38,w*.38]:
  for z in [-d*.35,d*.35]:cyl('feet','받침',5,-3,0,'black',x,z)
 for i in range(9):box('vent','통풍구',[w/2,h*.65,-d*.25+i*d*.055],[.3,h*.36,1.8],'dark',.14)
def display(x,y,z,w,h):
 box('bezel','표시창 테두리',[x,y,z],[w+5,h+5,2],'black',.8)
 box('display','값 표시 영역',[x,y,z+1.1],[w,h,.5],'screen')
 port('display','readout',[x,y,z+1.4],front)
 params['display_mm']=[w,h]
start('timer','디지털 초시계')
box('shell','보호 외피',[0,0,0],[62,71,19],'dark',9)
box('trim','앞면',[0,0,8],[58,67,8],'blue',4)
display(0,5,12,46,21)
for i,x in enumerate([-20,0,20]):
 box(['split','mode','start'][i],['구간','모드','시작 및 정지'][i],[x,36,0],[13,6,10],'aqua' if i<2 else 'red',2)
for j in range(-2,3):box('slots','소리 구멍',[j*3,-20,12],[1.3,7-abs(j),.4],'black')
cyl('loop','목걸이 고리',6,-2,2,'dark',0,-38,3.8,True)
save()
start('source','가변 직류 전원 공급기')
chassis(164,90,178);display(-30,61,91,75,32)
for i in range(2):dial(['voltage','limit'][i],['전압 조절','전류 제한'][i],34+i*29,60,92,11,'metal')
terminal('positive',55,21,92,'red');terminal('negative',30,21,92,'black')
for xx in [30,55]:
 box('minus' if xx==30 else 'plus','음극 표시' if xx==30 else '양극 표시',[xx,33,91.65],[5,1,.22],'white')
box('plus','양극 표시',[55,33,91.65],[1,5,.22],'white')
for j in range(2):
 for t in np.linspace(-2.25,2.25,13):
  box('dialScale','조절 눈금',[34+j*29+13*math.sin(t),60+13*math.cos(t),91.7],[.85,.85,.3],'white')
box('switch','전원 스위치',[-60,20,93],[15,16,5],'aqua',2)
for i in range(3):cyl('light','상태등',1.8,91,93,'aqua',-30+8*i,22,front=True)
save()
start('ammeter','직류 전류계')
chassis(117,77,60);display(0,49,32,89,29)
terminal('negative',-37,15,32,'black');terminal('positive',37,15,32,'red')
for xx in [-37,37]:
 box('minus' if xx<0 else 'plus','음극 표시' if xx<0 else '양극 표시',[xx+(-10 if xx<0 else 10),15,31.65],[5,1,.22],'white')
box('plus','양극 표시',[47,15,31.65],[1,5,.22],'white')
dial('range','범위 조절',0,15,32,8,'blue');notes=['이상 전류계 모형. 단자와 측정 범위는 특정 장비의 배선 사양이 아니다.'];save()
start('resistor','축형 고정 저항기')
lat('film','저항 몸체',[(0,-3.3),(.85,-3.3),(1.2,-3.1),(1.27,-2.65),(1.27,-2.15),(1.12,-1.82),(1.12,1.82),(1.27,2.15),(1.27,2.65),(1.2,3.1),(.85,3.3),(0,3.3)],'ceramic')
for j,(y,c) in enumerate([(-2.5,'orange'),(-1.3,'black'),(-.15,'brown'),(2.35,'gold')]):
 r=1.27 if abs(y)>2 else 1.12
 cyl('band'+str(j),'색띠 '+str(j+1),r+.018,y-.2,y+.2,c,r0=r)
for i,s in enumerate([-1,1]):
 cyl('lead'+str(i),'리드 '+str(i+1),.24,min(3.3*s,16*s),max(3.3*s,16*s),'bright')
 port('lead'+str(i),'electrical',[0,16*s,0],[0,s,0])
params={'resistance_ohm':300,'tolerance_percent':5,'detail_center_mm':[0,0,0],'detail_width_mm':8};notes=['주황·검정·갈색·금색 4띠 고정값.'];save()
start('photometer','단일 셀 분광광도계')
box('base','바닥 외함',[0,8,0],[238,16,170],'dark',5)
box('housing','계기부',[-48,43,0],[142,58,169],'ivory',6)
box('deck','시료부',[71,32,0],[96,34,169],'ivory',5)
box('panel','조작부',[-48,45,84],[130,45,4],'blue',1.5)
display(-63,46,87,76,26);dial('wave','파장 선택',-4,45,87,12,'metal')
for i in [-1,1]:
 box('socket','셀 홀더',[71,67,10+i*14],[42,36,14.8],'dark',1)
 for j in [-1,1]:
  box('rails','셀 고정대',[71+i*14,67,10+j*5.6],[14.8,36,2],'dark')
for i in [-1,1]:
 for j in range(4):
  box('cooling','방열구',[71+i*12,49.15,-44-6*j],[20,.4,2],'dark')
box('floor','셀 받침',[71,50,10],[13.2,2,13.2],'black')
for i in [-1,1]:
 box('optics','광원 및 검출부',[71+i*33,66,10],[22,31,42],'blue',2)
 port('optics'+str(i),'light',[71+i*22,66,10],[-i,0,0])
port('seat','cuvette_base',[71,51,10],up);params['slot_mm']=13.2
notes=['광로와 삽입 위치를 위한 개념 외함. 파장 선택 광학계 및 차광 덮개 생략.'];save()
start('eyepiece','현미경 접안렌즈')
cyl('tube','삽입통',11.6,0,26,'metal',r0=9)
cyl('barrel','렌즈통',14,26,50,'black',r0=9)
cyl('band','식별띠',14.25,29,31,'aqua',r0=14)
grip('grip','잡는 홈',14,34,47,n=56)
lat('cup','눈받침',[(9,50),(14,50),(16,57),(15,58),(11,58),(9,53),(9,50)],'dark')
cyl('lens','눈렌즈',9,50,52,'lens')
port('eye','optical_axis',[0,52,0],up);port('socket','tube',[0,0,0],down)
notes=['광학 처방·배율·시야수는 외형에서 결정하지 않는다.'];save()
start('objective','현미경 대물렌즈')
lat('body','경통',[(0,0),(5,0),(6,1),(6,4),(10,11),(10,38),(9,40),(0,40)],'bright')
cyl('lens','앞렌즈',3.1,-.25,0,'lens')
cyl('thread','체결부',9,40,45,'metal',r0=6)
for i in range(8):cyl('rings','체결부 홈',9.35,40+i*.59,40.26+i*.59,'bright',r0=9)
grip('grip','조절 홈',10,31,37,'metal',58)
cyl('band','식별띠',10.12,13,15,'blue',r0=10)
digits('power','표시 배율',40,0,23,10.08,2.3)
port('tip','optical_axis',[0,-.25,0],down);port('turret','mount',[0,40,0],up)
params={'objective':40,'detail_center_mm':[0,3,0],'detail_width_mm':18};notes=['40배 표시용. 체결 홈은 나사 규격을 재현하지 않는다.'];save()
start('scale','대물 마이크로미터')
box('slide','유리 슬라이드',[0,0,0],[75,25,1],'glass',.18)
box('label','기록란',[-28,0,.505],[16,24,.02],'ivory')
cyl('ring','위치 찾기 원',3,.51,.515,'dark',0,0,2.92,True)
for i in range(101):
 h=.32 if i%10==0 else .22 if i%5==0 else .14
 box('ticks','10 µm 간격 눈금',[i*.01-.5,h/2,.501],[.0016,h,.002],'black')
port('center','reference',[0,0,.5],front);params={'span_mm':1,'divisions':100,'detail_center_mm':[0,.16,.501],'detail_width_mm':1.3}
sources=['https://www.muhwa-tech.com/products/muhwa-001mm-stage-micrometer-microscope-camera-calibration-slide'];notes=['75×25×1 mm, 1 mm 100분할 참고. 위치 원과 기록란은 예시.'];save()
start('slab','교체형 흡수판')
box('plate','흡수판',[0,0,0],[90,90,10],'metal',1)
for i in [-1,1]:port('entry' if i>0 else 'exit','beam',[0,0,5*i],[0,0,i])
params={'thickness_cm':1};notes=['기하 형상만 제공. 물질별 수치는 별도 표에서 선택하며 두께 변화는 Z축에만 적용한다.'];save()
start('counter','가상 계수기와 검출 헤드')
chassis(142,70,109);display(-20,41,56,77,25);dial('gain','감도 설정',43,41,57,10,'metal')
for i in range(3):box('keys','조작 키',[-48+i*19,14,57],[12,6,3],'aqua',1)
cyl('probe','검출관',16,-36,37,'metal',107,16,front=True)
for z in [-36,32]:cyl('collar','고정 고리',18,z,z+6,'dark',107,16,front=True)
cyl('sensor','검출면',14,38,38.4,'black',107,16,front=True)
port('sensor','beam',[107,16,38.4],front);notes=['계수기와 검출관은 독립 부품으로 배치. 실제 검출 효율·교정값 미포함.'];save()
start('station','지진 관측용 센서')
lat('case','원통형 외함',[(0,0),(68,0),(72,4),(72,15),(65,18),(65,90),(60,96),(0,96)],'blue')
cyl('rim','밀봉 테두리',66,83,88,'metal',r0=65)
cyl('cover','상부 덮개',54,96,99,'dark')
for i in range(3):
 a=2*pi*i/3;x,z=61*np.cos(a),61*np.sin(a)
 cyl('feet','수평 조절 받침',6,-9,1,'metal',x,z)
 cyl('screw','고정 나사',3.3,96,99,'bright',x*.77,z*.77)
cyl('connector','신호 단자',10,99,111,'metal',18,0,7)
for j in range(6):cyl('pins','단자 핀',.85,99,110,'gold',18+4*np.cos(j*pi/3),4*np.sin(j*pi/3))
cyl('level','수평계',8,99,102,'aqua',-20)
port('center','site',[0,-9,0],down);notes=['지진계 센서 외관만 제공. 내부 응답·핀 배열은 실제 장비 사양과 무관.'];save()
start('layer','균질 매질 표본 블록')
box('sample','매질 영역',[0,0,0],[140,48,80],'earth',.7)
port('a','path',[-70,0,0],left);port('b','path',[70,0,0],right)
notes=['경로 설정용 균질 매질 범위. 실제 지층 스캔이나 암석 표본이 아니다. 외형 길이와 진원 거리는 독립이다.'];save()
(folder/'catalog.json').write_text(json.dumps(library,ensure_ascii=False,indent=2)+'\n')
(folder/'catalog.js').write_text('export default '+json.dumps(library,ensure_ascii=False,separators=(',',':'))+';\n')
