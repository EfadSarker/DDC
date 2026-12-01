
import {fitHeadline} from './headline-autofit.js';
const styles={
breaking:{bg:'#b80c10',photo:[.06,.10,.88,.54],panel:'#a9070b',text:'#fff',top:'BREAKING NEWS',layout:'bottom'},
classic:{bg:'#f5f0e6',photo:[.07,.22,.86,.48],panel:'#f5f0e6',text:'#171717',top:'THE DAILY REPORT',layout:'classic'},
modern:{bg:'#fff',photo:[0,0,1,.68],panel:'#fff',text:'#171717',top:'',layout:'bottom'},
broadcast:{bg:'#111',photo:[.04,.12,.92,.56],panel:'#111',text:'#fff',top:'LIVE NEWS',layout:'broadcast'},
green:{bg:'#f4f8f2',photo:[.06,.12,.88,.56],panel:'#f4f8f2',text:'#163d2a',top:'NEWS UPDATE',layout:'bottom'},
minimal:{bg:'#fff',photo:[.07,.16,.86,.52],panel:'#fff',text:'#171717',top:'',layout:'minimal'},
dark:{bg:'#35080e',photo:[.06,.15,.88,.52],panel:'#35080e',text:'#fff',top:'SPECIAL REPORT',layout:'bottom'},
image:{bg:'#171717',photo:[0,0,1,.79],panel:'#171717',text:'#fff',top:'',layout:'bottom'},
top:{bg:'#fff',photo:[.05,.25,.90,.66],panel:'#fff',text:'#171717',top:'NEWS FLASH',layout:'top'},
split:{bg:'#171717',photo:[0,0,.55,1],panel:'#171717',text:'#fff',top:'',layout:'split'},
alert:{bg:'#fff',photo:[.05,.22,.90,.48],panel:'#171717',text:'#fff',top:'BREAKING ALERT',layout:'alert'},
magazine:{bg:'#eee8dc',photo:[.06,.19,.88,.58],panel:'#eee8dc',text:'#171717',top:'THE EDITION',layout:'magazine'},
bd:{bg:'#006a4e',photo:[.06,.12,.88,.55],panel:'#006a4e',text:'#fff',top:'বাংলাদেশ সংবাদ',layout:'bottom'},
digital:{bg:'#f4f4f4',photo:[.07,.22,.86,.50],panel:'#f4f4f4',text:'#171717',top:'DIGITAL DAILY',layout:'classic'},
premium:{bg:'#090909',photo:[.04,.15,.92,.55],panel:'#090909',text:'#fff',top:'DD NEWS • LIVE',layout:'broadcast'},
sports:{bg:'#101b2b',photo:[0,.08,1,.62],panel:'#101b2b',text:'#fff',top:'SPORTS ARENA',layout:'sports'},
business:{bg:'#e9edf1',photo:[.08,.18,.84,.50],panel:'#e9edf1',text:'#13283d',top:'MARKET & BUSINESS',layout:'business'},
world:{bg:'#16283c',photo:[.06,.16,.88,.52],panel:'#16283c',text:'#fff',top:'WORLD REPORT',layout:'bottom'},
editorial:{bg:'#fff',photo:[.10,.22,.80,.46],panel:'#fff',text:'#222',top:'',layout:'editorial'},
special:{bg:'#f8f0e5',photo:[.08,.22,.84,.48],panel:'#f8f0e5',text:'#412a20',top:'বিশেষ ঘোষণা',layout:'special'}
};
function roundedRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):(ctx.rect(x,y,w,h));}
function cover(ctx,img,x,y,w,h,zoom=1,brightness=100,contrast=100,saturation=100){if(!img)return;const scale=Math.max(w/img.width,h/img.height)*zoom,iw=img.width*scale,ih=img.height*scale;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.filter=`brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);ctx.filter='none';ctx.restore();}
export function renderCard(canvas,state){
 const ctx=canvas.getContext('2d');const W=canvas.width,H=canvas.height,t=styles[state.template]||styles.breaking;const scale=W/1080;
 ctx.save();ctx.scale(scale,scale);ctx.fillStyle=state.brandColor||t.bg;ctx.fillRect(0,0,1080,1080);
 const style=t.layout;let [px,py,pw,ph]=t.photo;let photo={x:px*1080,y:py*1080,w:pw*1080,h:ph*1080};
 if(style==='top'){ctx.fillStyle=t.bg;ctx.fillRect(0,0,1080,1080);photo={x:54,y:270,w:972,h:710};}
 if(style==='split'){photo={x:0,y:0,w:590,h:1080};}
 if(style==='sports'){photo={x:0,y:95,w:1080,h:670};}
 cover(ctx,state.photo,photo.x,photo.y,photo.w,photo.h,(state.zoom||100)/100,state.brightness||100,state.contrast||100,state.saturation||100);
 if(!state.photo){ctx.fillStyle='#d8d8d8';ctx.fillRect(photo.x,photo.y,photo.w,photo.h);ctx.fillStyle='#aaa';ctx.font='bold 30px Arial';ctx.textAlign='center';ctx.fillText('UPLOAD YOUR NEWS PHOTO',photo.x+photo.w/2,photo.y+photo.h/2);}
 if(style==='breaking'||style==='broadcast'||style==='premium'||style==='alert'){ctx.fillStyle=state.brandColor||t.bg;ctx.fillRect(0,0,1080,88);ctx.fillStyle='#fff';ctx.font='bold 30px Arial';ctx.textAlign='left';ctx.fillText(t.top,48,57);ctx.fillRect(0,0,14,1080);}
 else if(style==='top'||style==='classic'||style==='business'||style==='magazine'||style==='special'){ctx.fillStyle=t.text;ctx.font=`bold ${style==='magazine'?36:30}px 'Hind Siliguri', sans-serif`;ctx.textAlign='center';ctx.fillText(t.top,540,style==='top'?90:style==='classic'?125:130);ctx.fillStyle=state.brandColor||'#b80c10';ctx.fillRect(70,style==='top'?118:150,940,5);}
 else if(t.top){ctx.fillStyle=style==='bd'?'#f42a41':(state.brandColor||'#b80c10');ctx.fillRect(0,0,1080,78);ctx.fillStyle='#fff';ctx.font='bold 27px Arial';ctx.textAlign='left';ctx.fillText(t.top,45,51);}
 let panelY=photo.y+photo.h;
 if(style==='split'){panelY=0;ctx.fillStyle=t.bg;ctx.fillRect(590,0,490,1080);}
 else if(style==='sports'){panelY=765;ctx.fillStyle=t.bg;ctx.beginPath();ctx.moveTo(0,765);ctx.lineTo(1080,700);ctx.lineTo(1080,1080);ctx.lineTo(0,1080);ctx.closePath();ctx.fill();}
 else if(style==='alert'){panelY=photo.y+photo.h;ctx.fillStyle='#171717';ctx.fillRect(0,panelY,1080,1080-panelY);}
 else {ctx.fillStyle=t.panel;ctx.fillRect(0,panelY,1080,1080-panelY);}
 // Style-specific accents
 if(style==='breaking'||style==='alert'){ctx.fillStyle='#ffd33d';ctx.fillRect(42,panelY+24,185,8)}
 if(style==='green'){ctx.fillStyle='#006a4e';ctx.fillRect(0,panelY,18,1080-panelY)}
 if(style==='bd'){ctx.fillStyle='#f42a41';ctx.fillRect(0,1030,1080,50)}
 if(style==='minimal'||style==='editorial'){ctx.fillStyle=state.brandColor||'#b80c10';ctx.fillRect(70,panelY+20,90,6)}
 if(style==='magazine'){ctx.strokeStyle='#171717';ctx.lineWidth=3;ctx.strokeRect(28,28,1024,1024)}
 if(style==='classic'||style==='digital'){ctx.strokeStyle='#333';ctx.lineWidth=2;ctx.strokeRect(32,32,1016,1016);ctx.fillStyle='#222';ctx.fillRect(70,190,940,2)}
 const headline=state.headline||'আপনার নিউজের শিরোনাম এখানে লিখুন';let box;
 if(style==='split')box={x:640,y:160,w:380,h:700};
 else if(style==='sports')box={x:65,y:805,w:950,h:185};
 else if(style==='top')box={x:70,y:140,w:940,h:110};
 else box={x:65,y:panelY+45,w:950,h:Math.max(120,1080-panelY-175)};
 if(style==='classic'||style==='digital'){box={x:85,y:panelY+40,w:910,h:Math.max(110,1080-panelY-175)}}
 if(style==='editorial'){box={x:100,y:panelY+45,w:880,h:Math.max(110,1080-panelY-170)}}
 if(style==='magazine'){box={x:85,y:panelY+60,w:910,h:Math.max(100,1080-panelY-180)}}
 const family=state.fontFamily||"'Hind Siliguri', sans-serif";const base=Number(state.fontSize)||54;const fit=state.autoFit===false?{size:base,lines:headline.split('\n'),fits:true,adjusted:false}:fitHeadline(ctx,headline,box,base,22,family,1.18);
 ctx.font=`${state.fontWeight||700} ${fit.size}px ${family}`;ctx.fillStyle=state.headlineColor||t.text;ctx.textAlign=state.textAlign||'center';ctx.textBaseline='top';
 const align=ctx.textAlign==='center'?box.x+box.w/2:ctx.textAlign==='right'?box.x+box.w:box.x;let y=box.y;
 if(style==='split'){ctx.textAlign='left'}
 for(const line of fit.lines){ctx.fillText(line,align,y,box.w);y+=fit.size*1.18}
 // Brand / footer line
 const footerY=1032;ctx.fillStyle=(style==='classic'||style==='minimal'||style==='editorial'||style==='business'||style==='special')?'#171717':(style==='green'?'#006a4e':(style==='bd'?'#006a4e':(style==='modern'?'#fff':'#fff')));
 if(style==='modern'||style==='image'||style==='minimal'||style==='editorial')ctx.fillStyle='#171717';
 ctx.fillRect(0,footerY,1080,48);
 if(state.showLogo&&state.logo){try{ctx.drawImage(state.logo,35,footerY+7,90,34)}catch{}}
 ctx.font='600 19px "Hind Siliguri", sans-serif';ctx.fillStyle=(style==='modern'||style==='minimal'||style==='editorial')?'#555':'#fff';ctx.textAlign='left';
 const portal=state.portalName||'আপনার সংবাদ';ctx.fillText(portal,145,footerY+29);
 ctx.font='15px Arial';ctx.textAlign='right';if(state.showUrl!==false)ctx.fillText(state.website||'',850,footerY+28);
 if(state.showDate!==false&&state.date){ctx.font='14px "Hind Siliguri",sans-serif';ctx.textAlign='right';ctx.fillText(state.date,1045,footerY+28)}
 // layout details
 if(style==='broadcast'||style==='premium'){ctx.fillStyle='#e9bd42';ctx.fillRect(0,1000,1080,9)}
 if(style==='sports'){ctx.fillStyle='#e9bd42';ctx.fillRect(0,780,1080,8)}
 if(style==='business'){ctx.fillStyle=state.brandColor||'#183a56';ctx.fillRect(0,0,18,1080)}
 if(style==='special'){ctx.strokeStyle=state.brandColor||'#b80c10';ctx.lineWidth=10;ctx.strokeRect(18,18,1044,1044)}
 ctx.restore();return fit;
}
export function templateStyle(id){return styles[id]||styles['breaking-red']}
