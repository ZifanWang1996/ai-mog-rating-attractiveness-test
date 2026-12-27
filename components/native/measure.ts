import type {FaceLandmarker} from '@mediapipe/tasks-vision';
let detector:FaceLandmarker|undefined;
export async function geometry(canvas:HTMLCanvasElement){
 try {
 if(!detector){const {FaceLandmarker,FilesetResolver}=await import('@mediapipe/tasks-vision');detector=await FaceLandmarker.createFromOptions(await FilesetResolver.forVisionTasks('/vision'),{baseOptions:{modelAssetPath:'/vision/face.task',delegate:'CPU'},runningMode:'IMAGE',numFaces:2})}
 } catch{return 'load' as const}
 try{
 const faces=detector.detect(canvas).faceLandmarks;
 if(!faces.length)return 'none' as const;
 if(faces.length>1)return 'many' as const;
 const center=(a:number,b:number)=>[(faces[0][a].x+faces[0][b].x)*canvas.width/2,(faces[0][a].y+faces[0][b].y)*canvas.height/2];
 const [x,y]=center(33,133),[u,v]=center(263,362);
 if(u-x<12||x<0||u>canvas.width||Math.min(y,v)<0||Math.max(y,v)>canvas.height)return 'uncertain' as const;
 return Math.atan2(v-y,u-x)*180/Math.PI;
 }catch{detector.close();detector=undefined;return 'failed' as const}
}
export async function pixels(file:File){
 const img=new Image(), url=URL.createObjectURL(file);img.src=url;
 try{await img.decode()}finally{URL.revokeObjectURL(url)}
 const c=document.createElement('canvas'),k=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));
 c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));
 const ctx=c.getContext('2d')!;ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
 const data=ctx.getImageData(0,0,c.width,c.height).data,n=data.length/4;let sum=0,hi=0,lo=0;
 for(let i=0;i<data.length;i+=4){const g=Math.round(.299*data[i]+.587*data[i+1]+.114*data[i+2]);sum+=g;if(g>=250)hi++;if(g<=5)lo++}
 return {canvas:c,values:[sum/n,hi*100/n,lo*100/n]};
}
