function(raw,row){
 if(location.origin!=='https://ttdevasthanams.ap.gov.in')return 'Wrong website';
 const p=JSON.parse(raw), result=[];
 const rules={name:/^(?:(?:pilgrim|full|person)\s*)?name(?:\s*\d+)?$/,age:/^age(?:\s*\d+)?$/,gender:/^(?:gender|sex)(?:\s*\d+)?$/,idType:/^(?:id|identity|photo id)\s*(?:proof\s*)?type$|^id proof$/,idNumber:/^(?:id|identity|photo id)\s*(?:proof\s*)?(?:number|no\.?)$/};
 const norm=s=>(s||'').toLowerCase().replace(/[_*-]/g,' ').replace(/\s+/g,' ').trim();
 const fields=[...document.querySelectorAll('input,select,[role=combobox]')].filter(e=>e.getClientRects().length>0&&!['hidden','password','checkbox','radio','submit','button','file'].includes(e.type));
 function labels(e){return [e.name,e.id,e.placeholder,e.getAttribute('aria-label'),...Array.from(e.labels||[],l=>l.textContent),e.parentElement?.querySelector('label')?.textContent,e.parentElement?.previousElementSibling?.textContent].map(norm);}
 for(const k of ['name','age','gender','idType','idNumber']){
 const e=fields.filter(e=>labels(e).some(s=>rules[k].test(s)))[row-1];
 if(!e||e.disabled){result.push(k+': not detected or unavailable');continue;}
 if(!p[k]){result.push(k+': empty profile value');continue;}
 if(e.tagName==='SELECT'){const opt=[...e.options].find(o=>norm(o.text)===norm(p[k])||norm(o.value)===norm(p[k]));if(!opt){result.push(k+': choose manually');continue;}e.value=opt.value;e.dispatchEvent(new Event('change',{bubbles:true}));}
 else if(e.readOnly||e.getAttribute('role')==='combobox'||k==='gender'||k==='idType'){result.push(k+': custom dropdown — select manually');continue;}
 else {const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')?.set;if(!setter||!(e instanceof HTMLInputElement)){result.push(k+': unsupported');continue;}setter.call(e,p[k]);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}
 result.push(k+': value entered, verify on page');
 }return result.join('\n');
}