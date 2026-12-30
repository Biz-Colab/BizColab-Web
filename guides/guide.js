/* no-widows pass: bind the last two words of every text block so no line holds a single word */
document.querySelectorAll('h1,h2,h3,p,li').forEach(function(el){
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),lastN=null,n;
  while(n=w.nextNode()){if(n.nodeValue.trim())lastN=n}
  if(!lastN)return;
  var t=lastN.nodeValue,m=t.match(/(\S+)\s+(\S+\s*)$/);
  if(!m)return;
  var cut=t.length-m[0].length,span=document.createElement('span');
  span.className='nw';span.textContent=m[0];
  lastN.nodeValue=t.slice(0,cut);
  lastN.parentNode.insertBefore(span,lastN.nextSibling);
});
