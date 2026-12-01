
export function fitHeadline(ctx,text,box,baseSize,minSize=24,fontFamily="'Hind Siliguri', sans-serif",lineHeight=1.18){
 const content=(text||'').trim();if(!content)return {size:baseSize,lines:[],fits:true,adjusted:false};
 const manual=content.split('\n');const wrap=(size)=>{ctx.font=`700 ${size}px ${fontFamily}`;let lines=[];for(const para of manual){if(!para){lines.push('');continue}let line='';for(const word of para.split(/\s+/)){const test=line?line+' '+word:word;if(ctx.measureText(test).width>box.w&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line)}return lines};
 let size=baseSize,lines=wrap(size);while(size>minSize&&(lines.length*size*lineHeight)>box.h){size-=1;lines=wrap(size)}
 return {size,lines,fits:(lines.length*size*lineHeight)<=box.h,adjusted:size!==baseSize};
}
