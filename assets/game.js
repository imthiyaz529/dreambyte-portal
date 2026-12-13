(function(){
var g=document.getElementById('g');
function focusGame(){try{g.contentWindow.focus()}catch(e){}}
g.addEventListener('load',focusGame);
document.querySelector('.frame').addEventListener('click',focusGame);
document.getElementById('fs').addEventListener('click',function(){
  var f=document.querySelector('.frame');
  var fn=f.requestFullscreen||f.webkitRequestFullscreen;
  if(fn){fn.call(f);}
});
})();
