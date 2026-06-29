function downloadArtifact(){

const canvas=document.getElementById("canvas");

const a=document.createElement("a");

a.download="artifact.png";

a.href=canvas.toDataURL("image/png");

a.click();

}
