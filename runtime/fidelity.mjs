/** Measured pixel drift and explicitly specified local SSIM, not aesthetic certification. */
import fs from 'node:fs';
import {PNG} from 'pngjs';
import {hash} from './paths.mjs';
export function measureFidelity({reference,render,regions=[]}){
 const boundedRead=p=>{if(fs.statSync(p).size>64000000)throw Error('PNG exceeds bounded file size');const bytes=fs.readFileSync(p);if(bytes.length<24||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('PNG input required');const w=bytes.readUInt32BE(16),h=bytes.readUInt32BE(20);if(!w||!h||w*h>16000000)throw Error('Image exceeds bounded metric size');return bytes;};
 const aBytes=boundedRead(reference),bBytes=boundedRead(render),a=PNG.sync.read(aBytes),b=PNG.sync.read(bBytes);
 if(a.width!==b.width||a.height!==b.height)throw Error('Equal pixel dimensions required; do not silently stretch a different viewport');
 if(a.width*a.height>16000000)throw Error('Image exceeds bounded metric size');
 if(!regions.length)regions=[{id:'viewport',x:0,y:0,width:a.width,height:a.height}];
 if(!Array.isArray(regions)||regions.length>64||new Set(regions.map(r=>r.id)).size!==regions.length||regions.reduce((n,r)=>n+r.width*r.height,0)>64000000)throw Error('Bounded unique measured regions required');
 const scores=regions.map(r=>{if(!r.id||![r.x,r.y,r.width,r.height].every(Number.isInteger)||r.x<0||r.y<0||r.width<1||r.height<1||r.x+r.width>a.width||r.y+r.height>a.height)throw Error('Invalid measured region');let delta=0,changed=0;for(let y=r.y;y<r.y+r.height;y++)for(let x=r.x;x<r.x+r.width;x++){let d=0;for(let c=0;c<4;c++)d+=Math.abs(a.data[(y*a.width+x)*4+c]-b.data[(y*b.width+x)*4+c]);delta+=d;if(d>32)changed++;}const pixels=r.width*r.height;return {...r,ssim_luma_8x8:ssim(a,b,r),mean_absolute_channel_error:delta/(pixels*4),changed_pixel_fraction:changed/pixels};});
 return {schema_version:3,kind:'pixel-fidelity',reference_sha256:hash(aBytes),render_sha256:hash(bBytes),dimensions:{width:a.width,height:a.height},regions:scores,limitations:['Pixel correspondence only; not a quality score, accessibility or functional proof.','Font antialiasing, time, content and OS must be controlled. SSIM uses nonoverlapping 8x8 luminance windows with population variance, white alpha compositing and pixel-weighted mean; not upstream metric parity. No alignment or font matching.']};
}

function ssim(a,b,r){let weighted=0,total=0;const lum=(im,x,y)=>{const i=(y*im.width+x)*4,alpha=im.data[i+3]/255;return (.2126*im.data[i]+.7152*im.data[i+1]+.0722*im.data[i+2])*alpha+255*(1-alpha);};for(let yy=r.y;yy<r.y+r.height;yy+=8)for(let xx=r.x;xx<r.x+r.width;xx+=8){const av=[],bv=[];for(let y=yy;y<Math.min(yy+8,r.y+r.height);y++)for(let x=xx;x<Math.min(xx+8,r.x+r.width);x++){av.push(lum(a,x,y));bv.push(lum(b,x,y));}const n=av.length,ma=av.reduce((a,v)=>a+v,0)/n,mb=bv.reduce((a,v)=>a+v,0)/n;let va=0,vb=0,cov=0;for(let i=0;i<n;i++){va+=(av[i]-ma)**2;vb+=(bv[i]-mb)**2;cov+=(av[i]-ma)*(bv[i]-mb);}va/=n;vb/=n;cov/=n;const c1=(.01*255)**2,c2=(.03*255)**2;weighted+=n*((2*ma*mb+c1)*(2*cov+c2)/((ma*ma+mb*mb+c1)*(va+vb+c2)));total+=n;}return weighted/total;}
