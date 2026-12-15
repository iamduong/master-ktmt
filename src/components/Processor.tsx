/** Isometric processor on a printed circuit board. */
export default function Processor() {
  return <svg className="processor" viewBox="0 0 420 245" fill="none" aria-hidden="true">
    <defs>
      <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#788995" opacity=".35"/></pattern>
    </defs>
    <rect width="420" height="245" fill="url(#dots)"/>
    <g transform="translate(218 147) matrix(1 .48 -1 .48 0 0)">
      {[0,90,180,270].map(rotation => <g key={rotation} transform={`rotate(${rotation})`}>
        {[-40,-26,-12,4,20,35,49].map((x,i) => <g key={x} stroke={i%3===0?'#a98946':'#647580'} opacity=".76">
          <path d={`M${x} -56 v-${15+i*3} l${i%2?15:-15} -15 v-${i%3*12+9}`}/>
          <circle cx={x+(i%2?15:-15)} cy={-95-i*3-i%3*12} r="2.4" fill="#253441"/>
        </g>)}
      </g>)}
      <rect x="-67" y="-67" width="134" height="134" rx="7" fill="#202c38" stroke="#7b8990"/>
      <rect x="-60" y="-60" width="120" height="120" rx="4" fill="#50606a" stroke="#a5a790"/>
    </g>
    {[0,90,180,270].map(rotation => <g key={rotation} transform={`translate(218 130) matrix(1 .48 -1 .48 0 0) rotate(${rotation})`}>
      {Array.from({length:12},(_,i)=><path key={i} d={`M${i*8-45} -48 v-9 l3 -2 v-5`} stroke="#c6b48d" strokeWidth="3"/>)}
    </g>)}
    <path d="m119 127 99-48 99 48v12l-99 48-99-48z" fill="#323f48" stroke="#bac0b9"/>
    <path d="m119 127 99-48 99 48-99 48z" fill="#52606a" stroke="#c1c3b8"/>
    <path d="m133 119 85-41 85 41v10l-85 41-85-41z" fill="#37434d" stroke="#b9bbaa"/>
    <path d="m133 119 85-41 85 41-85 41z" fill="#68747a" stroke="#d1c7a8"/>
    <path d="m152 111 66-32 66 32v9l-66 32-66-32z" fill="#76633c" stroke="#e5bc64"/>
    <path d="m152 111 66-32 66 32-66 32z" fill="#c09a52" stroke="#f9d88e"/>
    <path d="m160 111 58-28 58 28-58 28z" stroke="#efd29c"/>
    <text transform="matrix(.97 .47 -.97 .47 218 117)" textAnchor="middle" fill="#443b2a" fontFamily="monospace" fontWeight="bold" fontSize="25">CPU</text>
    <g fill="#d6b366">{[[66,77],[335,67],[72,175],[343,174]].map(([x,y])=><path key={x} d={`M${x-3} ${y}h6m-3 -3v6`} stroke="currentColor" color="#aa986d"/>)}</g>
  </svg>
}
