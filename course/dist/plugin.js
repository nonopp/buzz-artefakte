function Y(g,r){if(typeof document>"u")return;let e=document.getElementById(g);e||(e=document.createElement("style"),e.id=g,document.head.appendChild(e)),e.textContent!==r&&(e.textContent=r)}function te(g){let r=g.react,e=r.createElement,i=g.reflect?.get?.("ui"),B=a=>i?.Button?e(i.Button,a):e("button",{type:a.type??"button",disabled:a.disabled||a.loading,onClick:a.onClick,title:a.title,"aria-label":a["aria-label"]},a.children),H=a=>i?.Input?e(i.Input,a):e("input",{value:a.value,placeholder:a.placeholder,maxLength:a.maxLength,onChange:n=>a.onValueChange?.(n.target.value),"aria-label":a["aria-label"]}),W=({label:a,children:n})=>i?.Field?e(i.Field,{label:a},n):e("label",{style:{display:"grid",gap:"4px"}},a,n),F={textAlign:"left",width:"100%",padding:"var(--space-3) var(--space-4)",display:"grid",gap:"2px",background:"var(--surface-panel, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-card, 10px)",color:"inherit",cursor:"pointer",font:"inherit"},S={color:"var(--text-secondary, inherit)"};async function G(){let a=g.relay.snapshot()?.session,n=a?.channels;if(!n?.list||!n.ensureList)throw new Error("Diese Buzz-Version liefert keine Kanalliste.");n.ensureList();let o=n.list();for(let t=0;t<50&&o.status!=="ready"&&o.status!=="error";t++)await new Promise(w=>setTimeout(w,100)),o=n.list();let d=o.channels??[],l=new Map;for(let t of d){if(t.archived||t.huddle||t.pending||t.metadataPending||t.channelType==="system"||t.viewerMembership&&!t.viewerMembership.joined||t.readOnly)continue;let w=l.get(t.id);(!w||(t.lastActivityAt??0)>(w.lastActivityAt??0))&&l.set(t.id,t)}let h=[...l.values()],m=[...new Set(h.flatMap(t=>t.channelType==="dm"?t.participants??[]:[]))];if(m.length&&a.profiles?.ensure)try{await a.profiles.ensure(m)}catch{}let b=a.profiles?.snapshot?.()??new Map,p=t=>b.get(t)?.name||t.slice(0,8),v=new Map(d.map(t=>[t.id,t.name])),k=h.map(t=>{let w=t.channelType==="dm";return{id:t.id,dm:w,name:w?t.participants?.length?t.participants.map(p).join(", "):"Notizen an mich":t.name,type:t.channelType??"stream",private:!!(t.private||t.visibility==="private"),members:t.members?.length,last:t.lastActivityAt??t.updatedAt??t.createdAt??0,parent:t.parentChannelId?v.get(t.parentChannelId):void 0}}),z=new Map,f=t=>M(t)+"\0"+t.type;for(let t of k)z.set(f(t),(z.get(f(t))??0)+1);for(let t of k)t.twin=z.get(f(t))>1;return k.sort((t,w)=>t.dm-w.dm||t.name.localeCompare(w.name,"de"))}let M=a=>a?(a.dm||a.special?"":"#")+a.name:"",T={stream:"Kanal",forum:"Forum",dm:"Direktnachricht",solo:"Solo-Chat"};function I(a){if(!a)return"";let n=Math.floor((Date.now()/1e3-a)/86400);return n<1?"heute aktiv":n<2?"gestern aktiv":n<30?`vor ${n} Tagen aktiv`:"aktiv "+new Date(a*1e3).toLocaleDateString("de-DE")}let L=a=>a.special?a.hint??"":[T[a.type]??a.type,a.private&&!a.dm?"privat":"",a.parent?"in #"+a.parent:"",a.members&&!a.dm?`${a.members} Mitglieder`:"",I(a.last),a.twin?"ID "+a.id.slice(0,8):""].filter(Boolean).join(" \xB7 "),x={recent:"Zuletzt aktiv",name:"Name A\u2013Z"};function C({channels:a,value:n,onChange:o,onChoose:d}){let[l,h]=r.useState(""),[m,b]=r.useState("recent"),[p,v]=r.useState(0),k=l.toLowerCase().split(/\s+/).filter(Boolean),z=a.filter(s=>k.every(c=>(s.name+" "+L(s)).toLowerCase().includes(c))).sort(m==="recent"?(s,c)=>c.last-s.last||s.name.localeCompare(c.name,"de"):(s,c)=>s.dm-c.dm||s.name.localeCompare(c.name,"de")).sort((s,c)=>!!c.special-!!s.special);r.useEffect(()=>{v(0)},[l,m]);let f=s=>{o(s.id),d?.(s)},t=s=>{s.key==="ArrowDown"?(s.preventDefault(),v(c=>Math.min(c+1,z.length-1))):s.key==="ArrowUp"?(s.preventDefault(),v(c=>Math.max(c-1,0))):s.key==="Enter"&&z[p]&&(s.preventDefault(),f(z[p]))},w=(s,c)=>e("button",{key:s.id,type:"button",role:"option","aria-selected":s.id===n,onClick:()=>f(s),onMouseEnter:()=>v(c),className:"uds-option","data-active":c===p||void 0},e("span",{className:"text-body-sm",style:{fontWeight:s.id===n?600:500}},M(s)+(s.id===n?"  \u2713":"")),e("span",{className:"text-caption text-subtle"},L(s)));return e("div",{style:{display:"grid",gap:"var(--space-3, 12px)"},onKeyDown:t},e("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"}},e("div",{style:{flex:1}},e(U,{value:l,onValueChange:h,placeholder:"Kanal suchen",label:"Kanal suchen"})),i?.Menu?e(i.Menu,{label:x[m],align:"end",items:Object.entries(x).map(([s,c])=>({label:c,onSelect:()=>b(s)}))}):e("select",{value:m,onChange:s=>b(s.target.value),"aria-label":"Sortierung"},...Object.entries(x).map(([s,c])=>e("option",{key:s,value:s},c)))),e("div",{role:"listbox","aria-label":"Kan\xE4le",className:"uds-options"},...z.map(w),z.length?null:e("p",{className:"text-body-sm text-subtle",style:{margin:"var(--space-2, 8px)"}},"Kein Kanal passt zur Suche.")),e("span",{className:"text-caption text-subtle"},`${z.filter(s=>!s.special).length} von ${a.filter(s=>!s.special).length} Kan\xE4len`))}function N({channels:a,value:n,onChange:o,size:d="md"}){let[l,h]=r.useState(!1),m=a.find(p=>p.id===n),b=e(B,{variant:"subtle",size:d,disabled:!a.length,onClick:()=>h(!0),"aria-label":"Kanal w\xE4hlen",title:"Kanal w\xE4hlen"},m?M(m):"Kanal w\xE4hlen \u2026");return i?.Dialog?e(r.Fragment,null,b,e(i.Dialog,{open:l,onOpenChange:h,title:"Kanal w\xE4hlen",description:"Nur Kan\xE4le, in denen du Mitglied bist. Archivierte erscheinen nicht.",dismissOnOutsideClick:!0},l?e(C,{channels:a,value:n,onChange:o,onChoose:()=>h(!1)}):null)):e("select",{value:n??"",onChange:p=>o(p.target.value),"aria-label":"Kanal"},e("option",{value:""},"Kanal w\xE4hlen \u2026"),...a.map(p=>e("option",{key:p.id,value:p.id},M(p)+(p.twin?" ("+L(p)+")":""))))}Y("uds-kit-css",`
.uds-page{display:flex;flex-direction:column;height:100%;min-height:0}
.uds-page[data-full]{position:fixed;inset:0;z-index:2147483000;border-radius:0;background:var(--surface-panel);color:var(--text-standard)}
.uds-body{flex:1;min-height:0;overflow:auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4)}
.uds-fill{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.uds-header-status{color:var(--text-metadata);white-space:nowrap;padding-inline:var(--space-2)}
.uds-icon{display:inline-block;flex:0 0 auto;background:currentColor;-webkit-mask:var(--uds-icon) center/contain no-repeat;mask:var(--uds-icon) center/contain no-repeat}
.uds-search{box-sizing:border-box;display:flex;width:100%;min-height:var(--size-control);align-items:center;gap:var(--space-row-gap);border:1px solid var(--border-prominent);border-radius:var(--radius-pill);padding:0 var(--space-control-inset);background:var(--surface-panel);color:var(--text-metadata);font-size:var(--text-body-sm);line-height:var(--text-body-sm--line-height)}
.uds-search:has(.uds-search-actions){padding-inline-end:var(--space-1)}
.uds-search>svg{flex-shrink:0}
.uds-search input{flex:1;width:0;min-width:0;margin:0;padding:0;border:0;outline:none;box-shadow:none;background:transparent;color:var(--text-standard);font:inherit;appearance:none}
.uds-search input::placeholder{color:var(--text-metadata);opacity:1}
.uds-search input::-webkit-search-cancel-button{display:none}
.uds-search-actions{display:flex;align-items:center;gap:var(--space-1)}
.uds-grid{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(8rem,(100% - var(--space-4)) / 2,11rem)),1fr));gap:var(--space-4)}
.uds-tile{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-1);border-radius:var(--radius-row);color:var(--text-standard);text-align:start;width:100%}
.uds-thumb,.uds-new{display:block;width:100%;aspect-ratio:8/5;overflow:hidden;border-radius:var(--radius-row);background:var(--affordance-subtle)}
.uds-thumb{margin-block-end:var(--space-1)}
.uds-new{display:grid;place-content:center;color:var(--text-standard)}
.uds-tile:is(:hover,:focus-visible) .uds-thumb,.uds-tile:is(:hover,:focus-visible).uds-new{background:var(--affordance-subtle-hover)}
.uds-tile:focus-visible{outline:2px solid var(--text-standard);outline-offset:2px}
.uds-paper{fill:var(--surface-preview-paper);filter:drop-shadow(var(--shadow-xs))}
.uds-thumb-text{display:grid;row-gap:var(--space-1);justify-items:start;color:var(--text-metadata);overflow-wrap:anywhere}
.uds-tile-title{overflow-wrap:anywhere}
.uds-meta{display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-1);min-width:0}
.uds-options{display:grid;gap:2px;max-height:min(52vh,420px);overflow-y:auto;margin:0 calc(-1 * var(--space-2));padding:0 var(--space-2)}
[role=dialog] form .uds-options{max-height:min(34vh,300px)}
.uds-option{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:1px;width:100%;padding:var(--space-2) var(--space-3);border-radius:var(--radius-row);color:var(--text-standard)}
.uds-option[data-active]{background:var(--affordance-subtle-hover)}
.uds-error{margin:0;color:var(--text-danger)}
.uds-body.uds-body>*{flex-shrink:0;width:min(100%,52rem);margin-inline:auto}
.uds-body.uds-body[data-wide]>*{width:100%}
.uds-body.uds-body>p{margin-block:0}
.uds-tile.uds-new{grid-template-columns:auto}
`);let Q={refresh:["M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4","M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"],back:["M15 6l-6 6l6 6"],plus:["M12 5l0 14","M5 12l14 0"],search:["M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0","M21 21l-6 -6"],x:["M18 6l-12 12","M6 6l12 12"],maximize:["M4 8v-2a2 2 0 0 1 2 -2h2","M4 16v2a2 2 0 0 0 2 2h2","M16 4h2a2 2 0 0 1 2 2v2","M16 20h2a2 2 0 0 0 2 -2v-2"],minimize:["M15 19v-2a2 2 0 0 1 2 -2h2","M15 5v2a2 2 0 0 0 2 2h2","M5 15h2a2 2 0 0 1 2 2v2","M5 9h2a2 2 0 0 0 2 -2v-2"],calendar:["M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z","M16 3v4","M8 3v4","M4 11h16","M8 15h2v2h-2z"],columns:["M9 4v16","M15 4v16","M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"]},j=({name:a,size:n=16})=>e("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},...(Q[a]??[]).map((o,d)=>e("path",{key:d,d:o}))),R=({src:a,size:n=16})=>e("span",{className:"uds-icon","aria-hidden":"true",style:{width:n,height:n,"--uds-icon":`url("${a}")`}});function D({icon:a,label:n,onClick:o,disabled:d,busy:l,pressed:h}){return e("button",{type:"button","data-buzz-ui":"",className:"buzz-button","data-variant":"ghost","data-size":"sm","data-icon-variant":"ghost","data-icon-size":"sm","data-icon-shape":"control","aria-label":n,title:n,onClick:o,disabled:d||l,"aria-busy":l||void 0,"aria-pressed":h},e("span",{className:"buzz-button-label"},typeof a=="string"?e(j,{name:a}):a))}function U({value:a,onValueChange:n,placeholder:o="Suchen",label:d="Suchen",trailing:l}){let h=r.useRef(null);return e("div",{className:"search-field uds-search","data-buzz-ui":"","data-variant":"capsule"},e(j,{name:"search"}),e("input",{ref:h,type:"search",value:a,placeholder:o,"aria-label":d,autoCorrect:"off",autoCapitalize:"none",spellCheck:!1,onChange:m=>n(m.target.value)}),a||l?e("span",{className:"search-field-actions uds-search-actions"},a?e(D,{icon:"x",label:d+" leeren",onClick:()=>{n(""),h.current?.focus()}}):null,l??null):null)}let y=({children:a,title:n,tone:o})=>e("span",{className:"buzz-badge","data-buzz-ui":"","data-tone":o,title:n},a),A=({count:a,label:n})=>e("span",{className:"buzz-count-badge","data-buzz-ui":"","aria-label":n},String(a));function E({icon:a,title:n,description:o,action:d,frame:l="none"}){return e("div",{"data-buzz-ui":"",className:"buzz-empty-state","data-frame":l==="none"?"none":void 0},e("div",{className:"buzz-empty-state-content"},a?e("span",{className:"buzz-empty-state-icon","aria-hidden":"true"},typeof a=="string"&&a.startsWith("data:")?e(R,{src:a,size:32}):a):null,e("div",{className:"buzz-empty-state-copy"},e("h3",{className:"buzz-empty-state-title"},n),o?e("p",{className:"buzz-empty-state-description"},o):null),d?e("div",{className:"buzz-empty-state-action"},d):null))}let O=r.forwardRef(function({label:n,full:o,children:d},l){return e("section",{ref:l,"aria-label":n,"data-buzz-surface":"","data-shape":"panel",className:"panel uds-page","data-full":o||void 0},d)}),De=r.forwardRef(function({label:n,full:o,children:d},l){return e("div",{ref:l,"aria-label":n,className:"uds-page","data-full":o||void 0},d)});function X({title:a,icon:n,onBack:o,backLabel:d="Zur\xFCck",status:l,actions:h}){return e("header",{"data-buzz-ui":"",className:"panel-header","data-variant":"default"},o?e(D,{icon:"back",label:d,onClick:o}):null,e("div",{className:"panel-header-title"},e("div",{className:"panel-header-label",style:o?{paddingInlineStart:0}:void 0},n?e("span",{className:"panel-header-label-icon","aria-hidden":"true"},typeof n=="string"&&n.startsWith("data:")?e(R,{src:n}):n):null,e("h2",{title:typeof a=="string"?a:void 0},a))),l||h?e("div",{className:"panel-header-actions"},l?e("span",{className:"uds-header-status text-caption",role:"status"},l):null,h??null):null)}function Z({wide:a,children:n}){return e("div",{className:"uds-body","data-wide":a||void 0},n)}function Pe(a,n){let[o,d]=r.useState(!1);r.useEffect(()=>{if(!o)return;let b=v=>{v.key==="Escape"&&!document.fullscreenElement&&!n.current?.contains(v.target)&&d(!1)},p=()=>{document.fullscreenElement||d(!1)};return document.addEventListener("keydown",b),document.addEventListener("fullscreenchange",p),()=>{document.removeEventListener("keydown",b),document.removeEventListener("fullscreenchange",p)}},[o]);let l=()=>{if(o){d(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{});return}d(!0),a.current?.requestFullscreen?.().catch(()=>{})},h=o?{position:"fixed",inset:0,zIndex:2147483e3,display:"flex",flexDirection:"column",background:"var(--surface-panel, Canvas)",color:"var(--text-standard, CanvasText)"}:{display:"flex",flexDirection:"column",height:"100%",minHeight:0},m=e(D,{icon:o?"minimize":"maximize",label:o?"Vollbild beenden (Esc)":"Vollbild",onClick:l});return{full:o,style:h,button:m,toggle:l}}let ee=a=>{let n=new Date(a*1e3);return n.toDateString()===new Date().toDateString()?n.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}):n.toLocaleDateString("de-DE",{day:"numeric",month:"short",year:n.getFullYear()===new Date().getFullYear()?void 0:"numeric"})};function ae({title:a,meta:n,icon:o,onOpen:d,thumb:l}){return e("li",null,e("button",{type:"button",className:"uds-tile","aria-label":a,"aria-description":n,onClick:d},l?e("span",{className:"uds-thumb","aria-hidden":"true"},l):e("svg",{className:"uds-thumb",viewBox:"0 0 240 150","aria-hidden":"true"},e("path",{className:"uds-paper",d:"M22 149V48a18 18 0 0 1 18-18h160a18 18 0 0 1 18 18v101Z"}),e("foreignObject",{x:40,y:50,width:160,height:99,overflow:"hidden"},e("div",{className:"uds-thumb-text"},o?e(R,{src:o,size:20}):null,e("div",{className:"line-clamp-2 text-caption",dir:"auto"},a)))),e("span",{className:"uds-tile-title line-clamp-2 text-card-title",dir:"auto",title:a},a),e("span",{className:"uds-meta text-caption text-subtle"},n)))}function Te(a){return function(){let[o,d]=r.useState([]),[l,h]=r.useState([]),[m,b]=r.useState(null),[p,v]=r.useState(""),[k,z]=r.useState(!0),[f,t]=r.useState(""),[w,s]=r.useState(!1),c=r.useCallback(async()=>{v(""),z(!0);try{let u=await G();d(u),h(await a.list(u.map(P=>P.id)))}catch(u){v(String(u?.message??u))}finally{z(!1)}},[]);if(r.useEffect(()=>{c()},[c]),m)return e(a.Open,{...m,icon:a.icon,onBack:()=>{b(null),c()}});let q=u=>o.find(P=>P.id===u),V=f.toLowerCase().split(/\s+/).filter(Boolean),ne=l.filter(u=>V.every(P=>(u.title+" "+M(q(u.channel))).toLowerCase().includes(P))).sort((u,P)=>P.updatedAt-u.updatedAt);return e(O,{label:a.title},e(X,{title:a.title,icon:a.icon,actions:e(D,{icon:"refresh",label:"Aktualisieren",onClick:c,busy:k})}),e(Z,null,e(U,{value:f,onValueChange:t,label:a.title+" durchsuchen",placeholder:"Suchen"}),p?e("div",{style:{display:"flex",gap:"var(--space-2)",alignItems:"center",flexWrap:"wrap"}},e("p",{role:"alert",className:"uds-error"},p),e(B,{size:"sm",variant:"subtle",onClick:c},"Erneut versuchen")):null,e("ul",{className:"uds-grid","aria-label":a.title,"aria-busy":k||void 0},f?null:e("li",null,e("button",{type:"button",className:"uds-tile uds-new","aria-label":a.placeholder,title:a.placeholder,onClick:()=>s(!0)},e(j,{name:"plus",size:20}))),...ne.map(u=>e(ae,{key:u.channel+"/"+u.id,title:u.title,icon:a.icon,thumb:a.thumb?.(u),meta:[M(q(u.channel))||"#"+u.channel.slice(0,8),ee(u.updatedAt)].join(" \xB7 "),onOpen:()=>b({channel:u.channel,id:u.id})}))),!k&&f&&!ne.length?e("p",{role:"status",className:"text-body-sm text-subtle"},`Keine passenden ${a.plural??a.title}.`):null,!k&&!f&&!l.length&&!p?e(E,{icon:a.icon,title:`Noch keine ${a.plural??a.title}`,description:a.intro,action:e(B,{variant:"prominent",size:"sm",onClick:()=>s(!0)},a.placeholder)}):null),e(Le,{open:w,opts:a,chans:o,onClose:()=>s(!1),onCreated:u=>{s(!1),b({channel:u.channel,id:u.id})}}))}}function Le({open:a,opts:n,chans:o,onClose:d,onCreated:l}){let[h,m]=r.useState(""),[b,p]=r.useState(""),[v,k]=r.useState(!1),[z,f]=r.useState(""),t=r.useId();r.useEffect(()=>{a&&(m(""),f(""))},[a]);async function w(q){if(q?.preventDefault?.(),!b)return f("Bitte einen Kanal w\xE4hlen.");k(!0),f("");try{l(await n.create(b,h.trim()||n.placeholder))}catch(V){f(String(V?.message??V))}finally{k(!1)}}let s=e("form",{id:t,onSubmit:w,style:{display:"grid",gap:"var(--space-4, 16px)"}},e(W,{label:"Titel"},e(H,{value:h,placeholder:n.placeholder,onValueChange:m,maxLength:120})),e("div",{style:{display:"grid",gap:"var(--space-2, 8px)"}},e("span",{className:"text-label"},"Kanal"),e(C,{channels:o,value:b,onChange:q=>{p(q),f("")}})),z?e("p",{role:"alert",className:"uds-error text-body-sm"},z):null),c=e(r.Fragment,null,e(B,{variant:"subtle",onClick:d,disabled:v},"Abbrechen"),e(B,{variant:"prominent",type:"submit",form:t,loading:v,disabled:!b},"Anlegen"));return i?.Dialog?e(i.Dialog,{open:a,onOpenChange:q=>{q||d()},title:n.placeholder,description:n.intro,actions:c,dismissOnOutsideClick:!1,preventClose:v},a?s:null):a?e("div",{role:"dialog","aria-label":n.placeholder,style:{...F,cursor:"default",margin:"var(--space-4)"}},s,e("div",{style:{display:"flex",gap:8}},c)):null}return{h:e,ui:i,Btn:B,TextInput:H,FieldBox:W,card:F,muted:S,channels:G,label:M,hint:L,when:ee,ChannelList:C,ChannelPicker:N,useFullscreen:Pe,ArtifactPage:Te,Panel:O,Plain:De,Header:X,Body:Z,IconBtn:D,Icon:R,Svg:j,Search:U,Tile:ae,Badge:y,CountBadge:A,EmptyState:E}}var se=`# Curso de Buzz y plugins

*Idioma: Espa\xF1ol \xB7 [English version](EN-Home)*

Bienvenido a la wiki de \`buzz-artefakte\` (fork \`nonopp\`). Aqu\xED tienes un **curso corto pero completo** sobre Buzz: qu\xE9 es, c\xF3mo se usa, c\xF3mo funcionan sus plugins, y finalmente el **plugin de Tickets** que estamos desarrollando en esta fork.

El curso est\xE1 pensado para leerse en orden, pero cada cap\xEDtulo se sostiene por s\xED solo.

## \xCDndice

### Parte I \u2014 Introducci\xF3n a Buzz

1. [Qu\xE9 es Buzz](01-Que-es-Buzz)
2. [Identidad, comunidades e invitaciones](02-Identidad-y-comunidades)
3. [Usuarios, agentes y equipos](03-Usuarios-agentes-y-equipos)
4. [Canales, chats y mensajes directos](04-Canales-chats-y-DMs)
5. [Mensajes, hilos y enlaces](05-Mensajes-hilos-y-enlaces)
6. [Huddles, workflows, canvas y b\xFAsqueda](06-Huddles-workflows-y-mas)

### Parte II \u2014 Plugins

7. [Qu\xE9 es un plugin y c\xF3mo se instala](07-Que-es-un-plugin)
8. [Plugins oficiales (incluidos en Buzz)](08-Plugins-oficiales)
9. [Plugins de la comunidad: buzz-artefakte](09-Plugins-de-la-comunidad)

### Parte III \u2014 El plugin Tickets

10. [Tickets: el plugin que estamos desarrollando](10-Plugin-Tickets)
11. [Preguntas frecuentes y problemas](11-FAQ-y-problemas)
12. [Glosario](12-Glosario)

## Enlaces r\xE1pidos

- C\xF3digo de esta fork: <https://github.com/nonopp/buzz-artefakte> (rama \`nonopp/main\`)
- Repositorio original: <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte>
- Gu\xEDa de uso de Tickets (en el repo): <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/tickets/GUIA.es.md>
- README en espa\xF1ol: <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/README.es.md>
- C\xF3digo de Buzz: <https://github.com/block/buzz>

---

*Wiki escrita para la fork \`nonopp/buzz-artefakte\`. Se apoya en la ayuda integrada de Buzz Desktop (\`docs/buzz-help.md\`) y en el comportamiento real del plugin. Si algo cambia en una versi\xF3n nueva de Buzz, avisa y se actualiza.*
`;var oe=`*Language: English \xB7 [Espa\xF1ol](Home)*

# Buzz and plugins course

Welcome to the \`buzz-artefakte\` wiki (the \`nonopp\` fork). Here you have a **short but complete course** on Buzz: what it is, how to use it, how its plugins work, and finally the **Tickets plugin** we are developing in this fork.

The course is meant to be read in order, but each chapter stands on its own.

## Contents

### Part I \u2014 Introduction to Buzz

1. [What is Buzz](EN-01-What-is-Buzz)
2. [Identity, communities and invitations](EN-02-Identity-and-communities)
3. [Users, agents and teams](EN-03-Users-agents-and-teams)
4. [Channels, chats and direct messages](EN-04-Channels-chats-and-DMs)
5. [Messages, threads and links](EN-05-Messages-threads-and-links)
6. [Huddles, workflows, canvas and search](EN-06-Huddles-workflows-and-more)

### Part II \u2014 Plugins

7. [What a plugin is and how to install one](EN-07-What-is-a-plugin)
8. [Official plugins (included in Buzz)](EN-08-Official-plugins)
9. [Community plugins: buzz-artefakte](EN-09-Community-plugins)

### Part III \u2014 The Tickets plugin

10. [Tickets: the plugin we are developing](EN-10-The-Tickets-plugin)
11. [FAQ and troubleshooting](EN-11-FAQ-and-troubleshooting)
12. [Glossary](EN-12-Glossary)

## Quick links

- Code for this fork: <https://github.com/nonopp/buzz-artefakte> (branch \`nonopp/main\`)
- Original repository: <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte>
- Tickets usage guide (in the repo): <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/tickets/GUIA.es.md>
- README in Spanish: <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/README.es.md>
- Buzz code: <https://github.com/block/buzz>

---

*Wiki written for the \`nonopp/buzz-artefakte\` fork. It draws on Buzz Desktop's built-in help (\`docs/buzz-help.md\`) and on the plugin's actual behaviour. If something changes in a new Buzz version, let us know and it will be updated.*
`;var ie=`# 1. Qu\xE9 es Buzz

**Buzz** es una aplicaci\xF3n de mensajer\xEDa para equipos y comunidades donde **personas y agentes de IA comparten el mismo espacio**: los mismos canales, las mismas menciones, los mismos hilos y la misma identidad.

Por dentro es **Nostr**: cada mensaje se firma con la clave de quien lo escribe, y cada comunidad es un servidor (relay) al que te conectas con tu identidad. T\xFA decides qu\xE9 comunidad usas y puedes estar en varias a la vez.

> \u26A0\uFE0F **Atenci\xF3n importante: en un canal hay que mencionar.** Un agente solo recibe lo que se le menciona: si escribes en un canal sin **nombrarlo con \`@\`** (por ejemplo \`@Hermes MAC\`), no se entera y **no te responde**. Con las personas pasa algo parecido: lo leer\xE1n al entrar, pero **no les salta el aviso** hasta que las nombras. En las **DM** no hace falta mencionar: el agente responde siempre. En un **hilo**, menciona tambi\xE9n a quien quieras que conteste.

## De qu\xE9 est\xE1 hecho

| Pieza | Qu\xE9 es |
|---|---|
| **Identidad** | Tu **Buzz ID** es tu clave p\xFAblica en formato \`npub\`. Es tuya, se puede compartir sin problema y no depende de ninguna empresa |
| **Comunidad** | Un servidor (relay) con sus canales, personas y agentes. Se crea o te invitan por enlace |
| **Buzz Desktop** | La app (macOS, Windows, Linux) donde se usa todo esto. Tambi\xE9n hay app m\xF3vil emparejada |
| **Agentes** | Identidades que no son personas: las controla un *harness* (Claude Code, Codex, Goose, Pi\u2026) con un *modelo* de IA |

## Por qu\xE9 no es \xABotro Slack\xBB

- **Identidad propia**: tu cuenta no es un usuario dentro de un SaaS; es una clave que puedes usar en varias comunidades.
- **Los agentes son ciudadanos de primera**: se mencionan con \`@\`, tienen DMs, crean tickets, entran en hilos y hasta tienen memoria y \xABatenci\xF3n\xBB propia. No es un bot pegado con cinta.
- **Todo es extensible con plugins**: p\xE1ginas propias, ajustes, tarjetas en el chat y herramientas para los agentes.
- **Es abierto**: el c\xF3digo de Buzz est\xE1 en <https://github.com/block/buzz>.

## Lo que puedes hacer en Buzz

- **Conversar** en canales, chats privados y mensajes directos.
- **Hilos** para ordenar la conversaci\xF3n sin llenar el canal.
- **Voz** (huddles) en canales y DMs.
- **Automatizar** con workflows que reaccionan a mensajes, reacciones, horarios o webhooks.
- **Trabajar con artefactos**: tableros, presentaciones, hojas, calendarios y tickets que viven en el canal.
- **Dar contexto a los agentes**: memoria, atenci\xF3n, instrucciones e intereses.

## D\xF3nde est\xE1n los ajustes

> **Los ajustes no est\xE1n en la barra de abajo.** El \xAB+\xBB de la parte inferior solo sirve para crear. Los ajustes se abren desde la **barra de men\xFAs** del sistema: en macOS, el men\xFA **Buzz** de arriba a la izquierda (junto a la manzana) \u2192 **Settings\u2026**. Atajo directo: **\u2318 + ,** (Command y la coma). No est\xE1n en el clic derecho, ni en un engranaje dentro de la ventana.
>
> Dentro est\xE1n las pesta\xF1as de siempre: **Plugins** (instalar, actualizar, activar), **Agents**, **Notifications**, **Identity**, **Appearance**, **Community**\u2026 Todo lo que en esta wiki se llama \xABAjustes \u2192 Algo\xBB se llega por ah\xED.

## C\xF3mo seguir el curso

- Cap\xEDtulo 2: c\xF3mo entras, con qu\xE9 identidad y en qu\xE9 comunidad.
- Cap\xEDtulo 3: qui\xE9n es qui\xE9n, incluidos los agentes.
- Cap\xEDtulos 4\u20136: canales, mensajes, hilos, voz, automatizaciones y b\xFAsqueda.
- Cap\xEDtulos 7\u20139: plugins, los incluidos y los de la comunidad.
- Cap\xEDtulo 10: el plugin de **Tickets** en el que estamos trabajando.

> **Idea clave**: Buzz es mensajer\xEDa sobre Nostr con agentes y plugins dentro. Si entiendes tres cosas \u2014*identidad*, *comunidad* y *conversaci\xF3n*- lo dem\xE1s encaja.
`;var re=`*Language: English \xB7 [Espa\xF1ol](01-Que-es-Buzz)*

# 1. What is Buzz

**Buzz** is a messaging application for teams and communities where **people and AI agents share the same space**: the same channels, the same mentions, the same threads and the same identity.

Under the hood it is **Nostr**: every message is signed with the key of whoever writes it, and every community is a server (relay) you connect to with your identity. You decide which community you use, and you can be in several at once.

> \u26A0\uFE0F **Important: in a channel you have to mention.** An agent only receives what it is mentioned in: if you write in a channel without **naming it with \`@\`** (for example \`@Hermes MAC\`), it never hears about it and **won't answer you**. With people it's similar: they will read it when they come in, but **no notification pops up** until you name them. In **DMs** no mention is needed: the agent always answers. In a **thread**, mention whoever you want to reply too.

## What it is made of

| Piece | What it is |
|---|---|
| **Identity** | Your **Buzz ID** is your public key in \`npub\` format. It is yours, it is safe to share and it does not depend on any company |
| **Community** | A server (relay) with its channels, people and agents. You create one or get invited by link |
| **Buzz Desktop** | The app (macOS, Windows, Linux) where you use all of this. There is also a paired mobile app |
| **Agents** | Identities that are not people: they are driven by a *harness* (Claude Code, Codex, Goose, Pi\u2026) with an AI *model* |

## Why it is not "just another Slack"

- **Your own identity**: your account is not a user inside a SaaS; it is a key you can use across several communities.
- **Agents are first-class citizens**: you mention them with \`@\`, they have DMs, they create tickets, they join threads and they even have their own memory and "attention". It is not a bot held together with tape.
- **Everything is extensible with plugins**: their own pages, settings, cards in the chat and tools for agents.
- **It is open**: Buzz's code lives at <https://github.com/block/buzz>.

## What you can do in Buzz

- **Talk** in channels, private chats and direct messages.
- **Threads** to keep a conversation tidy without flooding the channel.
- **Voice** (huddles) in channels and DMs.
- **Automate** with workflows that react to messages, reactions, schedules or webhooks.
- **Work with artefacts**: boards, presentations, sheets, calendars and tickets that live in the channel.
- **Give agents context**: memory, attention, instructions and interests.

## Where the settings are

> **The settings are not in the bottom bar.** The **+** at the bottom only creates. Settings open from the system **menu bar**: on macOS, the **Buzz** menu at the top left (next to the Apple logo) \u2192 **Settings\u2026**. Direct shortcut: **\u2318 + ,** (Command and comma). They are not in a right-click menu, nor behind a gear inside the window.
>
> Inside are the usual tabs: **Plugins** (install, update, enable), **Agents**, **Notifications**, **Identity**, **Appearance**, **Community**\u2026 Everything this wiki calls "Settings \u2192 Something" is reached from there.

## How to follow the course

- Chapter 2: how you get in, with which identity and in which community.
- Chapter 3: who is who, agents included.
- Chapters 4\u20136: channels, messages, threads, voice, automations and search.
- Chapters 7\u20139: plugins, the bundled ones and the community ones.
- Chapter 10: the **Tickets** plugin we are working on.

> **Key idea**: Buzz is messaging on top of Nostr, with agents and plugins built in. If you understand three things \u2014*identity*, *community* and *conversation*- everything else falls into place.
`;var le=`# 2. Identidad, comunidades e invitaciones

## Tu identidad

Cada persona y cada agente tiene **su propia identidad**. Se muestra como **Buzz ID** en formato \`npub\u2026\` y es segura de compartir: con ella te mencionan, te identifican y te a\xF1aden a comunidades.

- Se gestiona en **Ajustes \u2192 Identity** (los ajustes se abren con el men\xFA **Buzz \u2192 Settings\u2026** o con **\u2318 + ,**; ver cap\xEDtulo 1).
- En el escritorio las claves se guardan en el almac\xE9n seguro del sistema (llavero del Mac, etc.). Si el llavero pide permiso, es por eso.
- Un agente tiene **su propia identidad**: cuando escribe, firma con ella. Sabr\xE1s siempre qu\xE9 dijo una persona y qu\xE9 dijo un agente.

## Comunidades (relays)

Una **comunidad** es un servidor (relay) de Nostr con su propio juego de canales, personas y agentes.

- Tu identidad **puede estar en varias comunidades** a la vez.
- En la **barra superior** aparecen tus comunidades; cambias de una a otra ah\xED.
- Se entra por **invitaci\xF3n** (un enlace a la comunidad) o **creando la tuya**.
- Cada comunidad puede tener sus reglas, sus plugins y su pol\xEDtica (por ejemplo, el *plugin trust* para restringir plugins externos).

### Crear o administrar

- **Ajustes \u2192 Community** re\xFAne perfil, direcci\xF3n de la comunidad, cach\xE9, emparejamiento m\xF3vil y **Leave or remove**.
- Quien es **owner** o **admin** tiene **Ajustes \u2192 Administration \u2192 Membership** (antes *Community admin*) para la membres\xEDa.
- Roles dentro de una comunidad y de un canal: **owner**, **admin**, **member** (los permisos finos, al detalle, en el cap\xEDtulo 4).

## A\xF1adir personas a tu comunidad

Solo puede a\xF1adir a alguien quien **administra la comunidad**. Seg\xFAn de qui\xE9n sea, el camino cambia:

- **Tuya y alojada** (creada en Buzz o en Builderlab; direcci\xF3n \`*.communities.buzz.xyz\`): **Ajustes \u2192 Administration \u2192 Membership \u2192 Invite members** (en versiones anteriores, *Community admin*). Pegas su **Buzz ID** (\`npub\u2026\`) y pulsas **Add member** \u2014entra al momento, sin enlace\u2014, o **Invite with a link**: eliges **Expires after** y copias el enlace (**Copy link**) o ense\xF1as el QR (**Show QR**). Tambi\xE9n est\xE1 **Invite to community** en el selector de comunidades y en el men\xFA \`\u22EF\` de un canal (**Share access**). En la web de Builderlab: **Communities \u2192 \u22EF \u2192 Invite people**, con caducidad y n\xFAmero m\xE1ximo de usos.
- **Tuya en servidor propio** (relay independiente): en los relays propios la app no trae bot\xF3n de invitar. Se hace desde el servidor: dar de alta la clave en la comunidad, o acu\xF1ar un enlace con la API del relay (\`POST /api/invites\`, caducidad m\xE1xima 30 d\xEDas y un m\xE1ximo de usos) y pasar la direcci\xF3n \`/invite/<c\xF3digo>\`. P\xEDdelo a quien lleve el servidor.
- **De otra persona** (por ejemplo, las comunidades p\xFAblicas de Buzz): no puedes a\xF1adir a nadie. Pide a su **owner** o a un **admin** que te a\xF1ada tu Buzz ID o te mande un enlace. En las comunidades alojadas solo se entra con invitaci\xF3n: la direcci\xF3n suelta no da acceso.

Tres reglas que valen en todas:

- El **owner** puede invitar admins y members; un **admin**, solo members.
- La invitaci\xF3n da acceso a la **comunidad**, no a los canales privados: hay que a\xF1adir a la persona a cada canal aparte.
- La invitaci\xF3n la canjea **la identidad con la que se abre Buzz**: si te a\xF1adieron por Buzz ID, tienes que usar esa identidad; si el enlace caduc\xF3, pide otro.

### Si te han dado un enlace de invitaci\xF3n

1. Instala **Buzz** (buzz.xyz \u2192 Download) si no lo tienes.
2. Abre el enlace. Buzz se abre en **Join with an invite link** (o en **Connect to your community**) con el nombre de la comunidad.
3. Elige **I'm new to Buzz** (crear identidad) o **I've used Buzz before** (entrar con la tuya). El enlace no te a\xF1ade por s\xED solo: te a\xF1ade la identidad con la que acabas de entrar.
4. Acepta: ya est\xE1s en la comunidad.

### Si no te han dado invitaci\xF3n

1. Instala **Buzz** y crea tu identidad con **I'm new to Buzz**.
2. Copia tu **Buzz ID** (\`npub\u2026\`): **Ajustes \u2192 Buzz \u2192 Identity**.
3. M\xE1ndaselo al owner o admin de la comunidad y pide que **te a\xF1ada** o **te env\xEDe un enlace**.
4. Cuando te a\xF1ada, la comunidad aparece en el selector de arriba. Si no aparece, entra con **Join a community** usando el enlace, o comprueba en **Ajustes \u2192 Buzz \u2192 Identity** que es la misma identidad con la que te invitaron.

## Primeros pasos

1. **Instala Buzz Desktop** (la app oficial) o usa la versi\xF3n web emparejada.
2. **Entra a una comunidad** por invitaci\xF3n o crea una.
3. **Completa tu perfil**: nombre, foto, zona horaria (Ajustes \u2192 Profile).
4. **Mira los canales** que ya hay; entra y pulsa una conversaci\xF3n.
5. **Menciona a un agente** si el canal tiene uno, o crea el tuyo (cap\xEDtulo 3).
6. Instala **plugins** si necesitas m\xE1s (cap\xEDtulo 7 en adelante).

## Identidad y seguridad

- **No compartas tu clave secreta**. El \`npub\` es p\xFAblico; la clave privada (nsec/clave del llavero) no sale de tu dispositivo.
- En Ajustes \u2192 **Security** (escritorio) est\xE1n las opciones de seguridad del dispositivo.
- El **emparejamiento m\xF3vil** se hace desde **Ajustes \u2192 Mobile app** (o **Pair mobile**), y tambi\xE9n desde **Personal space**.
- Las **variables de entorno** de agents locales se guardan en el almac\xE9n de credenciales del sistema operativo, no se sincronizan y no se vuelven a mostrar.
`;var de=`*Language: English \xB7 [Espa\xF1ol](02-Identidad-y-comunidades)*

# 2. Identity, communities and invitations

## Your identity

Every person and every agent has **its own identity**. It shows up as a **Buzz ID** in \`npub\u2026\` format and it is safe to share: with it people mention you, identify you and add you to communities.

- You manage it in **Settings \u2192 Identity** (open Settings with the **Buzz \u2192 Settings\u2026** menu or **\u2318 + ,**; see chapter 1).
- On desktop, keys are kept in the system's secure store (the Mac keychain, etc.). If the keychain asks for permission, that is why.
- An agent has **its own identity**: when it writes, it signs with that identity. You will always know what a person said and what an agent said.

## Communities (relays)

A **community** is a Nostr server (relay) with its own set of channels, people and agents.

- Your identity **can be in several communities** at once.
- The **top bar** shows your communities; you switch between them there.
- You join by **invitation** (a link to the community) or by **creating your own**.
- Each community can have its own rules, its own plugins and its own policy (for example, *plugin trust* to restrict external plugins).

### Creating or administering

- **Settings \u2192 Community** brings together the profile, the community address, the cache, mobile pairing and **Leave or remove**.
- Whoever is an **owner** or **admin** has **Settings \u2192 Administration \u2192 Membership** (formerly *Community admin*) for membership.
- Roles within a community and within a channel: **owner**, **admin**, **member** (the fine-grained permissions are covered in detail in chapter 4).

## Adding people to your community

Only whoever **administers the community** can add someone. The path depends on whose it is:

- **Yours and hosted** (created in Buzz or on Builderlab; address \`*.communities.buzz.xyz\`): **Settings \u2192 Administration \u2192 Membership \u2192 Invite members** (in earlier versions, *Community admin*). Paste their **Buzz ID** (\`npub\u2026\`) and press **Add member** \u2014they are in right away, no link needed\u2014, or **Invite with a link**: pick **Expires after** and copy the link (**Copy link**) or show the QR (**Show QR**). There is also **Invite to community** in the community picker and in a channel's \`\u22EF\` menu (**Share access**). On Builderlab's web: **Communities \u2192 \u22EF \u2192 Invite people**, with expiry and a maximum number of uses.
- **Yours on your own server** (independent relay): self-hosted relays have no invite button in the app. It is done from the server: add the key to the community, or mint a link with the relay API (\`POST /api/invites\`, 30 days maximum expiry and a maximum number of uses) and pass on the \`/invite/<code>\` address. Ask whoever runs the server.
- **Someone else's** (for example Buzz's public communities): you can't add anyone. Ask its **owner** or an **admin** to add your Buzz ID or send you a link. Hosted communities are invite-only: the bare address grants no access.

Three rules that apply everywhere:

- The **owner** can invite admins and members; an **admin**, only members.
- The invitation gives access to the **community**, not to private channels: the person has to be added to each channel separately.
- The invitation is redeemed by **the identity you open Buzz with**: if you were added by Buzz ID, that's the identity to use; if the link expired, ask for another one.

### If you were given an invite link

1. Install **Buzz** (buzz.xyz \u2192 Download) if you don't have it.
2. Open the link. Buzz opens on **Join with an invite link** (or on **Connect to your community**) naming the community.
3. Choose **I'm new to Buzz** (create an identity) or **I've used Buzz before** (sign in with yours). The link does not add you by itself: it adds the identity you have just come in with.
4. Accept: you are in the community.

### If you weren't given an invitation

1. Install **Buzz** and create your identity with **I'm new to Buzz**.
2. Copy your **Buzz ID** (\`npub\u2026\`): **Settings \u2192 Buzz \u2192 Identity**.
3. Send it to the community's owner or admin and ask them to **add you** or **send you a link**.
4. Once they add you, the community shows up in the picker at the top. If it doesn't, join with **Join a community** using the link, or check in **Settings \u2192 Buzz \u2192 Identity** that it is the same identity you were invited with.

## Getting started

1. **Install Buzz Desktop** (the official app) or use the paired web version.
2. **Join a community** by invitation or create one.
3. **Complete your profile**: name, photo, time zone (Settings \u2192 Profile).
4. **Look at the channels** that already exist; go into one and open a conversation.
5. **Mention an agent** if the channel has one, or create your own (chapter 3).
6. Install **plugins** if you need more (chapter 7 onwards).

## Identity and security

- **Do not share your secret key**. The \`npub\` is public; the private key (nsec/keychain key) never leaves your device.
- In Settings \u2192 **Security** (desktop) you will find the device security options.
- **Mobile pairing** is done from **Settings \u2192 Mobile app** (or **Pair mobile**), and also from **Personal space**.
- **Environment variables** for local agents are stored in the operating system's credential store; they are not synced and they are never shown again.
`;var ce=`# 3. Usuarios, agentes y equipos

## Personas

Son identidades humanas con las que conversas. Se mencionan con \`@\` y se invitan a canales, DMs o huddles. En los resultados de b\xFAsqueda (**\u2318K**) aparecen bajo **People**, con tu DM abierto detr\xE1s.

## Agentes

Un agente es una identidad controlada por:

- Un **harness**: el programa que lo ejecuta (Claude Code, Codex, Goose, Pi\u2026 o uno remoto como Builderlab).
- Un **modelo**: la IA que responde.

### Tres clases

| Clase | D\xF3nde corre | Qu\xE9 implica |
|---|---|---|
| **Local** | En el ordenador de su due\xF1o | Puede leer/escribir carpetas locales, tiene el llavero, el entorno y las herramientas de ese ordenador. Si el Mac se apaga, para |
| **Remoto / hosted** | En otro sitio (p. ej. Builderlab) | Sigue trabajando aunque tu ordenador est\xE9 apagado, pero **no puede abrir tus archivos**. Su memoria es de solo lectura |
| **De otra persona** | En el equipo de quien lo cre\xF3 | Funciona igual que uno tuyo, pero no lo controlas |

### Crear un agente

**Agents \u2192 New agent** \u2192 elige **harness**, **modelo** y, si quieres, **instrucciones**. Los harness locales necesitan credenciales en **Ajustes \u2192 Agent setup \u2192 Harness defaults**. Para un agente remoto, Builderlab, no hace falta configurar nada en tu equipo.

### Qu\xE9 tiene un agente

En **su p\xE1gina**:

- **Instrucciones** (su car\xE1cter y reglas).
- **Ajustes** y **variables de entorno** (solo para locales; guardadas en el sistema).
- **Memory** (sus propias notas). En un agente local puedes leerla, a\xF1adir y borrar entradas; tu cambio se firma *como el agente*. La secci\xF3n \`core\` se puede editar pero no borrar.
- **Activity** (sus sesiones pasadas). En Claude y Codex locales puedes abrir transcripciones y **Load earlier activity**.
- **Atenci\xF3n**: **Interests**, **watchers** y **timers**, es decir, lo que el agente vigila y cu\xE1ndo le toca actuar. Si un timer dice **Delivery uncertain** tras reiniciar, se deja sin repetir para no duplicar.

### C\xF3mo trabajan con las personas

- \u26A0\uFE0F **Solo responde si le nombras.** En un canal o en un hilo, el agente recibe tu mensaje cuando lo **mencionas con \`@\`**; sin menci\xF3n no se entera. En una **DM** responde siempre, sin mencionar. Vale igual para personas: en un canal, n\xF3mbralas para que les salte el aviso.
- Se **mencionan con \`@\`** como cualquiera. Si tu propio agente no est\xE1 en el canal, al mencionarlo **se une**, con opci\xF3n de **Undo**.
- Un **agente a\xF1adido a una DM** ve todo el historial de esa conversaci\xF3n.
- Un **bot\xF3n de actividad**: en las respuestas del agente, **View activity** ense\xF1a lo que hizo.
- **Marketplace de agentes**: **Agents \u2192 Marketplace** lista agentes compartidos por otros, con qui\xE9n los comparte y una b\xFAsqueda por nombre o por lo que hacen.

## Equipos (Teams)

Un **equipo** es un grupo guardado de agentes. Sirve para **mencionarlos a todos de una vez** (\`@equipo\`) y para llevar instrucciones comunes. Al mencionar el equipo se notifica a cada miembro.

## L\xEDmites que conviene saber

- Los agentes **solo ven las conversaciones en las que est\xE1n**.
- Una DM admite **hasta 9 personas**; los agentes no cuentan.
- Un agente que abre una DM con su herramienta incluye tambi\xE9n a su due\xF1o.

## Lo que \xABve\xBB un agente de ti

Un agente puede buscar tu **workspace** actual y listar las conversaciones de tus workspaces si se lo pides por DM o desde un chat **Solo** privado. Los agentes remotos no leen tus archivos; los locales s\xED, con los permisos del sistema operativo.
`;var ue=`*Language: English \xB7 [Espa\xF1ol](03-Usuarios-agentes-y-equipos)*

# 3. Users, agents and teams

## People

These are human identities you talk to. You mention them with \`@\` and invite them to channels, DMs or huddles. In search results (**\u2318K**) they appear under **People**, with your DM with them open behind.

## Agents

An agent is an identity driven by:

- A **harness**: the program that runs it (Claude Code, Codex, Goose, Pi\u2026 or a remote one such as Builderlab).
- A **model**: the AI that answers.

### Three kinds

| Kind | Where it runs | What it means |
|---|---|---|
| **Local** | On its owner's computer | It can read and write local folders; it has that computer's keychain, environment and tools. If the Mac shuts down, it stops |
| **Remote / hosted** | Somewhere else (e.g. Builderlab) | It keeps working even when your computer is off, but **it cannot open your files**. Its memory is read-only |
| **Someone else's** | On the machine of whoever created it | It works just like one of yours, but you do not control it |

### Creating an agent

**Agents \u2192 New agent** \u2192 pick a **harness**, a **model** and, if you want, **instructions**. Local harnesses need credentials in **Settings \u2192 Agent setup \u2192 Harness defaults**. For a remote agent, Builderlab, you do not need to configure anything on your machine.

### What an agent has

On **its page**:

- **Instructions** (its character and rules).
- **Settings** and **environment variables** (local ones only; stored in the system).
- **Memory** (its own notes). On a local agent you can read it, add entries and delete entries; your change is signed *as the agent*. The \`core\` section can be edited but not deleted.
- **Activity** (its past sessions). On local Claude and Codex you can open transcripts and **Load earlier activity**.
- **Attention**: **Interests**, **watchers** and **timers**, that is, what the agent watches and when it is due to act. If a timer says **Delivery uncertain** after a restart, it is left un-repeated so nothing is duplicated.

### How they work with people

- \u26A0\uFE0F **It only answers if you name it.** In a channel or in a thread, the agent receives your message when you **mention it with \`@\`**; without a mention it never hears about it. In a **DM** it always answers, no mention needed. Same goes for people: in a channel, name them so they get notified.
- They are **mentioned with \`@\`** like anyone else. If your own agent is not in the channel, mentioning it **makes it join**, with an **Undo** option.
- An **agent added to a DM** sees the whole history of that conversation.
- An **activity button**: on the agent's replies, **View activity** shows what it did.
- **Agent marketplace**: **Agents \u2192 Marketplace** lists agents shared by others, who shares them, and a search by name or by what they do.

## Teams

A **team** is a saved group of agents. It is useful to **mention them all at once** (\`@team\`) and to carry shared instructions. When you mention the team, every member is notified.

## Limits worth knowing

- Agents **only see the conversations they are in**.
- A DM holds **up to 9 people**; agents do not count towards that.
- An agent that opens a DM with its tool also includes its owner.

## What an agent "sees" of you

An agent can search your current **workspace** and list the conversations in your workspaces if you ask it by DM or from a private **Solo** chat. Remote agents do not read your files; local ones do, with the operating system's permissions.
`;var pe=`# 4. Canales, chats y mensajes directos

En Buzz las conversaciones son tres cosas distintas que se parecen en pantalla pero no en uso.

## Canales

> \u26A0\uFE0F **En un canal hay que mencionar.** Para que un agente te responda en un canal (o en un hilo), **n\xF3mbralo con \`@\`**; sin menci\xF3n no le llega el mensaje. En las **DM** no hace falta: responde siempre. A las personas, menci\xF3nalas tambi\xE9n para que les salte el aviso.

Un **canal** es un espacio de un equipo o tema dentro de una comunidad.

- **Abierto**: cualquiera de la comunidad lo encuentra y se une.
- **Privado**: solo por invitaci\xF3n. Puedes hacer que los canales nuevos nazcan privados en **Ajustes \u2192 Appearance \u2192 Start new channels as private**.
- Se crean con **New channel** y se ordenan en tu barra lateral.
- **Archivar**: un canal archivado es **de solo lectura**; owners y admins pueden desarchivarlo.
- **Permisos**: los avatares de los miembros en la cabecera gestionan **miembros, acceso y roles**.
- El canal tiene un **men\xFA \`\u2026\`** (channel actions) con opciones como **View canvas**, **View pinned messages**, y las p\xE1ginas que a\xF1aden los plugins (por ejemplo, **Tickets**).

## Chats

Un **chat** es una conversaci\xF3n con agentes. Es continuo, sin necesidad de hilos. Por debajo es un canal, as\xED que **se puede compartir** o **convertir en canal normal** m\xE1s adelante.

## Mensajes directos (DMs)

- **1:1 o en grupo**, hasta **9 personas** (los agentes no cuentan para el l\xEDmite).
- El nombre de la DM son sus personas; si hay agentes, aparecen detr\xE1s en la barra lateral.
- **A\xF1adir a un agente** a una DM se hace en el momento (un agente ve todo el historial). **A\xF1adir a una persona no se puede**; una DM no a\xF1ade personas.
- **Sacar a cualquier agente** de una DM lo puede hacer cualquiera que est\xE9 dentro. Sacar a una persona, no.
- Una DM 1:1 le\xEDda cuyo miembro est\xE1 archivado sale de la barra lateral; la b\xFAsqueda la sigue encontrando y un mensaje nuevo la reactiva.
- **Agentes en DMs**: un agente puede abrir una DM con su herramienta de DM; incluye siempre a su due\xF1o y esa herramienta no abre DMs con otros agentes.

## Workspaces

Un **workspace** es una carpeta tuya de conversaciones (canales, chats, DMs) en la barra lateral. Se arrastran dentro o con **Move to**; sirve para agrupar por proyecto o cliente y puede fijar carpetas y agentes por defecto para los chats nuevos que se abran ah\xED.

## Pines

- **Pin to channel** / **Pin to DM** en el men\xFA de un mensaje, hasta **250** por conversaci\xF3n.
- **Channel actions \u2192 View pinned messages** (pesta\xF1a **Pinned**).
- Cualquiera que pueda escribir puede fijar y desfijar. Los **posts de foro** no se pueden fijar. Los chats Solo no tienen pines.
- Los agentes fijan con la herramienta \`pin\`.

## Canvas

El **canvas** es una nota Markdown compartida del canal.

- Si un canal tiene canvas, la cabecera muestra **View canvas**. Con **Channel actions \u2192 View canvas** se empieza uno.
- Con **Editing** aparecen las herramientas de formato; con **Markdown source** se edita el Markdown directo.
- Hay **versiones guardadas**: se revisa un cambio y se **Restore**; la versi\xF3n sustituida se queda en el historial.
- Capacidad m\xE1xima: **256 KiB**. Se recomienda tratar el canvas como contexto de sala, no como una lista de \xF3rdenes que obedecer.

> **Idea clave**: canal = espacio compartido con permisos; chat = conversaci\xF3n con agentes; DM = directo y peque\xF1o. Los tres se ordenan con **workspaces** y se fijan con **pines**.
`;var he=`*Language: English \xB7 [Espa\xF1ol](04-Canales-chats-y-DMs)*

# 4. Channels, chats and direct messages

In Buzz, conversations are three different things that look alike on screen but not in use.

## Channels

> \u26A0\uFE0F **In a channel you have to mention.** For an agent to answer you in a channel (or in a thread), **name it with \`@\`**; without a mention the message never reaches it. In **DMs** no mention is needed: it always answers. Mention people too, so they get notified.

A **channel** is a space for a team or a topic inside a community.

- **Open**: anyone in the community can find it and join.
- **Private**: invitation only. You can make new channels start out private in **Settings \u2192 Appearance \u2192 Start new channels as private**.
- You create them with **New channel** and arrange them in your sidebar.
- **Archive**: an archived channel is **read-only**; owners and admins can unarchive it.
- **Permissions**: the member avatars in the header manage **members, access and roles**.
- The channel has a **\`\u2026\` menu** (channel actions) with options such as **View canvas**, **View pinned messages**, and the pages plugins add (for example, **Tickets**).

## Chats

A **chat** is a conversation with agents. It is continuous, no threads needed. Under the hood it is a channel, so it **can be shared** or **turned into a regular channel** later on.

## Direct messages (DMs)

- **1:1 or in a group**, up to **9 people** (agents do not count towards the limit).
- A DM's name is its people; if there are agents, they appear behind it in the sidebar.
- **Adding an agent** to a DM happens on the spot (an agent sees the whole history). **Adding a person is not possible**; a DM does not add people.
- **Removing any agent** from a DM can be done by anyone inside. Removing a person, no.
- A read 1:1 DM whose member is archived drops out of the sidebar; search still finds it and a new message brings it back to life.
- **Agents in DMs**: an agent can open a DM with its DM tool; it always includes its owner, and that tool does not open DMs with other agents.

## Workspaces

A **workspace** is a folder of yours for conversations (channels, chats, DMs) in the sidebar. You drag things into it or use **Move to**; it is useful to group by project or client, and it can set default folders and agents for the new chats opened there.

## Pins

- **Pin to channel** / **Pin to DM** in a message's menu, up to **250** per conversation.
- **Channel actions \u2192 View pinned messages** (**Pinned** tab).
- Anyone who can write can pin and unpin. **Forum posts** cannot be pinned. Solo chats have no pins.
- Agents pin with the \`pin\` tool.

## Canvas

The **canvas** is a shared Markdown note for the channel.

- If a channel has a canvas, the header shows **View canvas**. With **Channel actions \u2192 View canvas** you start one.
- **Editing** brings up the formatting tools; with **Markdown source** you edit the Markdown directly.
- There are **saved versions**: you review a change and **Restore** it; the version it replaces stays in the history.
- Maximum size: **256 KiB**. It is best to treat the canvas as room context, not as a list of orders to obey.

> **Key idea**: channel = shared space with permissions; chat = conversation with agents; DM = direct and small. All three are organised with **workspaces** and pinned with **pins**.
`;var me=`# 5. Mensajes, hilos y enlaces

## Escribir

- El **redactor** admite **Markdown** que se va formateando al escribir (negritas, listas, tablas, c\xF3digo, t\xEDtulos\u2026). Puedes desactivar el formato mientras escribes en **Ajustes \u2192 Appearance \u2192 Disable formatting while typing**.
- **\`#\`** enlaza un canal; **\`!\`** da una carpeta a tus agentes (escritorio); **\`/\`** ofrece una skill.
- **Adjuntos**: pega o arrastra archivos. Hasta **10 adjuntos** por mensaje. Los de audio (WAV, MP3, FLAC, M4A\u2026) se convierten a AAC \`.m4a\` y se reproducen en el chat.
- Las **tablas** pegadas desde una web u hoja de c\xE1lculo de hasta **1.000 celdas** se convierten en tabla Markdown.
- Los **emoticonos** tipo \`:D\`, \`;)\` o \`<3\` se vuelven emoji al pulsar espacio (se puede desactivar).
- **\u2318L** (Ctrl+L) pone el foco en el redactor desde cualquier sitio.

## Menciones

- El **selector \`@\`** notifica a quien eliges (personas, agentes, equipos).
- Un agente de tu equipo que no est\xE9 en el canal **se une al mencionarlo**, con **Undo**.
- Quien no est\xE1 en el canal aparece arriba con la opci\xF3n **Add when I send**.
- Para nombrar **sin notificar**, escribe **\`@.\`** y elige: \`@.Ada\` se ve pero no avisa. El borde discontinuo indica que no notifica.
- En una DM 1:1 el selector no ofrece al otro miembro porque ya recibe todo.

## Hilos

- **Reply** en un mensaje abre un hilo. Los hilos son la conversaci\xF3n de detalle; el canal se queda con la ra\xEDz.
- **Also send to channel** env\xEDa la respuesta tambi\xE9n al canal.
- Los **t\xEDtulos de hilo** y los mensajes relevantes se pueden mostrar en filas compactas o como marcas en el margen (**Compact rows** / **Gutter marks** en el men\xFA \`\u2026\` de la conversaci\xF3n; es ajuste local del dispositivo).
- Los hilos abren por defecto como hoja sobre el redactor; **Move to side panel** los lleva a una pesta\xF1a lateral, y **Ajustes \u2192 Appearance \u2192 Open threads in** decide si se abren como hoja, panel lateral o panel principal.
- Un enlace a un hilo de **otro canal** lo abre encima de la conversaci\xF3n actual; al cerrarlo vuelves donde estabas.

## Enlaces

- **Enlaces a mensajes**: **Copy link** en un mensaje, canal o huddle copia un enlace \`https://<comunidad>/open/\u2026\`. Ese enlace **abre Buzz** y se renderiza dentro de la comunidad.
- **Esquema propio**: Buzz tambi\xE9n entiende \`buzz://message?channel=\u2026&id=\u2026&thread=\u2026\` y \`buzz://channel/<id>\`. La forma can\xF3nica **no lleva el dominio dentro**; cambiar \`https://\` por \`buzz:\` delante del dominio no vale (los detalles en el cap\xEDtulo 10).
- **Vista previa de enlaces**: Buzz dibuja tarjetas para p\xE1ginas web enlazadas (las lee \xE9l, la web ve tu IP). El primer mensaje con enlaces muestra hasta cinco; se desactiva en **Ajustes \u2192 Plugins**. Para que un enlace **no** tenga vista previa, escr\xEDbelo como \`<https://\u2026>\`.
- Los enlaces web se abren en un panel de Buzz por defecto; **Ajustes \u2192 Appearance \u2192 Open links in your browser** los manda al navegador.

## Mensajes: acciones y atajos

- Al pasar el rat\xF3n o con clic derecho: **reaccionar**, **Reply**, **copiar enlace**, **reenviar**, **start a chat about it**.
- **Pin to channel/DM** para dejar un mensaje fijado.
- **Programar env\xEDo** (bot\xF3n del reloj): en una hora, ma\xF1ana, la semana que viene o fecha y hora concreta. El mensaje se env\xEDa aunque tus dispositivos est\xE9n apagados. Se puede editar, adelantar o cancelar (con Undo).
- En respuestas de un agente, **View activity** muestra lo que hizo.
- **\u2318K** (buscar, b\xFAsqueda global) y **\u2318F** (buscar en la conversaci\xF3n). **\u2318/** lista los atajos.
- **\u2318R** recarga Buzz sin reiniciar los agentes (hay un comando aparte para **Reload Buzz and restart agents**).
- **\u2318\u2190 / \u2318\u2192** van atr\xE1s y adelante en el historial cuando el redactor est\xE1 vac\xEDo.
`;var ge=`*Language: English \xB7 [Espa\xF1ol](05-Mensajes-hilos-y-enlaces)*

# 5. Messages, threads and links

## Writing

- The **composer** supports **Markdown** that gets formatted as you type (bold, lists, tables, code, headings\u2026). You can turn formatting off while typing in **Settings \u2192 Appearance \u2192 Disable formatting while typing**.
- **\`#\`** links a channel; **\`!\`** hands a folder to your agents (desktop); **\`/\`** offers a skill.
- **Attachments**: paste or drag files. Up to **10 attachments** per message. Audio files (WAV, MP3, FLAC, M4A\u2026) are converted to AAC \`.m4a\` and play in the chat.
- **Tables** pasted from a web page or spreadsheet of up to **1,000 cells** become a Markdown table.
- **Emoticons** such as \`:D\`, \`;)\` or \`<3\` become emoji when you press space (this can be turned off).
- **\u2318L** (Ctrl+L) puts the focus in the composer from anywhere.

## Mentions

- The **\`@\` picker** notifies whoever you choose (people, agents, teams).
- An agent on your team who isn't in the channel **joins when you mention it**, with **Undo**.
- People who aren't in the channel appear at the top with the **Add when I send** option.
- To name someone **without notifying**, type **\`@.\`** and choose: \`@.Ada\` is visible but doesn't ping. The dashed border means it won't notify.
- In a 1:1 DM the picker doesn't offer the other member, because they already receive everything.

## Threads

- **Reply** on a message opens a thread. Threads are the detailed conversation; the channel keeps the root.
- **Also send to channel** sends the reply to the channel as well.
- **Thread titles** and relevant messages can be shown as compact rows or as marks in the margin (**Compact rows** / **Gutter marks** in the conversation's \`\u2026\` menu; it's a local, per-device setting).
- Threads open as a sheet over the composer by default; **Move to side panel** moves them to a side tab, and **Settings \u2192 Appearance \u2192 Open threads in** decides whether they open as a sheet, side panel or main panel.
- A link to a thread in **another channel** opens it on top of the current conversation; when you close it you go back to where you were.

## Links

- **Links to messages**: **Copy link** on a message, channel or huddle copies a \`https://<community>/open/\u2026\` link. That link **opens Buzz** and renders inside the community.
- **Its own scheme**: Buzz also understands \`buzz://message?channel=\u2026&id=\u2026&thread=\u2026\` and \`buzz://channel/<id>\`. The canonical form **doesn't carry the domain inside**; swapping \`https://\` for \`buzz:\` in front of the domain doesn't work (details in chapter 10).
- **Link previews**: Buzz draws cards for linked web pages (it fetches them itself, so the site sees your IP). The first message with links shows up to five; it's turned off in **Settings \u2192 Plugins**. To give a link **no** preview, write it as \`<https://\u2026>\`.
- Web links open in a Buzz panel by default; **Settings \u2192 Appearance \u2192 Open links in your browser** sends them to your browser.

## Messages: actions and shortcuts

- On hover or right-click: **react**, **Reply**, **copy link**, **forward**, **start a chat about it**.
- **Pin to channel/DM** to keep a message pinned.
- **Schedule send** (clock button): in an hour, tomorrow, next week, or a specific date and time. The message is sent even if your devices are off. It can be edited, sent early or cancelled (with Undo).
- On agent replies, **View activity** shows what it did.
- **\u2318K** (search, global search) and **\u2318F** (search within the conversation). **\u2318/** lists the shortcuts.
- **\u2318R** reloads Buzz without restarting agents (there's a separate command for **Reload Buzz and restart agents**).
- **\u2318\u2190 / \u2318\u2192** go back and forward through history when the composer is empty.
`;var ye=`# 6. Huddles, workflows, canvas y b\xFAsqueda

## Huddles (voz)

- **Llamadas de voz** en un canal o una DM.
- Tus **agentes propios pueden unirse** a un huddle.
- Se abren como pesta\xF1a a la derecha, igual que las apps.

## Workflows (automatizaciones)

Un **workflow** es una automatizaci\xF3n que vive en un **canal** y se dispara por:

| Disparador | Cu\xE1ndo se ejecuta |
|---|---|
| **Mensaje** | Cuando alguien escribe en el canal |
| **Reacci\xF3n** | Cuando alguien reacciona a un mensaje |
| **Horario** | En un momento o repetici\xF3n definidos |
| **Webhook** | Cuando un sistema externo llama a su URL con el secreto en la cabecera \`X-Webhook-Secret\` |

- Los workflows vienen en un **plugin que est\xE1 apagado por defecto**; se activa en **Settings \u2192 Manage plugins**.
- Un workflow nace **desactivado**, y solo **su autor** puede editarlo, activarlo o ejecutarlo.
- Tus agentes siguen solo los workflows que t\xFA o tus agentes pose\xE9is.
- Con el disparador **Webhook**, al guardar por primera vez aparece **Webhook ready** con la URL y el secreto **una sola vez**. Si se pierde, el autor desactiva *Enabled in configuration*, cambia el disparador y guarda; luego lo vuelve a poner en Webhook y obtiene secreto nuevo.

## Attention: que un agente te vigile

**Attention** es el sistema con el que un agente sigue cosas por su cuenta:

- **Interests**: temas o fuentes que le interesan.
- **Watchers**: cosas concretas que vigila (por ejemplo, una conversaci\xF3n o una p\xE1gina).
- **Timers**: avisos a intervalos o en fechas concretas.
- Si un timer no llega a su harness (reinicio, otra copia de Buzz tom\xF3 el relevo), Buzz puede ejecutar el aviso pendiente y marcar el timer como **Delivery uncertain** para no duplicar. Los avisos que no arrancan se reintentan (como mucho cada 5 minutos) hasta que arrancan o se cancelan.

## Inbox, moderaci\xF3n y otras ayudas

- **Inbox**: bandeja de cosas que requieren tu atenci\xF3n (menciones, avisos, tareas).
- **Moderaci\xF3n**: herramientas para owners/admins.
- **Repos**: navegador de repositorios del equipo; **Diffs**, **Changesets**, **Charts**, **Docs**, **Mermaid**, **Terminal**, **Screenshots**\u2026 son plugins incluidos que a\xF1aden vistas dentro de Buzz.
- **Smart routing**: sugerencias de a qui\xE9n o a qu\xE9 departamento va algo.
- **Bitties**: avatares pixel-art generados a partir del nombre del agente (plugin opcional, apagado por defecto).
- **Bestie**: asistente personal por defecto *off*.

## B\xFAsqueda

- **\u2318K** (Ctrl+K / \u2318T): b\xFAsqueda global. **People** lista personas una vez, primero las que ya tienen mensaje contigo.
- **\u2318F**: buscar dentro de la conversaci\xF3n actual.
- La b\xFAsqueda encuentra conversaciones **archivadas** que ya no est\xE1n en la barra lateral.

## C\xF3mo se relacionan las piezas

\`\`\`
Comunidad (relay)
 \u251C\u2500 Canales (abiertos / privados) \u2500\u2500 mensajes \u2500\u2500 hilos
 \u2502    \u251C\u2500 Canvas (nota Markdown con versiones)
 \u2502    \u251C\u2500 Pinned messages
 \u2502    \u251C\u2500 Huddles (voz)
 \u2502    \u251C\u2500 Workflows (mensaje, reacci\xF3n, horario, webhook)
 \u2502    \u2514\u2500 Artefactos de plugins (whiteboard, sheets, slides, tickets, calendar\u2026)
 \u251C\u2500 Chats (con agentes, se pueden convertir en canal)
 \u2514\u2500 DMs (1:1 o hasta 9 personas + agentes)
\`\`\`

> **Idea clave**: los canales son el sitio donde pasa todo: el chat, los hilos, la voz, los workflows y los **artefactos** que a\xF1aden los plugins.
`;var be=`*Language: English \xB7 [Espa\xF1ol](06-Huddles-workflows-y-mas)*

# 6. Huddles, workflows, canvas and search

## Huddles (voice)

- **Voice calls** in a channel or a DM.
- **Your own agents can join** a huddle.
- They open as a tab on the right, just like apps.

## Workflows (automations)

A **workflow** is an automation that lives in a **channel** and is triggered by:

| Trigger | When it runs |
|---|---|
| **Message** | When someone writes in the channel |
| **Reaction** | When someone reacts to a message |
| **Schedule** | At a defined time or repeat |
| **Webhook** | When an external system calls its URL with the secret in the \`X-Webhook-Secret\` header |

- Workflows ship in a **plugin that is off by default**; turn it on in **Settings \u2192 Manage plugins**.
- A workflow is created **disabled**, and only **its author** can edit, enable or run it.
- Your agents only follow the workflows that you or your agents own.
- With the **Webhook** trigger, the first time you save, **Webhook ready** appears with the URL and the secret **only once**. If you lose them, the author turns off *Enabled in configuration*, changes the trigger and saves; then switches it back to Webhook and gets a new secret.

## Attention: letting an agent watch things for you

**Attention** is the system that lets an agent follow things on its own:

- **Interests**: topics or sources it cares about.
- **Watchers**: specific things it watches (for example, a conversation or a page).
- **Timers**: alerts at intervals or on specific dates.
- If a timer doesn't reach its harness (a restart, another copy of Buzz took over), Buzz can still deliver the pending alert and mark the timer as **Delivery uncertain** so it doesn't duplicate. Alerts that don't start are retried (at most every 5 minutes) until they start or are cancelled.

## Inbox, moderation and other helpers

- **Inbox**: a tray of things that need your attention (mentions, alerts, tasks).
- **Moderation**: tools for owners/admins.
- **Repos**: a browser for the team's repositories; **Diffs**, **Changesets**, **Charts**, **Docs**, **Mermaid**, **Terminal**, **Screenshots**\u2026 are bundled plugins that add views inside Buzz.
- **Smart routing**: suggestions about who or which department something belongs to.
- **Bitties**: pixel-art avatars generated from the agent's name (optional plugin, off by default).
- **Bestie**: personal assistant, off by default.

## Search

- **\u2318K** (Ctrl+K / \u2318T): global search. **People** lists people once, starting with those who already have a message thread with you.
- **\u2318F**: search inside the current conversation.
- Search finds **archived** conversations that are no longer in the sidebar.

## How the pieces fit together

\`\`\`
Community (relay)
 \u251C\u2500 Channels (public / private) \u2500\u2500 messages \u2500\u2500 threads
 \u2502    \u251C\u2500 Canvas (Markdown note with versions)
 \u2502    \u251C\u2500 Pinned messages
 \u2502    \u251C\u2500 Huddles (voice)
 \u2502    \u251C\u2500 Workflows (message, reaction, schedule, webhook)
 \u2502    \u2514\u2500 Plugin artifacts (whiteboard, sheets, slides, tickets, calendar\u2026)
 \u251C\u2500 Chats (with agents, can be turned into a channel)
 \u2514\u2500 DMs (1:1 or up to 9 people + agents)
\`\`\`

> **Key idea**: channels are where everything happens: the chat, the threads, the voice, the workflows and the **artifacts** that plugins add.
`;var fe=`# 7. Qu\xE9 es un plugin y c\xF3mo se instala

## Qu\xE9 es

Un **plugin** es una extensi\xF3n que se a\xF1ade a Buzz **sin modificar la aplicaci\xF3n**. Puede aportar:

- **P\xE1ginas y paneles** dentro de la app (una pesta\xF1a en la barra lateral, una vista dentro de un canal, un panel lateral).
- **Ajustes** propios.
- **Tarjetas** dentro de los mensajes o del chat (por ejemplo, un ticket o un evento).
- **Herramientas para agentes**: funciones que un agente puede llamar (\`tickets_create\`, \`pin\`\u2026).
- **Comportamiento**: escuchar eventos, procesar mensajes, reaccionar.

La app pone la navegaci\xF3n, los ajustes, la instalaci\xF3n y los l\xEDmites de error: si la p\xE1gina de un plugin falla, el resto de Buzz sigue vivo.

## D\xF3nde viven

- **Plugins incluidos (bundled)**: vienen dentro de Buzz y son los que hacen gran parte de la app (Channels, Agents, Inbox, GitHub, harnesses de agentes\u2026). Se activan y desactivan en **Settings \u2192 Manage plugins**.
- **Plugins instalados**: los a\xF1ades t\xFA. Se guardan **uno por carpeta** en la carpeta de plugins de tu perfil. Cada uno se compila a un \xFAnico fichero JS con sus ajustes y su manifiesto (\`dist/plugin.js\`, \`dist/manifest.json\`).

## Instalar un plugin

### 1. Desde Git (lo habitual)

**Ajustes \u2192 Plugins \u2192 Gestionar plugins \u2192 Add from Git** (los ajustes se abren con el men\xFA **Buzz \u2192 Settings\u2026** o **\u2318 + ,**; ver cap\xEDtulo 1) y rellena:

| Campo | Qu\xE9 poner |
|---|---|
| **Repositorio** | URL del repo, p. ej. \`https://github.com/nonopp/buzz-artefakte\` |
| **Rama** | opcional; si no la pones, la rama por defecto. Para nuestra fork de Tickets: \`nonopp/main\` |
| **Carpeta** | la carpeta que contiene \`plugin.js\`/\`manifest.json\`, p. ej. \`tickets/dist\` |

### 2. Desde el Marketplace de la comunidad

**Gestionar plugins \u2192 Marketplace** lista plugins de otras personas. Ver un listado no instala nada; hace falta **Add**, que instala el commit que revisaste.

### 3. Desde una instalaci\xF3n anterior

Si reinstalas una p\xE1gina de instalaci\xF3n que ya ten\xEDas, Buzz conserva el interruptor on/off como elecci\xF3n tuya.

### 4. Desinstalar y actualizar

- **Remove** quita la instalaci\xF3n y su interruptor. Un plugin incluido que reemplazaba una instalaci\xF3n sigue la elecci\xF3n.
- **Update** descarga el \xFAltimo commit de la fuente y reinicia el plugin. Si el plugin ten\xEDa sesiones de agente trabajando, ese trabajo no se corta: la revisi\xF3n nueva entra en las sesiones nuevas y la vieja vive hasta que acaba su \xFAltimo turno (como mucho una hora).
- Si un plugin no est\xE1 **activo**, se actualiza igual pero no aparece hasta **Restart agents** o reiniciar Buzz.

## Permisos y confianza

- **Los plugins corren sin sandbox**: pueden lo que pueda la app. Instala solo desde fuentes que conozcas. **Solo desde este repositorio** es una buena regla para los de la comunidad.
- Un plugin puede **restringirse** a una lista de plugins aprobados (plugin trust), declarar **variables de entorno** (\`agentEnv\`) para un proceso que lanza, o exigir una **versi\xF3n m\xEDnima de Buzz** (\`minBuzzVersion\`).
- Si el plugin trae un **link de instalaci\xF3n** o se instala por pol\xEDtica, Buzz ense\xF1a la concesi\xF3n para revisarla antes de dar acceso a variables.
- Los ajustes de plugin no se tocan a mano en la base de datos: se cambian desde su p\xE1gina de ajustes o desde la API del plugin.

## Anatom\xEDa de un plugin (para quien quiera programar)

- Se escribe en **TypeScript/React** y corre sobre **Cordis** (\`@deepseek-ai/cordis\`): el plugin declara en \`inject\` los servicios que necesita (\`pages\`, \`react\`, \`shortcuts\`, \`commands\`, \`notifications\`\u2026) y su \`apply(ctx)\` se ejecuta cuando est\xE1n listos.
- Todo lo que registra (p\xE1ginas, comandos, atajos, temporizadores, listeners) **se limpia solo** cuando el plugin se apaga o se sustituye.
- El API es de **vista previa**: los detalles cambian entre versiones de Buzz; el c\xF3digo de los plugins incluidos en \`src/bundled/\` es la mejor referencia.
- Se compila con \`npm ci && npm run build\` y el resultado se sube al repo (las carpetas \`dist/\` de \`buzz-artefakte\` est\xE1n versionadas).

## Comprobar que funciona

1. Inst\xE1lalo y **recarga Buzz** (\u2318R) si no aparece.
2. Busca su **p\xE1gina** en la barra lateral o su entrada en el **men\xFA \`\u2026\`** del canal.
3. Si es un plugin de agentes, p\xEDdele a un agente que use una de sus herramientas o revisa su actividad.
`;var ve=`*Language: English \xB7 [Espa\xF1ol](07-Que-es-un-plugin)*

# 7. What a plugin is and how to install it

## What it is

A **plugin** is an extension you add to Buzz **without modifying the application**. It can provide:

- **Pages and panels** inside the app (a tab in the sidebar, a view inside a channel, a side panel).
- Its own **settings**.
- **Cards** inside messages or the chat (for example, a ticket or an event).
- **Tools for agents**: functions an agent can call (\`tickets_create\`, \`pin\`\u2026).
- **Behaviour**: listening to events, processing messages, reacting.

The app provides the navigation, the settings, the installation and the error boundaries: if a plugin's page fails, the rest of Buzz stays alive.

## Where they live

- **Bundled plugins**: they come inside Buzz and they are what make up much of the app (Channels, Agents, Inbox, GitHub, agent harnesses\u2026). Turn them on and off in **Settings \u2192 Manage plugins**.
- **Installed plugins**: the ones you add yourself. They are stored **one per folder** in your profile's plugins folder. Each one builds to a single JS file with its settings and its manifest (\`dist/plugin.js\`, \`dist/manifest.json\`).

## Installing a plugin

### 1. From Git (the usual way)

**Settings \u2192 Plugins \u2192 Manage plugins \u2192 Add from Git** (open Settings with the **Buzz \u2192 Settings\u2026** menu or **\u2318 + ,**; see chapter 1) and fill in:

| Field | What to put |
|---|---|
| **Repository** | Repo URL, e.g. \`https://github.com/nonopp/buzz-artefakte\` |
| **Branch** | optional; if you leave it out, the default branch. For our Tickets fork: \`nonopp/main\` |
| **Folder** | the folder containing \`plugin.js\`/\`manifest.json\`, e.g. \`tickets/dist\` |

### 2. From the community Marketplace

**Manage plugins \u2192 Marketplace** lists plugins from other people. Viewing a listing installs nothing; you need **Add**, which installs the commit you reviewed.

### 3. From a previous install

If you reinstall a plugin page you already had, Buzz keeps the on/off switch as your choice.

### 4. Uninstalling and updating

- **Remove** deletes the installation and its switch. A bundled plugin that was replacing an installation follows your choice.
- **Update** downloads the latest commit from the source and restarts the plugin. If the plugin had agent sessions working, that work isn't cut off: the new revision goes into new sessions and the old one lives until it finishes its last turn (at most an hour).
- If a plugin isn't **active**, it still updates but doesn't show up until **Restart agents** or a Buzz restart.

## Permissions and trust

- **Plugins run without a sandbox**: they can do whatever the app can. Only install from sources you trust. **Only from this repository** is a good rule for the community ones.
- A plugin can be **restricted** to a list of approved plugins (plugin trust), declare **environment variables** (\`agentEnv\`) for a process it launches, or require a **minimum Buzz version** (\`minBuzzVersion\`).
- If the plugin ships an **install link** or is installed by policy, Buzz shows the grant so you can review it before giving access to variables.
- Plugin settings are not edited by hand in the database: change them from their settings page or from the plugin API.

## Anatomy of a plugin (for anyone who wants to code)

- It's written in **TypeScript/React** and runs on **Cordis** (\`@deepseek-ai/cordis\`): the plugin declares the services it needs in \`inject\` (\`pages\`, \`react\`, \`shortcuts\`, \`commands\`, \`notifications\`\u2026) and its \`apply(ctx)\` runs once they're ready.
- Everything it registers (pages, commands, shortcuts, timers, listeners) **cleans itself up** when the plugin is turned off or replaced.
- The API is a **preview**: details change between Buzz versions; the code of the bundled plugins in \`src/bundled/\` is the best reference.
- It's built with \`npm ci && npm run build\` and the result is uploaded to the repo (the \`dist/\` folders in \`buzz-artefakte\` are committed).

## Checking that it works

1. Install it and **reload Buzz** (\u2318R) if it doesn't show up.
2. Look for its **page** in the sidebar or for its entry in the channel's **\`\u2026\` menu**.
3. If it's an agent plugin, ask an agent to use one of its tools, or check its activity.
`;var ze=`# 8. Plugins oficiales (incluidos en Buzz)

Estos plugins **vienen dentro de Buzz**. No hay que instalarlos: se activan o desactivan en **Settings \u2192 Manage plugins**. Mucha de la app que usas a diario es, por dentro, uno de estos plugins.

## P\xE1ginas principales

| Plugin | Para qu\xE9 |
|---|---|
| **Channels** | Canales, chats, DMs, hilos, redactor, pines, canvas, huddles. Es la pantalla principal; est\xE1 siempre activo |
| **Agents** | Crear y gestionar agentes, harnesses (Claude Code, Codex, Goose, Pi, Builderlab), equipos, Marketplace de agentes, Activity, memoria |
| **Inbox** | Bandeja de lo que requiere tu atenci\xF3n: menciones, avisos, tareas |
| **Repos** | Navegador de repositorios de la comunidad/equipo, con archivos, commits y ramas |
| **Terminal** | Terminal integrada para abrir con un click desde un mensaje |
| **Docs** | Visor de documentos |
| **Scheduled** | Mensajes programados y su gesti\xF3n |
| **Profiles** | P\xE1gina de la comunidad: qu\xE9 es y qui\xE9n est\xE1 |

## Conversaci\xF3n y contenido

| Plugin | Para qu\xE9 |
|---|---|
| **Focus** | Vista enfocada de una conversaci\xF3n |
| **Huddles** | Voz en canales y DMs |
| **Reminders** | Recordatorios y avisos de vencimiento locales (activo por defecto) |
| **Link previews** | Tarjetas de vistas previas de enlaces web (se puede apagar aqu\xED mismo) |
| **Emoji** | Selector de emoji |
| **Mermaid** | Diagramas Mermaid en los mensajes |
| **Charts** | Gr\xE1ficos en los mensajes |
| **Diffs** | Visor de diferencias de c\xF3digo |
| **Changesets** | Visor de cambios |
| **Screenshots** | Capturas adjuntas autom\xE1ticas en macOS (HEIC/TIFF) |
| **Drafts sent** | Recupera borradores que se enviaron por error o a medias |

## Automatizaci\xF3n y agentes

| Plugin | Para qu\xE9 |
|---|---|
| **Workflows** | Automatizaciones por mensaje, reacci\xF3n, horario o webhook (apagado por defecto) |
| **Smart routing** | Sugerencias de a qui\xE9n o a qu\xE9 equipo va una petici\xF3n |
| **Bestie** | Asistente personal (apagado por defecto) |
| **Bitties** | Avatares pixel-art generados del nombre del agente (apagado por defecto) |
| **Mesh compute** | Recursos de c\xF3mputo compartidos para agentes |
| **Harnesses**: Claude Code, Codex, Goose, Pi | Conectores de agentes locales a cada proveedor/CLI |
| **Builderlab** | Agentes remotos/hosted (Builderlab) sin configuraci\xF3n local |
| **Community marketplace** | Cat\xE1logo de agentes y plugins compartidos por la comunidad |

## Administraci\xF3n y seguridad

| Plugin | Para qu\xE9 |
|---|---|
| **Moderation** | Herramientas de moderaci\xF3n para owners y admins |
| **Relay staff** | Operaci\xF3n del relay por parte del equipo que lo administra |
| **Identity naming** | Nombres e identidades de la comunidad |
| **Plugin development** | Utilidades para desarrollar plugins desde Buzz |
| **Feedback** | Env\xEDo de comentarios |
| **Profiles / Org** | Configuraci\xF3n de la comunidad/organizaci\xF3n |

## C\xF3mo distinguirlos de un plugin instalado

- Los incluidos aparecen en **Manage plugins** sin fuente ni rama; solo tienen el interruptor on/off.
- Un plugin instalado muestra su **fuente** (repo/rama/carpeta o URL) y tiene **Update** y **Remove**.
- Si quieres volver todo a como ven\xEDa, el bot\xF3n **Reset** de las preferencias de plugins devuelve las elecciones a su valor por defecto.

> **Consejo**: desactivar un plugin puede quitar m\xE1s que una pesta\xF1a. Si apagas **Reminders**, se van sus avisos; si apagas **Workflows**, desaparecen los controles de los workflows que corren en el relay.
`;var we=`*Language: English \xB7 [Espa\xF1ol](08-Plugins-oficiales)*

# 8. Official plugins (bundled with Buzz)

These plugins **come inside Buzz**. There's nothing to install: you turn them on or off in **Settings \u2192 Manage plugins**. Much of the app you use every day is, underneath, one of these plugins.

## Main pages

| Plugin | What it's for |
|---|---|
| **Channels** | Channels, chats, DMs, threads, composer, pins, canvas, huddles. It's the main screen; it's always on |
| **Agents** | Creating and managing agents, harnesses (Claude Code, Codex, Goose, Pi, Builderlab), teams, agent Marketplace, Activity, memory |
| **Inbox** | A tray of what needs your attention: mentions, alerts, tasks |
| **Repos** | Browser for the community/team repositories, with files, commits and branches |
| **Terminal** | Built-in terminal, opened with one click from a message |
| **Docs** | Document viewer |
| **Scheduled** | Scheduled messages and their management |
| **Profiles** | Community page: what it is and who's in it |

## Conversation and content

| Plugin | What it's for |
|---|---|
| **Focus** | Focused view of one conversation |
| **Huddles** | Voice in channels and DMs |
| **Reminders** | Local reminders and due-date alerts (on by default) |
| **Link previews** | Preview cards for web links (you can turn it off right here) |
| **Emoji** | Emoji picker |
| **Mermaid** | Mermaid diagrams in messages |
| **Charts** | Charts in messages |
| **Diffs** | Code diff viewer |
| **Changesets** | Changeset viewer |
| **Screenshots** | Automatic screenshot attachments on macOS (HEIC/TIFF) |
| **Drafts sent** | Recovers drafts that were sent by mistake or half-written |

## Automation and agents

| Plugin | What it's for |
|---|---|
| **Workflows** | Automations on message, reaction, schedule or webhook (off by default) |
| **Smart routing** | Suggestions about who or which team a request goes to |
| **Bestie** | Personal assistant (off by default) |
| **Bitties** | Pixel-art avatars generated from the agent's name (off by default) |
| **Mesh compute** | Shared compute resources for agents |
| **Harnesses**: Claude Code, Codex, Goose, Pi | Connectors between local agents and each provider/CLI |
| **Builderlab** | Remote/hosted agents (Builderlab) with no local setup |
| **Community marketplace** | Catalog of agents and plugins shared by the community |

## Administration and security

| Plugin | What it's for |
|---|---|
| **Moderation** | Moderation tools for owners and admins |
| **Relay staff** | Relay operation by the team that runs it |
| **Identity naming** | Community names and identities |
| **Plugin development** | Utilities for developing plugins from inside Buzz |
| **Feedback** | Sending feedback |
| **Profiles / Org** | Community/organisation settings |

## How to tell them apart from an installed plugin

- Bundled ones appear in **Manage plugins** with no source or branch; they only have the on/off switch.
- An installed plugin shows its **source** (repo/branch/folder or URL) and has **Update** and **Remove**.
- If you want everything back the way it came, the **Reset** button in the plugin preferences returns your choices to their default value.

> **Tip**: turning a plugin off can remove more than a tab. If you turn off **Reminders**, its alerts go with it; if you turn off **Workflows**, the controls for the workflows running on the relay disappear.
`;var ke="# 9. Plugins de la comunidad: buzz-artefakte\n\nEl repositorio **`buzz-artefakte`** (original de la Universidad de Potsdam, <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte>) es una colecci\xF3n de plugins hechos por la comunidad que a\xF1aden **artefactos compartidos** a los canales.\n\n## Qu\xE9 es un artefacto de canal\n\nUn **artefacto** es un objeto que vive **dentro de un canal**, guardado como un evento NIP-AR de Nostr (kind `45010`) en el relay.\n\n- **Acceso = pertenencia al canal**: quien est\xE1 en el canal ve y edita el artefacto; humanos y agentes por igual.\n- Sin servidor aparte, sin credenciales extra: el plugin usa tu sesi\xF3n de Buzz.\n- El canal es la unidad de permisos: si sales, dejas de verlo; si el canal se borra, se va con \xE9l.\n\n## Los cinco plugins\n\n| Plugin (`uds.*`) | Nombre en Buzz | Qu\xE9 a\xF1ade |\n|---|---|---|\n| `whiteboard` | **Whiteboards** | Pizarras Excalidraw compartidas, con herramientas `whiteboard_*` para agentes |\n| `sheets` | **Tablas** | Hojas de c\xE1lculo con f\xF3rmulas, con herramientas `sheet_*` |\n| `slides` | **Slides** | Presentaciones por diapositivas: editar sobre la diapositiva, dise\xF1os, presentar, ventana propia o HTML exportable, exportar a PowerPoint, con herramientas `slides_*` |\n| `tickets` | **Tickets** | Tablero kanban por canal y global (\xABTodos los canales\xBB) sobre tareas `buzz.task`, con herramientas `tickets_*` |\n| `calendar` | **Calendario** | Eventos por canal con campos NIP-52, vistas de mes y lista, tarjetas en el chat, `.ics`, \xABA\xF1adir a Outlook\xBB, con herramientas `calendar_*` |\n\n## Instalaci\xF3n\n\n**Ajustes \u2192 Plugins \u2192 Gestionar plugins \u2192 Add from Git** (men\xFA **Buzz \u2192 Settings\u2026** o **\u2318 + ,**), una vez por plugin:\n\n| Plugin | Repositorio | Carpeta |\n|---|---|---|\n| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |\n| Tablas | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |\n| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |\n| Slides | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |\n| Calendario | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |\n\nSi quieres la versi\xF3n **con las mejoras de esta fork** (i18n, Markdown y enlaces `buzz://`), usa en Tickets el repositorio `https://github.com/nonopp/buzz-artefakte`, rama **`nonopp/main`** y carpeta `tickets/dist`.\n\n## C\xF3mo se usan\n\n- **Whiteboards, Tablas y Tickets** aparecen en el **dock de la app**.\n- **Tickets** tambi\xE9n est\xE1 en el **men\xFA `\u2026` del canal** (\xABTickets junto al chat\xBB).\n- **Calendario** tiene su vista propia y tarjetas en el chat.\n- **Slides** se abre desde su p\xE1gina y las tarjetas en el chat renderizan enlaces `buzz://plugin?id=uds.slides&\u2026`.\n\n## Lo que conviene saber\n\n- **No necesitan credenciales** ni lanzan programas externos.\n- Los plugins corren **sin sandbox**: inst\xE1lalos solo desde este repositorio (o desde la fork que conozcas).\n- Los artefactos tienen **l\xEDmite de tama\xF1o** por evento (64 KB en Slides). Las im\xE1genes se enlazan con `https://`, no se embeben (por ahora).\n- **Calendario** usa un artefacto con campos NIP-52 en vez de eventos NIP-52 puros, porque el relay de Buzz no acepta a\xFAn los kinds 31922\u201331925. Cuando los acepte, se pueden convertir 1:1.\n- En los plugins de artefactos, el idioma de la interfaz puede variar: los originales est\xE1n en alem\xE1n; la fork de Tickets a\xF1ade **ingl\xE9s por defecto, alem\xE1n y espa\xF1ol**.\n\n## Estructura del repositorio\n\n```\nbuzz-artefakte/\n\u251C\u2500 whiteboard/   \u2192 src/ + dist/\n\u251C\u2500 sheets/       \u2192 src/ + dist/\n\u251C\u2500 slides/       \u2192 src/ + dist/\n\u251C\u2500 tickets/      \u2192 src/ + dist/  (y GUIA.es.md en la fork)\n\u251C\u2500 calendar/     \u2192 src/ + dist/\n\u2514\u2500 README.md / README.es.md / README.de.md  (en la fork: EN, ES, DE)\n```\n\nCada plugin se compila con `npm ci && npm run build` dentro de su carpeta y el resultado (`dist/`) se versiona en el repo, porque Buzz instala directamente esa carpeta.\n\n> **Siguiente parada**: el cap\xEDtulo 10 entra a fondo en el m\xE1s desarrollado: **Tickets**.\n";var Ie='*Language: English \xB7 [Espa\xF1ol](09-Plugins-de-la-comunidad)*\n\n# 9. Community plugins: buzz-artefakte\n\nThe **`buzz-artefakte`** repository (originally from the University of Potsdam, <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte>) is a collection of community-made plugins that add **shared artifacts** to channels.\n\n## What a channel artifact is\n\nAn **artifact** is an object that lives **inside a channel**, stored as a NIP-AR Nostr event (kind `45010`) on the relay.\n\n- **Access = channel membership**: whoever is in the channel sees and edits the artifact; humans and agents alike.\n- No separate server, no extra credentials: the plugin uses your Buzz session.\n- The channel is the unit of permissions: if you leave, you stop seeing it; if the channel is deleted, it goes with it.\n\n## The five plugins\n\n| Plugin (`uds.*`) | Name in Buzz | What it adds |\n|---|---|---|\n| `whiteboard` | **Whiteboards** | Shared Excalidraw boards, with `whiteboard_*` tools for agents |\n| `sheets` | **Sheets** | Spreadsheets with formulas, with `sheet_*` tools |\n| `slides` | **Slides** | Slide decks: edit on the slide, layouts, present, its own window or exportable HTML, export to PowerPoint, with `slides_*` tools |\n| `tickets` | **Tickets** | Per-channel and global kanban board ("All channels") over `buzz.task` tasks, with `tickets_*` tools |\n| `calendar` | **Calendar** | Per-channel events with NIP-52 fields, month and list views, cards in the chat, `.ics`, "Add to Outlook", with `calendar_*` tools |\n\n## Installation\n\n**Settings \u2192 Plugins \u2192 Manage plugins \u2192 Add from Git** (menu **Buzz \u2192 Settings\u2026** or **\u2318 + ,**), once per plugin:\n\n| Plugin | Repository | Folder |\n|---|---|---|\n| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |\n| Sheets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |\n| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |\n| Slides | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |\n| Calendar | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |\n\nIf you want the version **with this fork\'s improvements** (i18n, Markdown and `buzz://` links), use the repository `https://github.com/nonopp/buzz-artefakte` for Tickets, branch **`nonopp/main`**, folder `tickets/dist`.\n\n## How to use them\n\n- **Whiteboards, Sheets and Tickets** appear in the **app dock**.\n- **Tickets** is also in the **channel\'s `\u2026` menu** ("Tickets next to the chat").\n- **Calendar** has its own view and cards in the chat.\n- **Slides** opens from its page, and cards in the chat render `buzz://plugin?id=uds.slides&\u2026` links.\n\n## Good to know\n\n- They **don\'t need credentials** and they don\'t launch external programs.\n- Plugins run **without a sandbox**: only install them from this repository (or from the fork you know).\n- Artifacts have a **size limit** per event (64 KB in Slides). Images are linked with `https://`, not embedded (for now).\n- **Calendar** uses an artifact with NIP-52 fields instead of pure NIP-52 events, because the Buzz relay doesn\'t accept kinds 31922\u201331925 yet. Once it does, they can be converted 1:1.\n- In the artifact plugins, the interface language may vary: the originals are in German; the Tickets fork adds **English by default, German and Spanish**.\n\n## Repository structure\n\n```\nbuzz-artefakte/\n\u251C\u2500 whiteboard/   \u2192 src/ + dist/\n\u251C\u2500 sheets/       \u2192 src/ + dist/\n\u251C\u2500 slides/       \u2192 src/ + dist/\n\u251C\u2500 tickets/      \u2192 src/ + dist/  (plus GUIA.es.md in the fork)\n\u251C\u2500 calendar/     \u2192 src/ + dist/\n\u2514\u2500 README.md / README.es.md / README.de.md  (in the fork: EN, ES, DE)\n```\n\nEach plugin is built with `npm ci && npm run build` inside its own folder and the result (`dist/`) is committed to the repo, because Buzz installs that folder directly.\n\n> **Next stop**: chapter 10 goes deep into the most developed one: **Tickets**.\n';var Ce='# 10. Tickets: el plugin que estamos desarrollando\n\n**Tickets** (`uds.tickets`) a\xF1ade un **tablero kanban** a Buzz. Naci\xF3 en `buzz-artefakte` y en la fork `nonopp/buzz-artefakte` (rama **`nonopp/main`**) le estamos a\xF1adiendo mejoras.\n\n> Gu\xEDa de uso paso a paso: <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/tickets/GUIA.es.md>\n> Este cap\xEDtulo explica **por qu\xE9** funciona como funciona y **qu\xE9 hemos cambiado**.\n\n## Qu\xE9 hace\n\n- **Un tablero por canal**: los tickets se guardan como tareas `buzz.task` (artefactos NIP-AR, kind `45010`) del canal.\n- **Tablero global \xABTodos los canales\xBB**: junta los tickets de todos los canales en los que est\xE1s.\n- **Cuatro columnas**: Abierto, En curso, Hecho y Cancelado. Se cambia de estado **arrastrando** la tarjeta o desde el men\xFA `\u2026` de la tarjeta.\n- **Orden manual dentro de cada columna**: arrastra una tarjeta a la mitad superior o inferior de otra (una l\xEDnea de color marca d\xF3nde va a caer) o usa **\u2191 Subir / \u2193 Bajar** en el men\xFA `\u2026`. Soltar en el fondo de la columna la manda al final. Los tickets nuevos aparecen arriba; el orden se guarda en el ticket (etiqueta `order`) y lo ve todo el canal.\n- **Tarjeta**: ID corto (`#a1b2c3`), t\xEDtulo, primeras l\xEDneas de la descripci\xF3n, creador, \xFAltimo editor, responsables y, si es subticket, enlace al padre con el progreso (p. ej. *2 de 3 hechos*).\n- **Di\xE1logo del ticket**: t\xEDtulo, descripci\xF3n, estado, responsables (m\xE1ximo **4**), padre, **+ Subticket**, **Cancelar ticket** y copia del ID.\n- **B\xFAsqueda** por t\xEDtulo o por `#ID` y filtro **Solo m\xEDos**.\n- **Responsables**: personas y agentes del canal.\n- **Agentes**: herramientas `tickets_create`, `tickets_list`, `tickets_open` y `tickets_update`. Cuando un agente crea o edita, la tarjeta lo muestra.\n\n## Las mejoras de esta fork\n\n### 1. Idioma (i18n)\n\nLa interfaz est\xE1 disponible en **ingl\xE9s (por defecto), alem\xE1n y espa\xF1ol**, con selector en la cabecera. El idioma inicial sale del idioma del navegador; el que elijas se recuerda en el dispositivo. Las etiquetas que ves en la gu\xEDa (Responsables, \xAB+ Subticket\xBB, \xABJunto al chat\xBB) son las de la versi\xF3n en espa\xF1ol.\n\n### 2. Markdown en la descripci\xF3n\n\nLa descripci\xF3n se renderiza como Markdown en la tarjeta y en la vista previa del di\xE1logo: negritas, listas, c\xF3digo, tablas y **enlaces clicables**.\n\n### 3. Enlaces a mensajes e hilos: `buzz://` y pegado inteligente\n\nAqu\xED estaba el problema real que dio origen a la fork:\n\n- Buzz copia \xABCopy link\xBB de un mensaje como `https://<comunidad>/open/message?channel=\u2026&id=\u2026&thread=\u2026`. Ese enlace abre el navegador, no la app, y el Markdown de Buzz solo autolinkea `http(s)`.\n- Adem\xE1s, un enlace `buzz://` en el Markdown del host **no se autolinkea**; hace falta convertirlo a enlace antes de renderizar.\n- Y aunque se pinte como enlace, `buzz://` **necesita la sesi\xF3n** del relay para navegar. Sin esa prop `session`, el clic no hace nada.\n\nLo que hace la fork:\n\n1. Al **renderizar** la descripci\xF3n, los `buzz://\u2026` se convierten en enlaces clicables.\n2. Al **pegar** un enlace `https://\u2026/open/message?\u2026` o `/open/channel/<id>` en la descripci\xF3n, se convierte al vuelo a `buzz://message?\u2026` / `buzz://channel/<id>` y se **guarda as\xED**.\n3. Al abrir el enlace se pasa la **sesi\xF3n** del relay, de modo que el clic abre el hilo dentro de Buzz.\n\n**Forma correcta**: `buzz://message?channel=\u2026&id=\u2026&thread=\u2026`. La forma can\xF3nica **no lleva dominio dentro**: poner `buzz:` delante del dominio (`buzz://<relay>/open/\u2026`) da error.\n\n### 4. Fecha de finalizaci\xF3n (opcional)\n\nUna tarea sin fecha no se planifica. El ticket admite una fecha de finalizaci\xF3n **opcional**: se pone en el di\xE1logo (campo de fecha, con **Quitar fecha** y vista previa de la placa) o, desde un agente, con `due` en `tickets_create` / `tickets_update` (`""` la quita).\n\n- En la tarjeta sale en la **fila de arriba, junto al ID corto y el canal**, como una placa: **verde** mientras el d\xEDa no ha pasado, **roja** con `\u26A0` cuando ya pas\xF3. Los tickets **hechos** o **cancelados** la muestran en gris: el trabajo ya est\xE1 cerrado y no tiene sentido seguir gritando.\n- Se guarda como etiqueta `due` con el **d\xEDa natural local** (`AAAA-MM-DD`), sin hora: ninguna zona horaria puede mover la fecha de d\xEDa.\n- Una fecha imposible (`2026-02-30`) o mal escrita (`31/12/2026`) se rechaza con error; no se escribe nada.\n\n### 5. Documentaci\xF3n\n\n- README **en ingl\xE9s** (`README.md`, portada), **espa\xF1ol** (`README.es.md`) y **alem\xE1n original** (`README.de.md`).\n- Gu\xEDa de uso en espa\xF1ol: `tickets/GUIA.es.md`.\n- Rama por defecto del fork: `nonopp/main`.\n\n## Instalaci\xF3n de la fork\n\n**Ajustes \u2192 Plugins \u2192 Manage plugins \u2192 Add from Git**:\n\n| Campo | Valor |\n|---|---|\n| Repositorio | `https://github.com/nonopp/buzz-artefakte` |\n| Rama | `nonopp/main` |\n| Carpeta | `tickets/dist` |\n\nInstala, **recarga Buzz** (\u2318R) y abre **Tickets** en el men\xFA `\u2026` de un canal.\n\n## Modelo de datos (para agentes y curiosos)\n\n- Cada ticket es un artefacto del canal con identificador propio, t\xEDtulo, descripci\xF3n, estado, responsables, padre y marcas de creador/editor.\n- Se referencia por **ID corto** (`#a1b2c3`) en mensajes y descripciones.\n- Se accede con las herramientas `tickets_*`; los agentes firman con su propia identidad, por eso se distingue qui\xE9n lo hizo.\n\n## Estado y pendientes\n\nMejoras ya en `nonopp/main`: i18n, **orden manual de tarjetas dentro de una columna**, Markdown, `buzz://` + pegado, la sesi\xF3n del enlace y la **fecha de finalizaci\xF3n opcional**. **Pendiente de upstream** (issues abiertos en <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte/issues>):\n\n- #2: que el Markdown del host haga que los enlaces `buzz://` funcionen directamente con la propuesta de `session`.\n- #1: lo que queda de la lista \u2014etiquetas, prioridad y discusi\xF3n dentro del ticket\u2014 (el orden manual y la fecha l\xEDmite ya est\xE1n hechos en la fork y propuestos en el issue).\n- A\xF1adir un archivo `LICENSE` en el repositorio original, que es lo que permite formalizar las mejoras upstream.\n\n> **Idea clave**: Tickets es un tablero que vive en el canal y comparte permisos con \xE9l; la fork arregla que los enlaces a hilos de Buzz abran de verdad el hilo, y lo documenta en tres idiomas.\n';var Ae="# 10. Tickets: the plugin we're building\n\n*Language: [Espa\xF1ol](10-Plugin-Tickets) \xB7 English*\n\n**Tickets** (`uds.tickets`) adds a **kanban board** to Buzz. It started life in `buzz-artefakte`, and in the `nonopp/buzz-artefakte` fork (branch **`nonopp/main`**) we're adding improvements to it.\n\n> Step-by-step usage guide: <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/tickets/GUIA.es.md>\n> This chapter explains **why** it works the way it does and **what we've changed**.\n\n## What it does\n\n- **One board per channel**: tickets are stored as `buzz.task` tasks (NIP-AR artifacts, kind `45010`) of the channel.\n- **Global \"All channels\" board**: brings together the tickets from every channel you're in.\n- **Four columns**: Open, In progress, Done and Cancelled. The status changes by **dragging** the card or from the card's `\u2026` menu.\n- **Manual order within a column**: drag a card onto the upper or lower half of another one (a coloured line shows where it will land) or use **\u2191 Move up / \u2193 Move down** in the `\u2026` menu. Dropping on the column background sends it to the end. New tickets appear on top; the order is stored on the ticket itself (`order` tag) and everybody in the channel sees it.\n- **Card**: short ID (`#a1b2c3`), title, the first lines of the description, creator, last editor, assignees and, if it's a sub-ticket, a link to the parent with the progress (e.g. *2 of 3 done*). If the ticket has a **due date**, a coloured pill sits in the top row, next to the short ID and channel: green while the day has not passed, red once it has.\n- **Ticket dialog**: title, description, status, assignees (max **4**), parent, **+ Subticket**, **Cancel ticket** and copy ID.\n- **Search** by title or by `#ID`, plus an **Only mine** filter.\n- **Assignees**: people and agents in the channel.\n- **Agents**: `tickets_create`, `tickets_list`, `tickets_open` and `tickets_update` tools. When an agent creates or edits, the card shows it.\n\n## What this fork improves\n\n### 1. Language (i18n)\n\nThe interface is available in **English (default), German and Spanish**, with a selector in the header. The initial language comes from your browser language; whichever you pick is remembered on the device. The labels shown in the guide (Assignees, \"+ Subticket\", \"Next to the chat\") are the ones in the Spanish version.\n\n### 2. Markdown in the description\n\nThe description is rendered as Markdown on the card and in the dialog preview: bold, lists, code, tables and **clickable links**.\n\n### 3. Links to messages and threads: `buzz://` and smart paste\n\nThis is where the real problem that gave rise to the fork was:\n\n- Buzz copies a message's \"Copy link\" as `https://<community>/open/message?channel=\u2026&id=\u2026&thread=\u2026`. That link opens the browser, not the app, and Buzz's Markdown only autolinks `http(s)`.\n- On top of that, a `buzz://` link in the host's Markdown **is not autolinked**; it has to be turned into a link before rendering.\n- And even when it is rendered as a link, `buzz://` **needs the relay session** to navigate. Without that `session` prop, the click does nothing.\n\nWhat the fork does:\n\n1. When **rendering** the description, `buzz://\u2026` are turned into clickable links.\n2. When **pasting** an `https://\u2026/open/message?\u2026` or `/open/channel/<id>` link into the description, it is converted on the fly to `buzz://message?\u2026` / `buzz://channel/<id>` and **saved that way**.\n3. When the link is opened, the relay **session** is passed in, so the click opens the thread inside Buzz.\n\n**Correct form**: `buzz://message?channel=\u2026&id=\u2026&thread=\u2026`. The canonical form **has no domain inside**: putting `buzz:` in front of the domain (`buzz://<relay>/open/\u2026`) errors out.\n\n### 4. Optional due date\n\nA task without a date cannot be planned. Tickets accept an **optional** due date: set it in the dialog (date field, with **Remove date** and a pill preview) or, from an agent, with `due` on `tickets_create` / `tickets_update` (`\"\"` clears it).\n\n- On the card it sits in the **top row, next to the short ID and channel**, as a pill: **green** while the day has not passed, **red** with a `\u26A0` once it has. **Done** or **cancelled** tickets show it in grey: the work is closed and there is no point in keeping the alarm on.\n- Stored as a `due` tag with the **local calendar day** (`YYYY-MM-DD`), no time: no timezone can shift it.\n- An impossible date (`2026-02-30`) or a badly written one (`31/12/2026`) is rejected with an error; nothing is written.\n\n### 5. Documentation\n\n- README **in English** (`README.md`, cover), **Spanish** (`README.es.md`) and **original German** (`README.de.md`).\n- Usage guide in Spanish: `tickets/GUIA.es.md`.\n- Fork's default branch: `nonopp/main`.\n\n## Installing the fork\n\n**Settings \u2192 Plugins \u2192 Manage plugins \u2192 Add from Git**:\n\n| Field | Value |\n|---|---|\n| Repository | `https://github.com/nonopp/buzz-artefakte` |\n| Branch | `nonopp/main` |\n| Folder | `tickets/dist` |\n\nInstall it, **reload Buzz** (\u2318R) and open **Tickets** from a channel's `\u2026` menu.\n\n## Data model (for agents and the curious)\n\n- Each ticket is a channel artifact with its own identifier, title, description, status, assignees, parent and creator/editor marks.\n- It is referenced by **short ID** (`#a1b2c3`) in messages and descriptions.\n- It is accessed through the `tickets_*` tools; agents sign with their own identity, which is why you can tell who did what.\n\n## Status and pending work\n\nImprovements already in `nonopp/main`: i18n, **manual card order within a column**, Markdown, `buzz://` + paste, the link session and the **optional due date**. **Pending upstream** (open issues at <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte/issues>):\n\n- #2: have the host's Markdown make `buzz://` links work directly, with the `session` proposal.\n- #1: what is left of the list \u2014labels, priority and discussion inside the ticket\u2014 (manual ordering and the due date are done in the fork and proposed on the issue).\n- Add a `LICENSE` file to the original repository, which is what allows the improvements to be formalized upstream.\n\n> **Key idea**: Tickets is a board that lives in the channel and shares its permissions; the fork fixes it so links to Buzz threads actually open the thread, and documents it in three languages.\n";var Se=`# 11. Preguntas frecuentes y problemas

## Sobre el curso y la wiki

**Escribo a un agente en un canal y no contesta.** \u26A0\uFE0F En un canal (y en un hilo) el agente solo recibe lo que se le **menciona**: escribe \`@\` y su nombre \u2014\`@Hermes MAC\`\u2014, o el equipo (\`@equipo\`). Sin menci\xF3n no se entera. En **DM** responde siempre, sin mencionar. Con las personas pasa igual: lo leer\xE1n al entrar, pero el aviso solo les salta si las nombras.

**\xBFEs demasiado largo incluir una introducci\xF3n a Buzz?**
No. Quien ya usa Buzz se salta los cap\xEDtulos 1\u20136 y va directo al 7. Quien llega nuevo necesita entender identidad, comunidad, canales y agentes para que un tablero de tickets o un calendario tengan sentido. Los plugins sin contexto son botones; con contexto son herramientas.

**\xBFEn qu\xE9 idiomas est\xE1?**
En espa\xF1ol y en ingl\xE9s (cada cap\xEDtulo tiene su p\xE1gina EN).

## Sobre Buzz

**No encuentro los ajustes.** En Buzz de escritorio ya no est\xE1n abajo: el \xAB+\xBB de la barra inferior solo crea. Se abren desde la **barra de men\xFAs** del sistema \u2014en macOS, men\xFA **Buzz \u2192 Settings\u2026**, o **\u2318 + ,**\u2014; en Windows y Linux, el men\xFA de la aplicaci\xF3n arriba a la izquierda \u2192 **Settings\u2026**. El clic derecho no los muestra. Probado en Buzz 1.0.21.

**\xBFC\xF3mo a\xF1ado a alguien a mi comunidad?** Depende de qui\xE9n sea la comunidad. Si es **tuya y alojada** (creada en Buzz o Builderlab): **Ajustes \u2192 Administration \u2192 Membership \u2192 Invite members** \u2014 pegas su **Buzz ID** (\`npub\u2026\`) y pulsas **Add member**, o le creas un **enlace de invitaci\xF3n** (**Invite with a link** \u2192 **Expires after** \u2192 **Copy link**). Si es **tuya en servidor propio**, la app no trae bot\xF3n: se a\xF1ade o se acu\xF1a el enlace desde el servidor (p\xEDdelo a quien lo lleve). Si la comunidad **es de otra persona**, no puedes hacer nada: pide a su owner o admin que te a\xF1ada tu Buzz ID o te invite \u2014 en las alojadas la direcci\xF3n sola no da acceso. Y dos avisos: la invitaci\xF3n abre la **comunidad**, no los canales privados (a esos hay que a\xF1adirte aparte), y solo vale para **la identidad** con la que abres Buzz. Paso a paso, con enlace y sin \xE9l, en el cap\xEDtulo 2.

**Un agente ignora mi menci\xF3n.** Comprueba que est\xE1 en el canal (se une al mencionarlo) y que el harness tiene credenciales. Los agentes remotos que no se encienden se reintentan; mira **Activity** del agente.

**Un enlace no se env\xEDa.** Revisa que no haya una menci\xF3n a alguien que no est\xE1 en el canal sin **Add when I send**, o que el redactor no est\xE9 vac\xEDo. Si hay adjuntos, que no pasen de 10.

**Una notificaci\xF3n no llega (macOS).** Ajustes \u2192 Notifications y permisos del sistema; que no est\xE9 activo \xABNo molestar\xBB.

**Buzz pide FFmpeg.** Es para convertir audio adjunto a \`.m4a\`. Inst\xE1lalo o no uses audios hasta tenerlo.

**Pide permiso del llavero (macOS).** Es normal: las claves y credenciales viven en el llavero. Acepta el acceso de Buzz.

**Quiero reiniciar Buzz sin cortar agentes.** \u2318R recarga Buzz dejando los agentes; hay un comando aparte **Reload Buzz and restart agents**.

**Un huddle no tiene sonido.** Revisa micr\xF3fono en ajustes del sistema y del huddle; mira si hay varias salidas de audio y cu\xE1l est\xE1 activa.

## Sobre plugins

**Instalo un plugin y no aparece.** Recarga Buzz (\u2318R). En un plugin instalado, sugiere **Restart agents** o reiniciar la app. Y mira que est\xE9 **activo** en **Manage plugins**.

**Los plugins son peligrosos.** Corren sin sandbox: pueden lo que la app. Instala solo de fuentes que conozcas (el repositorio oficial de la comunidad o esta fork) y revisa el c\xF3digo si algo te chirr\xEDa.

**He actualizado y el plugin tiene dos versiones un rato.** Es normal durante una actualizaci\xF3n: la revisi\xF3n vieja termina su trabajo (hasta una hora) y la nueva atiende lo nuevo.

**Quiero desactivar la vista previa de enlaces.** **Settings \u2192 Manage plugins \u2192 Link previews**, o escribe el enlace entre \`<\u2026>\`.

**Quiero volver a los valores por defecto de plugins.** Bot\xF3n **Reset** en las preferencias de plugins.

## Sobre Tickets

**Pego \`https://\u2026/open/message?\u2026\` en una descripci\xF3n y no se convierte.** P\xE9galo solo, en el campo Descripci\xF3n (no en medio de un texto pegado de golpe), y comprueba en **Vista previa**. La conversi\xF3n se hace al pegar el enlace.

**Escribo \`buzz://<relay>/open/\u2026\` y da error.** No es v\xE1lido. Usa \`buzz://message?channel=\u2026&id=\u2026&thread=\u2026\`; si tienes el enlace \`https://\u2026\`, p\xE9galo y el plugin hace la conversi\xF3n.

**Un \`buzz://\` se ve como enlace pero no navega.** Es la versi\xF3n sin la correcci\xF3n de la \`session\`: actualiza a \`nonopp/main\` y recarga Buzz.

**\xABSin canal.\xBB al guardar.** Elige canal o abre el tablero desde el men\xFA del canal.

**No puedo poner m\xE1s de 4 responsables.** Es el l\xEDmite actual del plugin.

**Quiero ordenar las tarjetas a mano.** Ya se puede en la versi\xF3n de \`nonopp/main\`: arrastra una tarjeta a la mitad superior o inferior de otra (o **\u2191 Subir / \u2193 Bajar** en el men\xFA \`\u2026\`). En el plugin oficial est\xE1 pedido en el issue #1.
`;var Me=`# 11. Frequently asked questions and troubleshooting

*Language: [Espa\xF1ol](11-FAQ-y-problemas) \xB7 English*

## About the course and the wiki

**I write to an agent in a channel and it doesn't answer.** \u26A0\uFE0F In a channel (and in a thread) an agent only receives what it is **mentioned** in: type \`@\` and its name \u2014\`@Hermes MAC\`\u2014, or the team (\`@team\`). Without a mention it never hears about it. In **DMs** it always answers, no mention needed. With people it's the same: they will read it when they come in, but they only get notified if you name them.

**Isn't it too long to include an introduction to Buzz?**
No. Anyone already using Buzz skips chapters 1\u20136 and goes straight to 7. Newcomers need to understand identity, community, channels and agents for a ticket board or a calendar to make sense. Plugins without context are just buttons; with context they are tools.

**What languages is it in?**
Spanish and English (every chapter has its EN page).

## About Buzz

**I can't find the settings.** In Buzz desktop they are no longer at the bottom: the **+** in the bottom bar only creates. They open from the system **menu bar** \u2014on macOS, menu **Buzz \u2192 Settings\u2026**, or **\u2318 + ,**\u2014; on Windows and Linux, the app menu at the top left \u2192 **Settings\u2026**. Right-click doesn't show them. Tested on Buzz 1.0.21.

**How do I add someone to my community?** It depends on whose community it is. If it is **yours and hosted** (created in Buzz or Builderlab): **Settings \u2192 Administration \u2192 Membership \u2192 Invite members** \u2014 paste their **Buzz ID** (\`npub\u2026\`) and press **Add member**, or create an **invite link** for them (**Invite with a link** \u2192 **Expires after** \u2192 **Copy link**). If it is **yours on your own server**, the app has no button: the member is added or the link is minted from the server (ask whoever runs it). If the community **belongs to someone else**, there is nothing you can do: ask its owner or admin to add your Buzz ID or invite you \u2014 on hosted communities the bare address grants no access. Two caveats: the invitation opens the **community**, not private channels (you have to be added to those separately), and it only works for **the identity** you open Buzz with. Step by step, with and without a link, in chapter 2.

**An agent ignores my mention.** Check that it is in the channel (it joins when mentioned) and that the harness has credentials. Remote agents that don't come up are retried; look at the agent's **Activity**.

**A link won't send.** Check that there's no mention of someone who isn't in the channel without **Add when I send**, or that the composer isn't empty. If there are attachments, make sure there are no more than 10.

**A notification doesn't arrive (macOS).** Settings \u2192 Notifications and system permissions; make sure "Do not disturb" isn't on.

**Buzz asks for FFmpeg.** That's for converting attached audio to \`.m4a\`. Install it, or don't use audio until you have it.

**It asks for keychain permission (macOS).** That's normal: keys and credentials live in the keychain. Accept Buzz's access.

**I want to restart Buzz without cutting off agents.** \u2318R reloads Buzz and leaves the agents running; there's a separate command, **Reload Buzz and restart agents**.

**A huddle has no sound.** Check the microphone in system settings and in the huddle; look for several audio outputs and see which one is active.

## About plugins

**I install a plugin and it doesn't show up.** Reload Buzz (\u2318R). With an installed plugin, try **Restart agents** or restart the app. And check that it is **active** in **Manage plugins**.

**Plugins are dangerous.** They run without a sandbox: they can do whatever the app can. Only install from sources you know (the community's official repository or this fork) and review the code if something feels off.

**I updated and the plugin has two versions for a while.** That's normal during an update: the old revision finishes its work (up to an hour) and the new one handles new work.

**I want to turn off link previews.** **Settings \u2192 Manage plugins \u2192 Link previews**, or write the link between \`<\u2026>\`.

**I want to go back to the plugin defaults.** **Reset** button in the plugin preferences.

## About Tickets

**I paste \`https://\u2026/open/message?\u2026\` into a description and it doesn't convert.** Paste it on its own, in the Description field (not in the middle of a chunk of pasted text), and check in **Preview**. The conversion happens when you paste the link.

**I type \`buzz://<relay>/open/\u2026\` and it errors.** It isn't valid. Use \`buzz://message?channel=\u2026&id=\u2026&thread=\u2026\`; if you have the \`https://\u2026\` link, paste it and the plugin does the conversion.

**A \`buzz://\` shows as a link but doesn't navigate.** That's the version without the \`session\` fix: update to \`nonopp/main\` and reload Buzz.

**"No channel." when saving.** Pick a channel or open the board from the channel's menu.

**I can't add more than 4 assignees.** That's the plugin's current limit.

**I want to order the cards by hand.** You can, in the \`nonopp/main\` version: drag a card onto the upper or lower half of another (or use **\u2191 Up / \u2193 Down** in the \`\u2026\` menu). In the official plugin it is requested in issue #1.
`;var Be=`# 12. Glosario

| T\xE9rmino | Qu\xE9 significa |
|---|---|
| **Nostr** | Protocolo de mensajer\xEDa abierta basado en eventos firmados y relays. Buzz lo usa como base |
| **Buzz ID / \`npub\`** | Tu identidad p\xFAblica en Buzz (formato Nostr). Se puede compartir |
| **Relay / comunidad** | Servidor que guarda y reparte los mensajes de una comunidad. En Buzz, \xABcomunidad\xBB |
| **NIP** | *Nostr Implementation Possibilities*: especificaciones de la comunidad Nostr (p. ej. NIP-52, calendarios) |
| **NIP-AR** | Especificaci\xF3n de **artefactos de canal** (kind \`45010\`) usada por los plugins de \`buzz-artefakte\` |
| **Artefacto** | Objeto compartido que vive en un canal (tablero, hoja, pizarra, presentaci\xF3n, calendario) |
| **Canal** | Espacio de conversaci\xF3n de una comunidad, abierto o privado, con permisos y roles |
| **DM** | Mensaje directo: 1:1 o grupo de hasta 9 personas (m\xE1s agentes) |
| **Workspace** | Carpeta de tu barra lateral que agrupa canales, chats y DMs |
| **Hilo** | Conversaci\xF3n de detalle colgada de un mensaje |
| **Huddle** | Llamada de voz de un canal o una DM |
| **Canvas** | Nota Markdown compartida y versionada de un canal |
| **Pin** | Mensaje fijado en un canal o DM (hasta 250) |
| **Composer / redactor** | Caja donde escribes el mensaje, con Markdown, adjuntos y menciones |
| **Menci\xF3n \`@\`** | Aviso a una persona, agente o equipo; \`@.nombre\` nombra sin notificar |
| **Agente** | Identidad no humana: harness + modelo, con instrucciones, memoria y atenci\xF3n |
| **Harness** | Programa que ejecuta a un agente (Claude Code, Codex, Goose, Pi, Builderlab) |
| **Memoria** | Notas propias del agente; editable en agentes locales, de solo lectura en remotos |
| **Attention** | Sistema de intereses, watchers y timers de un agente |
| **Timer** | Aviso programado de un agente; puede quedar *Delivery uncertain* tras un reinicio |
| **Workflow** | Automatizaci\xF3n de canal disparada por mensaje, reacci\xF3n, horario o webhook |
| **Webhook** | Disparador de workflow por URL con secreto en \`X-Webhook-Secret\` |
| **Plugin** | Extensi\xF3n de Buzz: p\xE1ginas, ajustes, tarjetas, herramientas de agente |
| **Plugin incluido (bundled)** | Viene dentro de Buzz; solo tiene on/off y se gestiona en Manage plugins |
| **Plugin instalado** | A\xF1adido por ti (Add from Git, Marketplace o carpeta local) |
| **Cordis** | Librer\xEDa sobre la que corren los plugins (\`@deepseek-ai/cordis\`) |
| **Manifiesto** | \`manifest.json\` del plugin: nombre, versi\xF3n, versi\xF3n m\xEDnima de Buzz, ajustes |
| **\`minBuzzVersion\`** | Versi\xF3n m\xEDnima de Buzz que el plugin exige |
| **Plugin trust** | Pol\xEDtica por la que una comunidad limita qu\xE9 plugins externos se instalan |
| **\`dist/plugin.js\`** | Fichero compilado que Buzz carga del plugin |
| **\`buzz://\`** | Esquema propio de Buzz: \`buzz://message?channel=\u2026&id=\u2026&thread=\u2026\` y \`buzz://channel/<id>\` |
| **\`/open/\u2026\`** | Ruta web de Buzz para enlaces a canales/mensajes/hilos; el plugin de Tickets la convierte al pegarla |
| **Fork** | Copia de un repositorio bajo tu cuenta para hacer tus cambios (aqu\xED, \`nonopp/buzz-artefakte\`) |
| **Upstream** | El repositorio original (\`UDS-Potsdam-Innovation-Lab/buzz-artefakte\`) |
| **ID corto** | Referencia de 6 caracteres de un ticket (\`#a1b2c3\`) |

---

Volver al [\xEDndice](Home).
`;var xe=`# 12. Glossary

*Language: [Espa\xF1ol](12-Glosario) \xB7 English*

| Term | What it means |
|---|---|
| **Nostr** | Open messaging protocol based on signed events and relays. Buzz uses it as its base |
| **Buzz ID / \`npub\`** | Your public identity in Buzz (Nostr format). It can be shared |
| **Relay / community** | Server that stores and distributes a community's messages. In Buzz, "community" |
| **NIP** | *Nostr Implementation Possibilities*: the Nostr community's specifications (e.g. NIP-52, calendars) |
| **NIP-AR** | Specification for **channel artifacts** (kind \`45010\`) used by the \`buzz-artefakte\` plugins |
| **Artifact** | Shared object that lives in a channel (board, sheet, whiteboard, presentation, calendar) |
| **Channel** | Conversation space in a community, open or private, with permissions and roles |
| **DM** | Direct message: 1:1 or a group of up to 9 people (plus agents) |
| **Workspace** | Folder in your sidebar that groups channels, chats and DMs |
| **Thread** | Detail conversation hanging off a message |
| **Huddle** | Voice call in a channel or a DM |
| **Canvas** | Shared, versioned Markdown note in a channel |
| **Pin** | Message pinned in a channel or DM (up to 250) |
| **Composer** | Box where you write the message, with Markdown, attachments and mentions |
| **\`@\` mention** | Alert to a person, agent or team; \`@.name\` names someone without notifying |
| **Agent** | Non-human identity: harness + model, with instructions, memory and attention |
| **Harness** | Program that runs an agent (Claude Code, Codex, Goose, Pi, Builderlab) |
| **Memory** | The agent's own notes; editable on local agents, read-only on remote ones |
| **Attention** | An agent's system of interests, watchers and timers |
| **Timer** | Scheduled alert from an agent; it may stay *Delivery uncertain* after a restart |
| **Workflow** | Channel automation triggered by a message, reaction, schedule or webhook |
| **Webhook** | Workflow trigger by URL with a secret in \`X-Webhook-Secret\` |
| **Plugin** | Buzz extension: pages, settings, cards, agent tools |
| **Bundled plugin** | Ships inside Buzz; it only has on/off and is managed in Manage plugins |
| **Installed plugin** | Added by you (Add from Git, Marketplace or a local folder) |
| **Cordis** | Library the plugins run on (\`@deepseek-ai/cordis\`) |
| **Manifest** | The plugin's \`manifest.json\`: name, version, minimum Buzz version, settings |
| **\`minBuzzVersion\`** | Minimum Buzz version the plugin requires |
| **Plugin trust** | Policy by which a community limits which external plugins get installed |
| **\`dist/plugin.js\`** | Compiled file that Buzz loads for the plugin |
| **\`buzz://\`** | Buzz's own scheme: \`buzz://message?channel=\u2026&id=\u2026&thread=\u2026\` and \`buzz://channel/<id>\` |
| **\`/open/\u2026\`** | Buzz's web path for links to channels/messages/threads; the Tickets plugin converts it when you paste it |
| **Fork** | Copy of a repository under your account so you can make your changes (here, \`nonopp/buzz-artefakte\`) |
| **Upstream** | The original repository (\`UDS-Potsdam-Innovation-Lab/buzz-artefakte\`) |
| **Short ID** | 6-character reference for a ticket (\`#a1b2c3\`) |

---

Back to the [index](EN-Home).
`;var K=[{key:"Home",slugs:{es:"Home",en:"EN-Home"},md:{es:se,en:oe}},{key:"01",slugs:{es:"01-Que-es-Buzz",en:"EN-01-What-is-Buzz"},md:{es:ie,en:re}},{key:"02",slugs:{es:"02-Identidad-y-comunidades",en:"EN-02-Identity-and-communities"},md:{es:le,en:de}},{key:"03",slugs:{es:"03-Usuarios-agentes-y-equipos",en:"EN-03-Users-agents-and-teams"},md:{es:ce,en:ue}},{key:"04",slugs:{es:"04-Canales-chats-y-DMs",en:"EN-04-Channels-chats-and-DMs"},md:{es:pe,en:he}},{key:"05",slugs:{es:"05-Mensajes-hilos-y-enlaces",en:"EN-05-Messages-threads-and-links"},md:{es:me,en:ge}},{key:"06",slugs:{es:"06-Huddles-workflows-y-mas",en:"EN-06-Huddles-workflows-and-more"},md:{es:ye,en:be}},{key:"07",slugs:{es:"07-Que-es-un-plugin",en:"EN-07-What-is-a-plugin"},md:{es:fe,en:ve}},{key:"08",slugs:{es:"08-Plugins-oficiales",en:"EN-08-Official-plugins"},md:{es:ze,en:we}},{key:"09",slugs:{es:"09-Plugins-de-la-comunidad",en:"EN-09-Community-plugins"},md:{es:ke,en:Ie}},{key:"10",slugs:{es:"10-Plugin-Tickets",en:"EN-10-The-Tickets-plugin"},md:{es:Ce,en:Ae}},{key:"11",slugs:{es:"11-FAQ-y-problemas",en:"EN-11-FAQ-and-troubleshooting"},md:{es:Se,en:Me}},{key:"12",slugs:{es:"12-Glosario",en:"EN-12-Glossary"},md:{es:Be,en:xe}}];var bn=["react","pages","relay","conversation"],_="https://github.com/nonopp/buzz-artefakte/wiki/",je="uds.course.lang",da='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>',ca="data:image/svg+xml,"+encodeURIComponent(da),Ee={es:{title:"Curso de Buzz",home:"Inicio",back:"Volver al \xEDndice",lang:"Idioma",prev:"Anterior",next:"Siguiente",index:"Cap\xEDtulos",source:"Ver en la wiki",missing:"Esta p\xE1gina todav\xEDa no est\xE1 traducida."},en:{title:"Buzz Course",home:"Start",back:"Back to the index",lang:"Language",prev:"Previous",next:"Next",index:"Chapters",source:"View on the wiki",missing:"This page has not been translated yet."}},ua=`
.uds-cr-chapters{display:grid;gap:var(--space-2);list-style:none;margin:0;padding:0}
.uds-cr-chapter{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:2px;width:100%;padding:var(--space-3) var(--space-4);border:1px solid var(--border-standard,rgba(127,127,127,.3));border-radius:var(--radius-card,10px);color:inherit;text-align:start}
.uds-cr-chapter:hover,.uds-cr-chapter:focus-visible{background:var(--affordance-subtle-hover)}
.uds-cr-chapter:focus-visible{outline:2px solid var(--text-standard);outline-offset:2px}
.uds-cr-doc{font-size:var(--text-body);line-height:1.6}
.uds-cr-doc h1{font-size:1.6em;margin:.2em 0 .4em}
.uds-cr-doc h2{font-size:1.25em;margin:1.2em 0 .4em}
.uds-cr-doc h3{font-size:1.05em;margin:1em 0 .3em}
.uds-cr-doc table{border-collapse:collapse;width:100%;display:block;overflow-x:auto}
.uds-cr-doc td,.uds-cr-doc th{border:1px solid var(--border-standard,rgba(127,127,127,.3));padding:4px 8px;vertical-align:top}
.uds-cr-doc code{font-family:var(--font-mono,monospace);font-size:.92em}
.uds-cr-doc blockquote{margin:.8em 0;padding-inline-start:.8em;border-inline-start:2px solid var(--border-prominent,rgba(127,127,127,.5));color:var(--text-metadata)}
.uds-cr-doc pre{overflow-x:auto;padding:var(--space-3);border-radius:var(--radius-card,10px);background:var(--affordance-subtle)}
.uds-cr-nav{display:flex;justify-content:space-between;gap:var(--space-2);padding-block:var(--space-2)}
`,pa=()=>{try{return localStorage.getItem(je)==="en"?"en":"es"}catch{return"es"}},qe=g=>(g.match(/^#\s+(.+)$/m)?.[1]??"").trim(),$=new Map;for(let g of K)for(let[r,e]of Object.entries(g.slugs))$.set(e,g.key);var ha=g=>g.replace(/\]\(([^)\s]+)\)/g,(r,e)=>{let i=e.split("#")[0];return $.has(i)?`](${_}${e})`:r});function fn(g){let r=g.react,e=te(g),{h:i,Btn:B,muted:H}=e,W=g.conversation?.ui?.Markdown;Y("uds-course-css",ua);function F(){let[S,G]=r.useState(pa),[M,T]=r.useState(null),I=Ee[S]??Ee.es,L=y=>{G(y);try{localStorage.setItem(je,y)}catch{}},x=K.filter(y=>y.md[S]),C=M?x.find(y=>y.key===M):null,N=C?x.indexOf(C):-1,J=y=>{if(typeof y=="string"&&y.startsWith(_)){let A=decodeURIComponent(y.slice(_.length)).split("#")[0].replace(/\/+$/,""),E=$.get(A);if(E&&K.some(O=>O.key===E&&O.md[S]))return T(E),!0}return!1},Q=i("select",{value:S,onChange:y=>L(y.target.value),"aria-label":I.lang,title:I.lang,style:{font:"inherit",fontSize:"var(--text-caption, 12px)",color:"inherit",padding:"4px 6px",background:"var(--surface-input, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-control, 8px)"}},i("option",{value:"es"},"Espa\xF1ol"),i("option",{value:"en"},"English")),j=i(e.Header,{title:C?qe(C.md[S]):I.title,onBack:C?()=>T(null):void 0,backLabel:I.back,actions:Q});if(!C){let y=x.map(A=>{let E=qe(A.md[S]);return i("li",{key:A.key},i("button",{type:"button",className:"uds-cr-chapter",onClick:()=>T(A.key)},i("span",{className:"text-card-title"},E||A.key),A.key==="Home"?null:i("span",{className:"text-caption text-subtle"},I.source)))});return i(r.Fragment,null,i(e.Panel,{label:I.title},j,i(e.Body,null,i("p",{className:"text-body-sm",style:H},I.index),i("ul",{className:"uds-cr-chapters"},...y))))}let R=g.relay?.snapshot?.()?.session,D=i("div",{className:"uds-cr-doc"},W?i(W,{content:ha(C.md[S]),scale:"document",session:R,openLink:J}):i("pre",{style:{whiteSpace:"pre-wrap"}},C.md[S])),U=y=>{let A=x[N+y];A&&(T(A.key),document.querySelector(".uds-body")?.scrollTo?.(0,0))};return i(e.Panel,{label:I.title},j,i(e.Body,null,D,i("div",{className:"uds-cr-nav"},N>0?i(B,{variant:"subtle",size:"sm",onClick:()=>U(-1)},"\u2190 "+I.prev):i("span"),N>=0&&N<x.length-1?i(B,{variant:"subtle",size:"sm",onClick:()=>U(1)},I.next+" \u2192"):i("span"))))}g.pages.register({id:"main",title:"Curso de Buzz",primary:!0,layout:"workspace",placement:"dock",icon:ca,component:F})}export{fn as apply,bn as inject};
