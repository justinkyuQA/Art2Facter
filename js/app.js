const app=document.getElementById("app");

app.innerHTML=`

<div class="workspace">

<h1>Art2Facter</h1>

<p>

Transform structured content into polished artifacts.

</p>

<input
type="file"
id="picker"
accept="image/*">

<br><br>

<canvas
id="canvas"
width="900"
height="1300">
</canvas>

<br><br>

<button id="download">

Download Artifact

</button>

</div>

`;

document
.getElementById("picker")
.onchange=e=>{

const file=e.target.files[0];

if(!file)return;

const img=new Image();

img.onload=()=>{

renderArtifact(img);

};

img.src=URL.createObjectURL(file);

};

document
.getElementById("download")
.onclick=downloadArtifact;
