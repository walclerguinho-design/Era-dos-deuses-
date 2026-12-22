// Revisão 2026-12: o salvar/carregar não guardava a diplomacia (DIP) nem o modo (MODO), que ficam fora de G
if(typeof snapState==='function'){const _snap=snapState;snapState=function(){if(G)G.dipSave=JSON.parse(JSON.stringify(DIP));return _snap.apply(this,arguments)}}
if(typeof applyLoad==='function'){const _al=applyLoad;applyLoad=function(S){const r=_al.apply(this,arguments);try{if(G&&G.dipSave){Object.assign(DIP,G.dipSave);delete G.dipSave}if(G&&G.modo)MODO=G.modo}catch(e){}return r}}
