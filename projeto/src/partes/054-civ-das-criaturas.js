/* ======================= p128: CRIATURA PERTENCE À CIVILIZAÇÃO DO SEU DEUS =======================
 As criaturas novas da auditoria foram criadas copiando outra (ex.: Caititu a partir do javali nórdico) e herdaram a
 civilização errada, então o templo recusava o treino (trainOK). Aqui cada criatura passa a ser da civilização dona do deus. */
{const dono={};for(const c of Object.keys(CIVS)){const txt=JSON.stringify(CIVS[c]);for(const g of Object.keys(GODS))if(GODS[g].civ===c||txt.includes('"'+g+'"'))(dono[g]=dono[g]||new Set()).add(c)}
 if(typeof MINORS!=='undefined')for(const mj of Object.keys(MINORS)){const c=GODS[mj]&&GODS[mj].civ;if(!c)continue;for(const l of Object.values(MINORS[mj]))for(const g of [].concat(l))(dono[g]=dono[g]||new Set()).add(c)}
 for(const g of Object.keys(GODS)){const k=GODS[g].myth,cs=dono[g];if(!k||!UT[k]||!cs||cs.size!==1)continue;const c=[...cs][0];if(UT[k].civ!==c)UT[k].civ=c}}
