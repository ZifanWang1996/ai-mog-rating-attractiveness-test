'use client'
import {useEffect,useState} from 'react'
import {geometry,pixels} from './measure'
import type {photoUI} from '@/lib/ui-strings'
import {ToolFrame,PrimaryAction} from '@/components/Layout'
type Reading={values:number[],angle:Awaited<ReturnType<typeof geometry>>}
function Preview({file}:{file:File}){
 const [src,set]=useState('');useEffect(()=>{const url=URL.createObjectURL(file);set(url);return ()=>URL.revokeObjectURL(url)},[file]);return src?<img src={src} alt=""/>:null
}
export default function Photo({u}:{u:typeof photoUI}){
 const [files,set]=useState<File[]>([]),[results,save]=useState<Reading[]>([]),[error,fail]=useState(''),[stage,step]=useState(0),[drag,over]=useState(''),[demo,sample]=useState(false)
 const busy=stage>0
 function reset(){set([]);save([]);fail('');sample(false)}
 function choose(f:File|undefined,i:number){if(!f||busy)return;if(!/^image\/(jpeg|webp|png)$/.test(f.type)){fail(u.bad);return}fail('');set([...files.slice(0,i),f]);save(results.slice(0,i));if(!i)sample(false)}
 async function run(input=files){if(busy)return;if(!input.length){fail(u.choose);document.getElementById('baseline')?.focus();return}
 fail('');step(1);try{const out:Reading[]=[];for(const file of input){const {canvas,values}=await pixels(file);step(2+out.length);await new Promise(r=>setTimeout(r,50));out.push({values,angle:await geometry(canvas)})}save(out)}catch{fail(u.bad)}finally{step(0)}}
 function picker(i:number){const id=i?'retake':'baseline',label=i?u.next:u.base;return <label className={'pick '+(drag===id?'drag':'')+(files[i]?' loaded':'')} onDragOver={e=>{e.preventDefault();over(id)}} onDragLeave={()=>over('')} onDrop={e=>{e.preventDefault();over('');choose(e.dataTransfer.files[0],i)}}>
 <input type="file" id={id} name={id} data-input={id} data-tool-input={id} accept="image/jpeg,image/png,image/webp" disabled={busy} aria-label={label} onChange={e=>{choose(e.target.files?.[0],i);e.target.value=''}}/>
 {files[i]?<Preview file={files[i]}/>:<svg width="62" height="62" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 23V7h16M43 7h16v16M5 41v16h16M59 41v16H43M32 45V18M20 30l12-12 12 12"/></svg>}<span>{label}</span></label>}
 const last=results.at(-1),two=results.length===2
 const advice=last&&(typeof last.angle!=='number'?u.face:last.values[1]>5||last.values[0]>185?u.bright:last.values[2]>5||last.values[0]<85?u.dark:Math.abs(last.angle)>5?u.tilt:u.even)
 return <div id="tool" data-capability="selfie-check" data-operation="selfie-check" data-state={busy?'working':error?'error':last?'success':'idle'} data-error={error?'invalid_photo':undefined} data-shipsite-sample={demo?"":undefined}><ToolFrame id="photo-frame" label={u.start}>
 <div className={'picks '+(last?'short':'')}>{picker(0)}{last&&picker(1)}</div>
 {(files.length>results.length||busy)&&<PrimaryAction data-tool-run="" aria-disabled={busy} disabled={busy} onClick={()=>run()}>{busy?stage===1?u.wait:u.model:files.length===2?u.compare:u.start}</PrimaryAction>}
 {busy&&<progress aria-label={u.model} value={stage} max={files.length+2}/>}{error&&<p role="alert">{error}</p>}
 {!files.length&&<small>{u.hint}</small>}
 {last&&<div data-tool-output="" className="reading" aria-live="polite"><div className="result-scroll ss-scroll"><table><thead><tr><th/><th>{u.first}</th>{two&&<><th>{u.second}</th><th>{u.diff}</th></>}</tr></thead><tbody>{u.labels.map((label,i)=>{const vals=results.map(r=>i===3?r.angle:r.values[i]),diff=Number(vals[1])-Number(vals[0]),unit=i===0?'':i===3?'°':'%';return <tr key={label}><th scope="row">{label}</th>{vals.map((v,j)=><td key={j}>{typeof v==='number'?v.toFixed(1)+unit:u[v]}</td>)}{two&&<td>{Number.isFinite(diff)?(diff>=.05?'+':'')+(Math.abs(diff)<.05?0:diff).toFixed(1)+(unit==='%'?u.unit:unit):u.na}</td>}</tr>})}</tbody></table></div><p><b>{u.advice}</b>{advice}</p></div>}
 {!!files.length&&<button className="quiet" disabled={busy} onClick={reset}>{demo?u.undo:u.clear}</button>}
 </ToolFrame>{!files.length&&<div data-shipsite-sample="" className="example"><img src="/sample.jpg" alt="" width="84"/><button className="quiet" disabled={busy} onClick={async()=>{sample(true);step(1);try{const response=await fetch('/sample.jpg');if(!response.ok)throw Error();const f=new File([await response.blob()],'sample.jpg',{type:'image/jpeg'});sample(true);set([f]);await run([f])}catch{sample(false);fail(u.bad);step(0)}}}>{u.sample}</button></div>}</div>
}
