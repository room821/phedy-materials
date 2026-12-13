"""Inspect actual exported meshes, not generator variables."""
import json
from pathlib import Path
import trimesh as tm
import numpy as np
root=Path('equipment/v1')
catalog=json.loads((root/'catalog.json').read_text())
for id,info in catalog.items():
 scene=tm.load(root/(id+'.glb'))
 for name,m in scene.geometry.items():
  assert m.is_volume,(id,name)
  assert np.isfinite(m.vertices).all()
 if id in ('ruler','scale'):
  ticks=scene.geometry['ticks'].split()
  centers=np.sort([m.centroid[0]*1e3 for m in ticks])
  assert len(centers)==info['parameters']['divisions']+1
  assert np.allclose(np.diff(centers),1 if id=='ruler' else .01,atol=.00002)
 if id=='cuvette':
  gap=(scene.geometry['window_2'].bounds[0,0]-scene.geometry['window_0'].bounds[1,0])*1000
  assert np.isclose(gap,10)
 if id in ('pipette','flask'):
  wall=scene.geometry['tube' if id=='pipette' else 'vessel']
  p=info['parameters']
  # Recover inner radii from the actual GLB vertices at every station.
  xyz=wall.vertices*1000
  profile=[]
  for _,h in p['inner_profile_mm']:
   vs=xyz[np.abs(xyz[:,1]-h)<.00004]
   rs=np.linalg.norm(vs[:,[0,2]],axis=1)
   profile.append((min(rs[rs>0.01]),h))
  volume=sum(32*np.sin(np.pi/32)*(y-x)*(a*a+a*b+b*b)/3000 for (a,x),(b,y) in zip(profile,profile[1:]))
  print(id,volume)
  assert abs(volume-p['capacity_mL'])<.0001
print('closed mesh / volume / optical path / pitch checks passed')
