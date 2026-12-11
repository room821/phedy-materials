// Pure historical-year utilities. Historical chronology has no year zero.
export const astronomical=y=>y>0?y:y+1;
export const historical=a=>a>0?a:a-1;
export const yearText=y=>y==null?'연도 미확인':y<0?`기원전 ${-y}년`:`${y}년`;
export function timeText(t){if(!t)return '미확인';if(t.year==null)return `${yearText(t.earliest)}~${yearText(t.latest)}경`;return yearText(t.year)+(t.approximate?'경':'');}
export function overlaps(time,year){const a=time?.start?.earliest,b=time?.end?.latest;return a!=null&&a<=year&&(b!=null?b>=year:time.open_end===true);}
export const fraction=(y,min,max)=>(astronomical(y)-astronomical(min))/(astronomical(max)-astronomical(min));
