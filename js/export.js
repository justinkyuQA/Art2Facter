function downloadArtifact(){
  const canvas=document.getElementById("canvas");
  const url=canvas.toDataURL("image/png");
  const a=document.createElement("a");
  a.href=url;
  a.download="art2facter-artifact.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
