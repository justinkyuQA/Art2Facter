function renderArtifact(img){

const t=Templates.keepsake;

const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");

const W=canvas.width;
const H=canvas.height;

ctx.clearRect(0,0,W,H);

/* Background */

const bg=ctx.createLinearGradient(0,0,0,H);
bg.addColorStop(0,"#fffaf4");
bg.addColorStop(1,"#f5e6d4");

ctx.fillStyle=bg;
ctx.fillRect(0,0,W,H);

/* Soft pattern */

ctx.strokeStyle="rgba(255,255,255,.18)";

for(let y=0;y<H;y+=40){

ctx.beginPath();

ctx.moveTo(0,y);

ctx.lineTo(W,y);

ctx.stroke();

}

/* Card */

ctx.save();

ctx.shadowColor="rgba(0,0,0,.20)";
ctx.shadowBlur=40;
ctx.shadowOffsetY=12;

roundRect(ctx,40,40,W-80,H-80,42,true,"#fff");

ctx.restore();

/* Portrait */

const px=90;
const py=120;
const pw=720;
const ph=720;

ctx.save();

roundClip(ctx,px,py,pw,ph,30);

const scale=Math.max(
pw/img.width,
ph/img.height
);

const iw=img.width*scale;
const ih=img.height*scale;

ctx.filter="contrast(1.12) saturate(1.18) brightness(1.05)";

ctx.drawImage(
img,
px+(pw-iw)/2,
py+(ph-ih)/2,
iw,
ih
);

/* vignette */

const g=ctx.createRadialGradient(
450,
480,
150,
450,
480,
520
);

g.addColorStop(0,"rgba(0,0,0,0)");
g.addColorStop(1,"rgba(0,0,0,.18)");

ctx.fillStyle=g;

ctx.fillRect(px,py,pw,ph);

ctx.restore();

ctx.filter="none";

/* Gold frame */

ctx.lineWidth=10;
ctx.strokeStyle="#d6b25b";

roundStroke(ctx,px,py,pw,ph,30);

/* Accent line */

ctx.fillStyle="#d6b25b";

ctx.fillRect(90,900,720,6);

/* Title */

ctx.fillStyle="#222";

ctx.font="bold 60px sans-serif";

ctx.fillText("Pet Keepsake",90,975);

/* Subtitle */

ctx.fillStyle="#666";

ctx.font="28px sans-serif";

ctx.fillText("Created with Art2Facter",90,1020);

/* Heart */

drawHeart(ctx,760,1110,48);

ctx.fillStyle="#000";

ctx.font="bold 30px sans-serif";

ctx.fillText("PC",741,1122);

/* Sparkles */

for(let i=0;i<40;i++){

ctx.beginPath();

ctx.fillStyle="rgba(255,220,120,.45)";

ctx.arc(

Math.random()*W,

Math.random()*H,

1+Math.random()*2,

0,

Math.PI*2

);

ctx.fill();

}

/* Footer */

ctx.fillStyle="#888";

ctx.font="22px sans-serif";

ctx.fillText("A memory worth keeping.",90,1185);

}

function drawHeart(ctx,x,y,s){

ctx.save();

ctx.translate(x,y);

ctx.scale(s/100,s/100);

ctx.beginPath();

ctx.moveTo(0,30);

ctx.bezierCurveTo(0,-20,-50,-20,-50,20);
ctx.bezierCurveTo(-50,55,0,80,0,95);
ctx.bezierCurveTo(0,80,50,55,50,20);
ctx.bezierCurveTo(50,-20,0,-20,0,30);

ctx.closePath();

ctx.fillStyle="#d62828";
ctx.fill();

ctx.strokeStyle="#000";
ctx.lineWidth=4;
ctx.stroke();

ctx.restore();

}

function roundClip(ctx,x,y,w,h,r){

ctx.beginPath();

ctx.moveTo(x+r,y);
ctx.arcTo(x+w,y,x+w,y+h,r);
ctx.arcTo(x+w,y+h,x,y+h,r);
ctx.arcTo(x,y+h,x,y,r);
ctx.arcTo(x,y,x+w,y,r);

ctx.closePath();

ctx.clip();

}

function roundRect(ctx,x,y,w,h,r,fill,color){

ctx.beginPath();

ctx.moveTo(x+r,y);
ctx.arcTo(x+w,y,x+w,y+h,r);
ctx.arcTo(x+w,y+h,x,y+h,r);
ctx.arcTo(x,y+h,x,y,r);
ctx.arcTo(x,y,x+w,y,r);

ctx.closePath();

ctx.fillStyle=color;

if(fill)ctx.fill();

}

function roundStroke(ctx,x,y,w,h,r){

ctx.beginPath();

ctx.moveTo(x+r,y);
ctx.arcTo(x+w,y,x+w,y+h,r);
ctx.arcTo(x+w,y+h,x,y+h,r);
ctx.arcTo(x,y+h,x,y,r);
ctx.arcTo(x,y,x+w,y,r);

ctx.closePath();

ctx.stroke();

}
