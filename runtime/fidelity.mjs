/** Simple measured fidelity, not aesthetic certification or upstream SSIM parity. */
import fs from 'node:fs';
import {PNG} from 'pngjs';
import {hash} from './paths.mjs';
export function measureFidelity({reference,render,regions=[]}){
 const boundedRead=p=>{if(fs.statSync(p).size>64000000)throw Error('PNG exceeds bounded file size');const bytes=fs.readFileSync(p);if(bytes.length<24||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('PNG input required');const w=bytes.readUInt32BE(16),h=bytes.readUInt32BE(20);if(!w||!h||w*h>16000000)throw Error('Image exceeds bounded metric size');return bytes;};
 const aBytes=boundedRead(reference),bBytes=boundedRead(render),a=PNG.sync.read(aBytes),b=PNG.sync.read(bBytes);
 if(a.width!==b.width||a.height!==b.height)throw Error('Equal pixel dimensions required; do not silently stretch a different viewport');
 if(a.width*a.height>16000000)throw Error('Image exceeds bounded metric size');
 if(!regions.length)regions=[{id:'viewport',x:0,y:0,width:a.width,height:a.height}];
 const scores=regions.map(r=>{if(!r.id||![r.x,r.y,r.width,r.height].every(Number.isInteger)||r.x<0||r.y<0||r.width<1||r.height<1||r.x+r.width>a.width||r.y+r.height>a.height)throw Error('Invalid measured region');let delta=0,changed=0;for(let y=r.y;y<r.y+r.height;y++)for(let x=r.x;x<r.x+r.width;x++){let d=0;for(let c=0;c<4;c++)d+=Math.abs(a.data[(y*a.width+x)*4+c]-b.data[(y*b.width+x)*4+c]);delta+=d;if(d>32)changed++;}const pixels=r.width*r.height;return {...r,mean_absolute_channel_error:delta/(pixels*4),changed_pixel_fraction:changed/pixels};});
 return {schema_version:3,kind:'pixel-fidelity',reference_sha256:hash(aBytes),render_sha256:hash(bBytes),dimensions:{width:a.width,height:a.height},regions:scores,limitations:['Pixel correspondence only; not a quality score, accessibility or functional proof.','Font antialiasing, time, content and OS must be controlled. No alignment, SSIM, plate pipeline or font matching implemented.']};
}
