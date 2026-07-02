// shims for per-page loading
(function(){var a=window.addEventListener.bind(window);window.addEventListener=function(t,f,o){if(t==='DOMContentLoaded'&&document.readyState!=='loading'){try{f()}catch(e){}}else{a(t,f,o)}};})();
function $id(i){return document.getElementById(i)||{addEventListener:function(){},style:{},classList:{add:function(){},remove:function(){},toggle:function(){}},value:'',textContent:''}}

// ═══════════════════ TOGGLE ═══════════════════
function toggleCard(header){
  const body=header.nextElementSibling;
  const icon=header.querySelector('.toggle-icon');
  const open=body.classList.contains('open');
  body.classList.toggle('open',!open);
  icon.style.transform=open?'':'rotate(180deg)';
}

// ═══════════════════ SEARCH ═══════════════════
$id('searchInput').addEventListener('input',function(){
  const q=this.value.toLowerCase().trim();
  document.querySelectorAll('.tool-card').forEach(card=>{
    const match=card.dataset.name.includes(q)||card.querySelector('.card-title').textContent.toLowerCase().includes(q);
    card.style.display=(q===''||match)?'':'none';
  });
});

// ═══════════════════ FORMAT ₹ ═══════════════════
function fmt(n){return '₹'+Number(n.toFixed(0)).toLocaleString('en-IN');}

// ═══════════════════ GST ═══════════════════
function calcGST(){
  const a=parseFloat(document.getElementById('gst-amount').value)||0;
  const r=parseFloat(document.getElementById('gst-rate').value)/100;
  const mode=document.querySelector('input[name="gst-mode"]:checked').value;
  let base,tax,total;
  if(mode==='add'){base=a;tax=a*r;total=a+tax;}
  else{base=a/(1+r);tax=a-base;total=a;}
  document.getElementById('gst-total').textContent='Total: '+fmt(total);
  document.getElementById('gst-base').textContent=fmt(base);
  document.getElementById('gst-tax').textContent=fmt(tax);
  document.getElementById('gst-cgst').textContent=fmt(tax/2);
  document.getElementById('gst-sgst').textContent=fmt(tax/2);
  show('gst-result');
}

// ═══════════════════ EMI ═══════════════════
function calcEMI(){
  const p=parseFloat(document.getElementById('emi-principal').value)||0;
  const r=parseFloat(document.getElementById('emi-rate').value)/12/100;
  const n=parseInt(document.getElementById('emi-tenure').value)||0;
  if(!p||!r||!n)return;
  const emi=p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  const total=emi*n;
  const interest=total-p;
  document.getElementById('emi-monthly').textContent='Monthly EMI: '+fmt(emi);
  document.getElementById('emi-p').textContent=fmt(p);
  document.getElementById('emi-i').textContent=fmt(interest);
  document.getElementById('emi-t').textContent=fmt(total);
  show('emi-result');
}

// ═══════════════════ SIP ═══════════════════
function calcSIP(){
  const m=parseFloat(document.getElementById('sip-monthly').value)||0;
  const r=parseFloat(document.getElementById('sip-return').value)/12/100;
  const n=parseInt(document.getElementById('sip-years').value)*12||0;
  if(!m||!r||!n)return;
  const fv=m*(Math.pow(1+r,n)-1)/r*(1+r);
  const invested=m*n;
  const gains=fv-invested;
  document.getElementById('sip-wealth').textContent='Wealth: '+fmt(fv);
  document.getElementById('sip-invested').textContent=fmt(invested);
  document.getElementById('sip-gains').textContent=fmt(gains);
  document.getElementById('sip-total').textContent=fmt(fv);
  show('sip-result');
}

// ═══════════════════ FD ═══════════════════
function calcFD(){
  const p=parseFloat(document.getElementById('fd-principal').value)||0;
  const r=parseFloat(document.getElementById('fd-rate').value)/100;
  const t=parseFloat(document.getElementById('fd-years').value)||0;
  const n=parseInt(document.getElementById('fd-freq').value);
  const mat=p*Math.pow(1+r/n,n*t);
  const interest=mat-p;
  document.getElementById('fd-maturity').textContent='Maturity: '+fmt(mat);
  document.getElementById('fd-p').textContent=fmt(p);
  document.getElementById('fd-interest').textContent=fmt(interest);
  document.getElementById('fd-total').textContent=fmt(mat);
  show('fd-result');
}

// ═══════════════════ INCOME TAX ═══════════════════
function calcTax(){
  const income=parseFloat(document.getElementById('tax-income').value)||0;
  const c80=Math.min(parseFloat(document.getElementById('tax-80c').value)||0,150000);
  const hra=parseFloat(document.getElementById('tax-hra').value)||0;
  const other=parseFloat(document.getElementById('tax-other').value)||0;
  function slab(ti){
    if(ti<=250000)return 0;
    if(ti<=500000)return (ti-250000)*0.05;
    if(ti<=1000000)return 12500+(ti-500000)*0.2;
    return 12500+100000+(ti-1000000)*0.3;
  }
  // Old regime
  const oldTI=Math.max(0,income-50000-c80-hra-other);
  let oldTax=slab(oldTI);
  if(oldTI<=500000)oldTax=0; // 87A rebate
  oldTax=oldTax*1.04; // 4% cess approx
  // New regime FY25
  const newTI=Math.max(0,income-75000);
  let newTax=0;
  if(newTI>300000){
    const slabs=[[300000,600000,.05],[600000,900000,.1],[900000,1200000,.15],[1200000,1500000,.2],[1500000,Infinity,.3]];
    slabs.forEach(([lo,hi,rate])=>{if(newTI>lo)newTax+=(Math.min(newTI,hi)-lo)*rate;});
  }
  if(newTI<=700000)newTax=0; // 87A
  newTax=newTax*1.04;
  document.getElementById('tax-old').textContent=fmt(oldTax)+' /yr';
  document.getElementById('tax-new').textContent=fmt(newTax)+' /yr';
  document.getElementById('tax-recommend').textContent=oldTax<newTax?'Old Regime saves '+fmt(newTax-oldTax):'New Regime saves '+fmt(oldTax-newTax);
  show('tax-result');
}

// ═══════════════════ DISCOUNT ═══════════════════
function calcDiscount(){
  const p=parseFloat(document.getElementById('disc-price').value)||0;
  const d=parseFloat(document.getElementById('disc-pct').value)||0;
  const t=parseFloat(document.getElementById('disc-tax').value)||0;
  const afterDisc=p*(1-d/100);
  const afterTax=afterDisc*(1+t/100);
  const saving=p-afterDisc;
  document.getElementById('disc-final').textContent='Pay: '+fmt(afterTax);
  document.getElementById('disc-saving').textContent=fmt(saving)+' ('+d+'%)';
  document.getElementById('disc-after').textContent=fmt(afterDisc);
  document.getElementById('disc-aftertax').textContent=fmt(afterTax);
  show('disc-result');
}

// ═══════════════════ PERCENTAGE ═══════════════════
function calcPct1(){
  const a=parseFloat(document.getElementById('pct-a').value)||0;
  const b=parseFloat(document.getElementById('pct-b').value)||0;
  document.getElementById('pct-out1').textContent=(a*b/100).toFixed(4);
}
function calcPct2(){
  const c=parseFloat(document.getElementById('pct-c').value)||0;
  const d=parseFloat(document.getElementById('pct-d').value)||1;
  document.getElementById('pct-out2').textContent=(c/d*100).toFixed(2)+'%';
}

// ═══════════════════ IFSC LOOKUP ═══════════════════
async function lookupIFSC(){
  const code=document.getElementById('ifsc-input').value.trim().toUpperCase();
  if(!code)return;
  try{
    const res=await fetch('https://ifsc.razorpay.com/'+code);
    if(!res.ok)throw new Error('Not found');
    const d=await res.json();
    document.getElementById('ifsc-bank').textContent=d.BANK||'—';
    document.getElementById('ifsc-branch').textContent=d.BRANCH||'—';
    document.getElementById('ifsc-city').textContent=d.CITY||'—';
    document.getElementById('ifsc-state').textContent=d.STATE||'—';
    document.getElementById('ifsc-micr').textContent=d.MICR||'—';
    show('ifsc-result');
  }catch(e){
    document.getElementById('ifsc-bank').textContent='IFSC not found';
    document.getElementById('ifsc-branch').textContent='—';
    document.getElementById('ifsc-city').textContent='—';
    document.getElementById('ifsc-state').textContent='—';
    document.getElementById('ifsc-micr').textContent='—';
    show('ifsc-result');
  }
}

// ═══════════════════ BMI ═══════════════════
function calcBMI(){
  const w=parseFloat(document.getElementById('bmi-weight').value)||0;
  const h=parseFloat(document.getElementById('bmi-height').value)/100||0;
  if(!w||!h)return;
  const bmi=(w/(h*h)).toFixed(1);
  let status='';
  if(bmi<18.5)status='⚠️ Underweight';
  else if(bmi<25)status='✅ Normal';
  else if(bmi<30)status='⚠️ Overweight';
  else status='🔴 Obese';
  const idealLow=(18.5*h*h).toFixed(1);
  const idealHigh=(24.9*h*h).toFixed(1);
  document.getElementById('bmi-val').textContent='BMI: '+bmi;
  document.getElementById('bmi-status').textContent=status;
  document.getElementById('bmi-ideal').textContent=idealLow+'–'+idealHigh+' kg';
  show('bmi-result');
}

// ═══════════════════ AGE ═══════════════════
function calcAge(){
  const dob=new Date(document.getElementById('age-dob').value);
  const today=new Date(document.getElementById('age-today').value||new Date());
  if(isNaN(dob))return;
  let y=today.getFullYear()-dob.getFullYear();
  let m=today.getMonth()-dob.getMonth();
  let d=today.getDate()-dob.getDate();
  if(d<0){m--;d+=new Date(today.getFullYear(),today.getMonth(),0).getDate();}
  if(m<0){y--;m+=12;}
  const days=Math.floor((today-dob)/(1000*60*60*24));
  const nextBday=new Date(today.getFullYear(),dob.getMonth(),dob.getDate());
  if(nextBday<=today)nextBday.setFullYear(today.getFullYear()+1);
  const daysLeft=Math.ceil((nextBday-today)/(1000*60*60*24));
  document.getElementById('age-main').textContent=y+' yrs, '+m+' mo, '+d+' days';
  document.getElementById('age-days').textContent=days.toLocaleString('en-IN')+' days';
  document.getElementById('age-next').textContent=daysLeft+' days';
  show('age-result');
  var _at=document.getElementById('age-today'); if(_at)_at.valueAsDate=new Date();
}
window.addEventListener('DOMContentLoaded',()=>{var _at=document.getElementById('age-today'); if(_at)_at.valueAsDate=new Date();});

// ═══════════════════ CALORIE ═══════════════════
function calcCalorie(){
  const age=parseFloat(document.getElementById('cal-age').value)||30;
  const w=parseFloat(document.getElementById('cal-weight').value)||70;
  const h=parseFloat(document.getElementById('cal-height').value)||170;
  const gender=document.querySelector('input[name="cal-gender"]:checked').value;
  const act=parseFloat(document.getElementById('cal-activity').value);
  let bmr=gender==='male'?88.362+(13.397*w)+(4.799*h)-(5.677*age):447.593+(9.247*w)+(3.098*h)-(4.330*age);
  const tdee=bmr*act;
  document.getElementById('cal-tdee').textContent='TDEE: '+Math.round(tdee)+' kcal/day';
  document.getElementById('cal-bmr').textContent=Math.round(bmr)+' kcal';
  document.getElementById('cal-loss').textContent=Math.round(tdee-500)+' kcal/day';
  document.getElementById('cal-gain').textContent=Math.round(tdee+500)+' kcal/day';
  show('cal-result');
}

// ═══════════════════ PASSWORD ═══════════════════
function genPassword(){
  const len=parseInt(document.getElementById('pwd-length').value);
  const upper='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower='abcdefghijklmnopqrstuvwxyz';
  const nums='0123456789';
  const syms='!@#$%^&*()-_=+[]{}|;:,.<>?';
  let chars='';
  if(document.getElementById('pwd-upper').checked)chars+=upper;
  if(document.getElementById('pwd-lower').checked)chars+=lower;
  if(document.getElementById('pwd-num').checked)chars+=nums;
  if(document.getElementById('pwd-sym').checked)chars+=syms;
  if(!chars)chars=lower+nums;
  let pwd='';
  for(let i=0;i<len;i++)pwd+=chars[Math.floor(Math.random()*chars.length)];
  document.getElementById('pwd-output').textContent=pwd;
  const sb=document.getElementById('pwd-strength');
  sb.className='strength-bar';
  if(len<10||chars.length<30)sb.classList.add('weak');
  else if(len<16||chars.length<50)sb.classList.add('medium');
  else sb.classList.add('strong');
}

// ═══════════════════ QR CODE ═══════════════════
function genQR(){
  const text=document.getElementById('qr-input').value.trim();
  const size=parseInt(document.getElementById('qr-size').value);
  if(!text)return;
  const out=document.getElementById('qr-output');
  out.innerHTML='';
  new QRCode(out,{text,width:size,height:size,colorDark:'#FF3D7F',colorLight:'#0a0a0f',correctLevel:QRCode.CorrectLevel.H});
}

// ═══════════════════ WORD COUNTER ═══════════════════
function countWords(){
  const t=document.getElementById('wc-text').value;
  const words=t.trim()===''?0:t.trim().split(/\s+/).length;
  const chars=t.length;
  const sents=t.split(/[.!?]+/).filter(s=>s.trim()).length;
  const paras=t.split(/\n\s*\n/).filter(p=>p.trim()).length;
  const rt=Math.ceil(words/200);
  document.getElementById('wc-words').textContent=words;
  document.getElementById('wc-chars').textContent=chars;
  document.getElementById('wc-sents').textContent=sents;
  document.getElementById('wc-paras').textContent=paras||0;
  document.getElementById('wc-readtime').textContent=(rt<1?'<1':rt)+' min';
}

// ═══════════════════ CASE CONVERTER ═══════════════════
function convertCase(type){
  const t=document.getElementById('case-input').value;
  let out='';
  if(type==='upper')out=t.toUpperCase();
  else if(type==='lower')out=t.toLowerCase();
  else if(type==='title')out=t.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
  else if(type==='sentence')out=t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,c=>c.toUpperCase());
  else if(type==='camel')out=t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g,(_,c)=>c.toUpperCase());
  else if(type==='snake')out=t.toLowerCase().replace(/\s+/g,'_');
  document.getElementById('case-output').textContent=out;
  show('case-result');
}

// ═══════════════════ UNIT CONVERTER ═══════════════════
const units={
  length:{km:1000,m:1,cm:.01,mm:.001,mile:1609.34,yard:.9144,foot:.3048,inch:.0254},
  weight:{kg:1,g:.001,mg:.000001,lb:.453592,oz:.0283495,tonne:1000},
  area:{sqkm:1e6,sqm:1,sqcm:1e-4,sqft:.092903,acre:4046.86,hectare:1e4},
  speed:{kmh:1/3.6,ms:1,mph:.44704,knot:.514444},
  data:{TB:1e12,GB:1e9,MB:1e6,KB:1e3,B:1}
};
function updateUnitOptions(){
  const cat=document.getElementById('unit-cat').value;
  const from=document.getElementById('unit-from');
  const to=document.getElementById('unit-to');
  from.innerHTML='';to.innerHTML='';
  if(cat==='temp'){
    ['Celsius','Fahrenheit','Kelvin'].forEach(u=>{
      from.innerHTML+=`<option>${u}</option>`;
      to.innerHTML+=`<option>${u}</option>`;
    });
    to.value='Fahrenheit';
  } else {
    Object.keys(units[cat]).forEach(u=>{
      from.innerHTML+=`<option value="${u}">${u}</option>`;
      to.innerHTML+=`<option value="${u}">${u}</option>`;
    });
  }
}
function convertUnit(){
  const cat=document.getElementById('unit-cat').value;
  const from=document.getElementById('unit-from').value;
  const to=document.getElementById('unit-to').value;
  const val=parseFloat(document.getElementById('unit-val').value);
  if(isNaN(val))return;
  let result;
  if(cat==='temp'){
    let c=from==='Celsius'?val:from==='Fahrenheit'?(val-32)*5/9:val-273.15;
    result=to==='Celsius'?c:to==='Fahrenheit'?c*9/5+32:c+273.15;
  } else {
    result=val*units[cat][from]/units[cat][to];
  }
  document.getElementById('unit-output').textContent=val+' '+from+' = '+result.toFixed(6).replace(/\.?0+$/,'')+' '+to;
  show('unit-result');
}
window.addEventListener('DOMContentLoaded',updateUnitOptions);

// ═══════════════════ COLOR CONVERTER ═══════════════════
function colorFromPicker(){
  const hex=document.getElementById('color-picker').value;
  document.getElementById('color-hex').value=hex;
  processColor(hex);
}
function colorFromHex(){
  let hex=document.getElementById('color-hex').value.trim();
  if(!hex.startsWith('#'))hex='#'+hex;
  processColor(hex);
}
function processColor(hex){
  const r=parseInt(hex.slice(1,3),16);
  const g=parseInt(hex.slice(3,5),16);
  const b=parseInt(hex.slice(5,7),16);
  const R=r/255,G=g/255,B=b/255;
  const max=Math.max(R,G,B),min=Math.min(R,G,B);
  let h,s,l=(max+min)/2;
  if(max===min){h=s=0;}
  else{const d=max-min;s=l>.5?d/(2-max-min):d/(max+min);switch(max){case R:h=((G-B)/d+(G<B?6:0))/6;break;case G:h=((B-R)/d+2)/6;break;default:h=((R-G)/d+4)/6;}}
  h=Math.round(h*360);s=Math.round(s*100);l=Math.round(l*100);
  document.getElementById('color-preview').style.background=hex;
  document.getElementById('color-rgb').textContent=`rgb(${r}, ${g}, ${b})`;
  document.getElementById('color-hsl').textContent=`hsl(${h}, ${s}%, ${l}%)`;
  document.getElementById('color-css').textContent=`--color: ${hex};`;
  show('color-result');
}

// ═══════════════════ LOAN TENURE OPTIMIZER ═══════════════════
function calcLTO(){
  const p=parseFloat(document.getElementById('lto-amount').value)||0;
  const rate=parseFloat(document.getElementById('lto-rate').value)||0;
  if(!p||!rate)return;
  const r=rate/12/100;
  const tenures=[10,15,20,25,30];
  let html='<table style="width:100%;border-collapse:collapse;font-size:.85rem">';
  html+='<tr style="color:var(--muted)"><th style="text-align:left;padding:3px">Tenure</th><th>EMI</th><th>Total Int.</th><th>Total Pay</th></tr>';
  tenures.forEach(yr=>{
    const n=yr*12;
    const emi=p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    const total=emi*n;
    const interest=total-p;
    html+=`<tr style="border-top:1px solid var(--border)">
      <td style="padding:4px;color:var(--cyan);font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','Plus Jakarta Sans',sans-serif">${yr}yr</td>
      <td style="padding:4px">${fmt(emi)}</td>
      <td style="padding:4px;color:var(--red)">${fmt(interest)}</td>
      <td style="padding:4px">${fmt(total)}</td>
    </tr>`;
  });
  html+='</table>';
  document.getElementById('lto-table').innerHTML=html;
  show('lto-result');
}

// ═══════════════════ COPY HELPER ═══════════════════
function copyText(id){
  const text=document.getElementById(id).textContent;
  navigator.clipboard.writeText(text).then(()=>{
    const btn=document.querySelector(`[onclick="copyText('${id}')"]`);
    if(btn){const orig=btn.textContent;btn.textContent='✅ Copied!';setTimeout(()=>btn.textContent=orig,1500);}
  });
}

// ═══════════════════ SHOW RESULT ═══════════════════
function show(id){document.getElementById(id).classList.add('show');}

// ═══════════════════ SMART RESUME BUILDER ═══════════════════
function genResume(){
  const name=document.getElementById('rs-name').value.trim()||'Your Name';
  const role=document.getElementById('rs-role').value.trim()||'Professional';
  const exp=document.getElementById('rs-exp').value||'0';
  const skillsRaw=document.getElementById('rs-skills').value.trim();
  const skills=skillsRaw?skillsRaw.split(',').map(s=>s.trim()).filter(Boolean):['Communication','Problem Solving'];
  const bg=document.getElementById('rs-bg').value.trim();

  const expPhrase=exp>0?`${exp}+ years of experience`:'a strong foundation';
  const summary=`Results-driven ${role} with ${expPhrase} in delivering measurable outcomes. Skilled in ${skills.slice(0,4).join(', ')}, with a track record of taking ownership and driving results. ${bg?bg+'.':''} Known for combining strategic thinking with hands-on execution.`;

  const bulletStarters=['Led','Drove','Managed','Streamlined','Delivered','Spearheaded','Optimized','Built'];
  const bullets=skills.slice(0,5).map((skill,i)=>{
    const starter=bulletStarters[i%bulletStarters.length];
    return `• ${starter} initiatives leveraging ${skill}, contributing directly to team and business goals.`;
  });

  const output=`PROFESSIONAL SUMMARY
${summary}

KEY SKILLS
${skills.join(' • ')}

EXPERIENCE HIGHLIGHTS
${bullets.join('\n')}
${bg?`\nBACKGROUND NOTE\n${bg}`:''}

EDUCATION
[Add your degree, institution, and year]

— Generated for ${name} —`;

  document.getElementById('rs-output').textContent=output;
  show('rs-result');
}

// ═══════════════════ SMART BUSINESS NAME GENERATOR ═══════════════════
function genBizName(){
  const niche=(document.getElementById('bn-niche').value.trim()||'Venture');
  const keyword=(document.getElementById('bn-keyword').value.trim()||'Prime');
  const vibe=document.querySelector('input[name="biz-vibe"]:checked')?.value||'fun';

  const kw=keyword.charAt(0).toUpperCase()+keyword.slice(1);
  const nc=niche.charAt(0).toUpperCase()+niche.slice(1);

  const prefixSets={
    modern:['Neo','Nova','Apex','Vertex','Zen'],
    fun:['Happy','Zippy','Buzz','Snap','Bright'],
    premium:['Royal','Elite','Prestige','Heritage','Aurum'],
    traditional:['Trust','Bharat','Shree','Suraksha','Bandhan']
  };
  const suffixSets={
    modern:['Labs','Hub','io','Works','X'],
    fun:['Buddy','Box','Cart','Zone','Pop'],
    premium:['House','Estate','Collective','Co.','Studio'],
    traditional:['Bharti','Sansthan','Mart','Seva','Bandhu']
  };
  const prefixes=prefixSets[vibe]||prefixSets.fun;
  const suffixes=suffixSets[vibe]||suffixSets.fun;

  const taglines=[
    `Where ${nc.toLowerCase()} meets excellence.`,
    `Your trusted partner in ${nc.toLowerCase()}.`,
    `${kw} ideas, real results.`,
    `Redefining ${nc.toLowerCase()}, one customer at a time.`,
    `Simple. Honest. ${kw}.`
  ];

  const names=[];
  names.push(`${kw}${nc}`);
  names.push(`${prefixes[0]}${kw}`);
  names.push(`${kw}${suffixes[0]}`);
  names.push(`${prefixes[1]}${nc}`);
  names.push(`The ${kw} ${nc}`);
  names.push(`${nc}${suffixes[1]}`);
  names.push(`${prefixes[2]}${suffixes[2]}`);
  names.push(`${kw} & Co.`);

  const out=names.map((n,i)=>`${i+1}. ${n} — "${taglines[i%taglines.length]}"`).join('\n');
  document.getElementById('bn-output').textContent=out+'\n\nTip: check domain availability on GoDaddy before finalizing.';
  show('bn-result');
}

// ═══════════════════ SMART EMAIL SUBJECT GENERATOR ═══════════════════
function genEmailSubjects(){
  const topic=document.getElementById('es-topic').value.trim()||'our latest update';
  const tone=document.querySelector('input[name="email-tone"]:checked')?.value||'urgent';

  const templates={
    urgent:[
      `⏰ Last chance: ${topic} ends soon`,
      `Only hours left for ${topic}`,
      `Don't miss out — ${topic}`,
      `${topic}: closing tonight`,
      `Final call: ${topic}`
    ],
    friendly:[
      `Hey! Quick update on ${topic} 🙂`,
      `We thought you'd love this: ${topic}`,
      `A little something about ${topic}`,
      `Just for you — ${topic}`,
      `Here's what's new with ${topic}`
    ],
    professional:[
      `Update: ${topic}`,
      `Important information regarding ${topic}`,
      `${topic} — what you need to know`,
      `Your update on ${topic}`,
      `Notice: ${topic}`
    ],
    curious:[
      `Guess what's happening with ${topic}...`,
      `You won't believe this about ${topic}`,
      `The truth about ${topic}`,
      `Why everyone's talking about ${topic}`,
      `This changes everything about ${topic}`
    ]
  };
  const picks=templates[tone]||templates.urgent;
  const numbered=picks.map((s,i)=>`${i<3?'⚡ ':''}${i+1}. ${s}`).join('\n');
  document.getElementById('es-output').textContent=numbered;
  show('es-result');
}

// ═══════════════════ SMART PRODUCT DESCRIPTION WRITER ═══════════════════
function genProductDesc(){
  const name=document.getElementById('pd-name').value.trim()||'This Product';
  const featuresRaw=document.getElementById('pd-features').value.trim();
  const features=featuresRaw?featuresRaw.split(',').map(f=>f.trim()).filter(Boolean):['high quality','reliable','great value'];
  const platform=document.querySelector('input[name="prod-platform"]:checked')?.value||'Flipkart';

  const headline=`${name} — ${features[0]?features[0]+' & more':'Quality You Can Trust'}`;
  const bullets=features.slice(0,5).map(f=>`• ${f.charAt(0).toUpperCase()+f.slice(1)} — built for everyday reliability`);
  const paragraph=`Discover ${name}, designed with ${features.join(', ')} to give you the best experience. Whether you're buying for yourself or as a gift, ${name} delivers on quality and value. Perfect for ${platform==='Instagram Shop'?'everyday use, styled your way':platform==='Own Website'?'customers who want quality direct from the source':'fast delivery and easy returns'}.`;

  const out=`${headline}\n\n${bullets.join('\n')}\n\n${paragraph}\n\nKeywords: ${name.toLowerCase()}, ${features.join(', ').toLowerCase()}`;
  document.getElementById('pd-output').textContent=out;
  show('pd-result');
}

// ═══════════════════ LOAN ELIGIBILITY CALCULATOR (real formula) ═══════════════════
function calcLoanEligibility(){
  const income=parseFloat(document.getElementById('le-income').value)||0;
  const existingEmi=parseFloat(document.getElementById('le-emi').value)||0;
  const cibil=parseFloat(document.getElementById('le-cibil').value)||730;
  const loanType=document.querySelector('input[name="loan-type"]:checked')?.value||'home';
  const tenure=parseFloat(document.getElementById('le-tenure').value)||20;

  if(income<=0){
    document.getElementById('le-output').textContent='Please enter your monthly income to calculate eligibility.';
    show('le-result');
    return;
  }

  // FOIR (Fixed Obligation to Income Ratio) used by Indian banks
  let foirCap=0.50;
  if(loanType==='home') foirCap=0.55;
  else if(loanType==='car') foirCap=0.50;
  else if(loanType==='personal') foirCap=0.45;

  // Interest rate band based on CIBIL (typical Indian bank ranges)
  let rate;
  if(cibil>=750) rate=loanType==='home'?8.5:loanType==='car'?9.0:11.0;
  else if(cibil>=700) rate=loanType==='home'?9.0:loanType==='car'?9.5:13.0;
  else if(cibil>=650) rate=loanType==='home'?9.75:loanType==='car'?10.5:16.0;
  else rate=loanType==='home'?10.5:loanType==='car'?12.0:20.0;

  const maxEmi=Math.max(0,(income*foirCap)-existingEmi);
  const monthlyRate=rate/12/100;
  const n=tenure*12;
  // Loan amount from EMI formula solved for principal
  const eligibleAmount=monthlyRate>0?maxEmi*((Math.pow(1+monthlyRate,n)-1)/(monthlyRate*Math.pow(1+monthlyRate,n))):maxEmi*n;

  let cibilNote;
  if(cibil>=750) cibilNote='Excellent score — you qualify for the best available rates.';
  else if(cibil>=700) cibilNote='Good score — you should get competitive rates.';
  else if(cibil>=650) cibilNote='Fair score — rates will be higher; consider improving your score first.';
  else cibilNote='Low score — approval may be difficult. Focus on improving CIBIL before applying.';

  const out=`ESTIMATED ELIGIBLE LOAN AMOUNT: ${fmt(eligibleAmount)}
Max affordable EMI: ${fmt(maxEmi)}/month
Estimated interest rate: ~${rate}% p.a. (indicative, based on CIBIL ${cibil})
Loan type: ${loanType.charAt(0).toUpperCase()+loanType.slice(1)} Loan | Tenure: ${tenure} years

CIBIL Note: ${cibilNote}

This is an estimate using standard FOIR (${(foirCap*100).toFixed(0)}% of income) and typical Indian bank rate bands. Actual eligibility varies by lender, credit history, and other liabilities.`;

  document.getElementById('le-output').textContent=out;
  show('le-result');
}

// ═══════════════════ CAGR ═══════════════════
function calcCAGR(){
  const i=parseFloat(document.getElementById('cagr-initial').value)||0;
  const f=parseFloat(document.getElementById('cagr-final').value)||0;
  const y=parseFloat(document.getElementById('cagr-years').value)||1;
  if(i<=0||y<=0){return;}
  const cagr=(Math.pow(f/i,1/y)-1)*100;
  document.getElementById('cagr-val').textContent=cagr.toFixed(2)+'% CAGR';
  document.getElementById('cagr-growth').textContent=((f-i)/i*100).toFixed(1)+'% total ('+fmt(f-i)+')';
  document.getElementById('cagr-result').classList.add('show');
}

// ═══════════════════ PPF ═══════════════════
function calcPPF(){
  const amt=parseFloat(document.getElementById('ppf-amount').value)||0;
  const years=parseInt(document.getElementById('ppf-years').value)||15;
  const rate=parseFloat(document.getElementById('ppf-rate').value)/100||0.071;
  let balance=0;
  for(let yr=0;yr<years;yr++){
    balance=(balance+amt)*(1+rate);
  }
  const invested=amt*years;
  document.getElementById('ppf-maturity').textContent=fmt(balance);
  document.getElementById('ppf-invested').textContent=fmt(invested);
  document.getElementById('ppf-interest').textContent=fmt(balance-invested);
  document.getElementById('ppf-result').classList.add('show');
}

// ═══════════════════ HRA ═══════════════════
function calcHRA(){
  const basic=parseFloat(document.getElementById('hra-basic').value)||0;
  const received=parseFloat(document.getElementById('hra-received').value)||0;
  const rent=parseFloat(document.getElementById('hra-rent').value)||0;
  const metro=document.querySelector('input[name="hra-city"]:checked').value==='metro';
  const a=received;
  const b=metro?basic*0.5:basic*0.4;
  const c=Math.max(0,rent-basic*0.1);
  const exempt=Math.min(a,b,c);
  document.getElementById('hra-exempt').textContent=fmt(exempt)+' exempt';
  document.getElementById('hra-taxable').textContent=fmt(Math.max(0,received-exempt));
  document.getElementById('hra-result').classList.add('show');
}

// ═══════════════════ NPS ═══════════════════
function calcNPS(){
  const age=parseFloat(document.getElementById('nps-age').value)||0;
  const monthly=parseFloat(document.getElementById('nps-monthly').value)||0;
  const ret=parseFloat(document.getElementById('nps-return').value)/100||0.1;
  const months=(60-age)*12;
  if(months<=0){return;}
  const monthlyRate=ret/12;
  const corpus=monthly*((Math.pow(1+monthlyRate,months)-1)/monthlyRate)*(1+monthlyRate);
  const invested=monthly*months;
  const annuityCorpus=corpus*0.4;
  const pension=(annuityCorpus*0.06)/12;
  document.getElementById('nps-corpus').textContent=fmt(corpus);
  document.getElementById('nps-invested').textContent=fmt(invested);
  document.getElementById('nps-gain').textContent=fmt(corpus-invested);
  document.getElementById('nps-pension').textContent=fmt(pension)+'/month';
  document.getElementById('nps-result').classList.add('show');
}

// ═══════════════════ RENT RECEIPT ═══════════════════
function genRentReceipt(){
  const tenant=document.getElementById('rr-tenant').value||'[Tenant Name]';
  const landlord=document.getElementById('rr-landlord').value||'[Landlord Name]';
  const rent=parseFloat(document.getElementById('rr-rent').value)||0;
  const period=document.getElementById('rr-period').value||'[Month, Year]';
  const address=document.getElementById('rr-address').value||'[Property Address]';
  const receipt=`RENT RECEIPT

Received with thanks from ${tenant} a sum of ${fmt(rent)} (Rupees ${rent.toLocaleString('en-IN')} only) towards rent for the period of ${period}, for the property located at ${address}.

Landlord Name: ${landlord}
Tenant Name: ${tenant}
Rent Amount: ${fmt(rent)}
Period: ${period}
Property Address: ${address}

Signature of Landlord: _______________
Date: _______________

Note: Affix revenue stamp if cash rent exceeds ₹5,000.`;
  document.getElementById('rr-output').textContent=receipt;
  document.getElementById('rr-result').classList.add('show');
}

// ═══════════════════ CC vs LOAN ═══════════════════
function calcCCvL(){
  const amt=parseFloat(document.getElementById('ccvl-amount').value)||0;
  const months=parseFloat(document.getElementById('ccvl-months').value)||1;
  const ccRate=parseFloat(document.getElementById('ccvl-cc-rate').value)/100||0.15;
  const plRate=parseFloat(document.getElementById('ccvl-pl-rate').value)/100||0.13;
  function emiTotal(p,annualRate,n){
    const r=annualRate/12;
    const emi=p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    return emi*n;
  }
  const ccTotal=emiTotal(amt,ccRate,months);
  const plTotal=emiTotal(amt,plRate,months);
  const cheaper=ccTotal<plTotal?'Credit Card EMI':'Personal Loan';
  document.getElementById('ccvl-table').innerHTML=`
    <div class="result-row"><span>Credit Card EMI — Total Payable</span><span>${fmt(ccTotal)}</span></div>
    <div class="result-row"><span>Personal Loan — Total Payable</span><span>${fmt(plTotal)}</span></div>
    <div class="result-main" style="margin-top:8px">${cheaper} is cheaper by ${fmt(Math.abs(ccTotal-plTotal))}</div>
  `;
  document.getElementById('ccvl-result').classList.add('show');
}

// ═══════════════════ GRATUITY ═══════════════════
function calcGratuity(){
  const salary=parseFloat(document.getElementById('grat-salary').value)||0;
  const years=parseFloat(document.getElementById('grat-years').value)||0;
  const gratuity=(salary*15*years)/26;
  document.getElementById('grat-val').textContent=fmt(Math.min(gratuity,2000000));
  document.getElementById('grat-result').classList.add('show');
}

// ═══════════════════ EPF ═══════════════════
function calcEPF(){
  const age=parseFloat(document.getElementById('epf-age').value)||0;
  const retire=parseFloat(document.getElementById('epf-retire').value)||58;
  const salary=parseFloat(document.getElementById('epf-salary').value)||0;
  const startBalance=parseFloat(document.getElementById('epf-balance').value)||0;
  const months=(retire-age)*12;
  if(months<=0){return;}
  const monthlyContrib=salary*0.24; // 12% employee + 12% employer (approx, ignoring EPS split)
  const monthlyRate=0.0825/12;
  let balance=startBalance;
  for(let m=0;m<months;m++){
    balance=(balance+monthlyContrib)*(1+monthlyRate);
  }
  const totalContrib=monthlyContrib*months;
  document.getElementById('epf-maturity').textContent=fmt(balance);
  document.getElementById('epf-contrib').textContent=fmt(totalContrib);
  document.getElementById('epf-int').textContent=fmt(balance-totalContrib-startBalance);
  document.getElementById('epf-result').classList.add('show');
}

// ═══════════════════ COMPOUND INTEREST ═══════════════════
function calcCI(){
  const p=parseFloat(document.getElementById('ci-principal').value)||0;
  const r=parseFloat(document.getElementById('ci-rate').value)/100||0;
  const t=parseFloat(document.getElementById('ci-years').value)||0;
  const n=parseFloat(document.querySelector('input[name="ci-freq"]:checked').value)||1;
  const amount=p*Math.pow(1+r/n,n*t);
  document.getElementById('ci-final').textContent=fmt(amount);
  document.getElementById('ci-earned').textContent=fmt(amount-p);
  document.getElementById('ci-result').classList.add('show');
}

// ═══════════════════ SIMPLE INTEREST ═══════════════════
function calcSI(){
  const p=parseFloat(document.getElementById('si-principal').value)||0;
  const r=parseFloat(document.getElementById('si-rate').value)/100||0;
  const t=parseFloat(document.getElementById('si-years').value)||0;
  const interest=p*r*t;
  document.getElementById('si-final').textContent=fmt(p+interest);
  document.getElementById('si-interest').textContent=fmt(interest);
  document.getElementById('si-result').classList.add('show');
}

// ═══════════════════ STAMP DUTY (Maharashtra) ═══════════════════
function calcStampDuty(){
  const value=parseFloat(document.getElementById('sd-value').value)||0;
  const urban=document.querySelector('input[name="sd-area"]:checked').value==='urban';
  const female=document.querySelector('input[name="sd-gender"]:checked').value==='female';
  let stampRate=urban?0.06:0.04; // approx Maharashtra rates incl. metro cess
  if(female) stampRate-=0.01; // approx concession
  const stampDuty=value*stampRate;
  const regFee=Math.min(value*0.01,30000);
  document.getElementById('sd-duty').textContent=fmt(stampDuty);
  document.getElementById('sd-reg').textContent=fmt(regFee);
  document.getElementById('sd-total').textContent='Total: '+fmt(stampDuty+regFee);
  document.getElementById('sd-result').classList.add('show');
}

// ═══════════════════ RULE OF 72 ═══════════════════
function calcRule72(){
  const rate=parseFloat(document.getElementById('r72-rate').value)||0;
  if(rate<=0){return;}
  const years=72/rate;
  document.getElementById('r72-years').textContent=years.toFixed(1)+' years to double';
  document.getElementById('r72-result').classList.add('show');
}

// ═══════════════════ FLAT VS REDUCING RATE EMI ═══════════════════
function calcFlatVsReducing(){
  const p=parseFloat(document.getElementById('fvr-amount').value)||0;
  const flatRate=parseFloat(document.getElementById('fvr-rate').value)/100||0;
  const n=parseFloat(document.getElementById('fvr-months').value)||1;
  const years=n/12;
  const flatInterest=p*flatRate*years;
  const flatEMI=(p+flatInterest)/n;
  const flatTotal=flatEMI*n;
  const reducingMonthlyRate=flatRate/12;
  const reducingEMI=p*reducingMonthlyRate*Math.pow(1+reducingMonthlyRate,n)/(Math.pow(1+reducingMonthlyRate,n)-1);
  const reducingTotal=reducingEMI*n;
  document.getElementById('fvr-table').innerHTML=`
    <div class="result-row"><span>Flat Rate EMI</span><span>${fmt(flatEMI)}/mo</span></div>
    <div class="result-row"><span>Flat Rate Total Payable</span><span>${fmt(flatTotal)}</span></div>
    <div class="result-row"><span>Reducing Rate EMI</span><span>${fmt(reducingEMI)}/mo</span></div>
    <div class="result-row"><span>Reducing Rate Total Payable</span><span>${fmt(reducingTotal)}</span></div>
    <div class="result-main" style="margin-top:8px">Flat rate costs ${fmt(flatTotal-reducingTotal)} more — effective rate is nearly double the stated rate</div>
  `;
  document.getElementById('fvr-result').classList.add('show');
}

// ═══════════════════ REVERSE EMI ═══════════════════
function calcReverseEMI(){
  const emi=parseFloat(document.getElementById('rev-emi').value)||0;
  const rate=parseFloat(document.getElementById('rev-rate').value)/100||0;
  const years=parseFloat(document.getElementById('rev-years').value)||0;
  const n=years*12;
  const r=rate/12;
  if(r<=0||n<=0){return;}
  const loanAmount=emi*(Math.pow(1+r,n)-1)/(r*Math.pow(1+r,n));
  document.getElementById('rev-amount').textContent=fmt(loanAmount)+' loan amount';
  document.getElementById('rev-total').textContent=fmt(emi*n);
  document.getElementById('rev-result').classList.add('show');
}

// ═══════════════════ ELECTRICITY BILL ═══════════════════
function calcElecBill(){
  const units=parseFloat(document.getElementById('eb-units').value)||0;
  const rate=parseFloat(document.getElementById('eb-rate').value)||0;
  const fixed=parseFloat(document.getElementById('eb-fixed').value)||0;
  const total=units*rate+fixed;
  document.getElementById('eb-total').textContent=fmt(total);
  document.getElementById('eb-result').classList.add('show');
}

// ═══════════════════ CURRENCY CONVERTER ═══════════════════
function calcCurrency(){
  const amt=parseFloat(document.getElementById('cur-amount').value)||0;
  const rate=parseFloat(document.getElementById('cur-rate').value)||0;
  document.getElementById('cur-output').textContent=fmt(amt*rate);
  document.getElementById('cur-result').classList.add('show');
}

// ═══════════════════ DAYS BETWEEN DATES ═══════════════════
function calcDaysBetween(){
  const start=new Date(document.getElementById('dbd-start').value);
  const end=new Date(document.getElementById('dbd-end').value);
  if(isNaN(start)||isNaN(end)){return;}
  const days=Math.round((end-start)/(1000*60*60*24));
  document.getElementById('dbd-days').textContent=days+' days';
  document.getElementById('dbd-weeks').textContent=(days/7).toFixed(1)+' weeks';
  document.getElementById('dbd-months').textContent=(days/30.44).toFixed(1)+' months';
  document.getElementById('dbd-result').classList.add('show');
}

// ═══════════════════ DISCOUNT STACK ═══════════════════
function calcDiscountStack(){
  const price=parseFloat(document.getElementById('ds-price').value)||0;
  const d1=parseFloat(document.getElementById('ds-d1').value)||0;
  const d2=parseFloat(document.getElementById('ds-d2').value)||0;
  const d3=parseFloat(document.getElementById('ds-d3').value)||0;
  let final=price*(1-d1/100)*(1-d2/100)*(1-d3/100);
  const saved=price-final;
  const effective=(saved/price*100)||0;
  document.getElementById('ds-final').textContent=fmt(final);
  document.getElementById('ds-saved').textContent=fmt(saved);
  document.getElementById('ds-effective').textContent=effective.toFixed(1)+'%';
  document.getElementById('ds-result').classList.add('show');
}

// ═══════════════════ GSTIN VALIDATOR ═══════════════════
function validateGSTIN(){
  const gstin=document.getElementById('gstin-input').value.toUpperCase().trim();
  const pattern=/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  const valid=pattern.test(gstin);
  document.getElementById('gstin-status').textContent=valid?'✅ Valid Format':'❌ Invalid Format';
  document.getElementById('gstin-state').textContent=valid?gstin.substring(0,2):'—';
  document.getElementById('gstin-pan').textContent=valid?gstin.substring(2,12):'—';
  document.getElementById('gstin-result').classList.add('show');
}

// ═══════════════════ BODY FAT % ═══════════════════
document.querySelectorAll('input[name="bf-gender"]').forEach(el=>{
  el.addEventListener('change',function(){
    const isFemale=this.value==='female';
    document.getElementById('bf-hip-label').style.display=isFemale?'block':'none';
    document.getElementById('bf-hip').style.display=isFemale?'block':'none';
  });
});
function calcBodyFat(){
  const female=document.querySelector('input[name="bf-gender"]:checked').value==='female';
  const height=parseFloat(document.getElementById('bf-height').value)||0;
  const neck=parseFloat(document.getElementById('bf-neck').value)||0;
  const waist=parseFloat(document.getElementById('bf-waist').value)||0;
  const hip=parseFloat(document.getElementById('bf-hip').value)||0;
  let bf;
  if(female){
    bf=163.205*Math.log10(waist+hip-neck)-97.684*Math.log10(height)-78.387;
  }else{
    bf=86.010*Math.log10(waist-neck)-70.041*Math.log10(height)+36.76;
  }
  bf=Math.max(0,bf);
  let category='Average';
  if(female){
    if(bf<21)category='Athletic';else if(bf<25)category='Fit';else if(bf<32)category='Average';else category='Above Average';
  }else{
    if(bf<14)category='Athletic';else if(bf<18)category='Fit';else if(bf<25)category='Average';else category='Above Average';
  }
  document.getElementById('bf-percent').textContent=bf.toFixed(1)+'%';
  document.getElementById('bf-category').textContent=category;
  document.getElementById('bf-result').classList.add('show');
}

// ═══════════════════ WATER INTAKE ═══════════════════
function calcWaterIntake(){
  const weight=parseFloat(document.getElementById('wi-weight').value)||0;
  const activity=parseFloat(document.querySelector('input[name="wi-activity"]:checked').value)||1;
  const liters=(weight*0.033*activity);
  document.getElementById('wi-liters').textContent=liters.toFixed(1)+' liters/day';
  document.getElementById('wi-glasses').textContent=Math.round(liters*1000/250)+' glasses';
  document.getElementById('wi-result').classList.add('show');
}

// ═══════════════════ TIP CALCULATOR ═══════════════════
function calcTip(){
  const bill=parseFloat(document.getElementById('tip-bill').value)||0;
  const pct=parseFloat(document.getElementById('tip-percent').value)||0;
  const people=parseFloat(document.getElementById('tip-people').value)||1;
  const tipAmt=bill*pct/100;
  const total=bill+tipAmt;
  document.getElementById('tip-total').textContent=fmt(total)+' total';
  document.getElementById('tip-amt').textContent=fmt(tipAmt);
  document.getElementById('tip-perperson').textContent=fmt(total/people);
  document.getElementById('tip-result').classList.add('show');
}

// ═══════════════════ LUMPSUM ═══════════════════
function calcLumpsum(){
  const p=parseFloat(document.getElementById('ls-amount').value)||0;
  const r=parseFloat(document.getElementById('ls-return').value)/100||0;
  const t=parseFloat(document.getElementById('ls-years').value)||0;
  const final=p*Math.pow(1+r,t);
  document.getElementById('ls-final').textContent=fmt(final);
  document.getElementById('ls-gain').textContent=fmt(final-p);
  document.getElementById('ls-result').classList.add('show');
}

// ═══════════════════ STEP-UP SIP ═══════════════════
function calcStepUpSIP(){
  const startAmt=parseFloat(document.getElementById('sup-amount').value)||0;
  const stepup=parseFloat(document.getElementById('sup-stepup').value)/100||0;
  const annualReturn=parseFloat(document.getElementById('sup-return').value)/100||0;
  const years=parseInt(document.getElementById('sup-years').value)||0;
  const monthlyRate=annualReturn/12;
  let corpus=0;
  let totalInvested=0;
  let currentSIP=startAmt;
  for(let yr=0;yr<years;yr++){
    for(let m=0;m<12;m++){
      corpus=(corpus+currentSIP)*(1+monthlyRate);
      totalInvested+=currentSIP;
    }
    currentSIP=currentSIP*(1+stepup);
  }
  document.getElementById('sup-final').textContent=fmt(corpus);
  document.getElementById('sup-invested').textContent=fmt(totalInvested);
  document.getElementById('sup-gain').textContent=fmt(corpus-totalInvested);
  document.getElementById('sup-result').classList.add('show');
}

// ═══════════════════ NET WORTH ═══════════════════
function calcNetWorth(){
  const assets=parseFloat(document.getElementById('nw-assets').value)||0;
  const liabilities=parseFloat(document.getElementById('nw-liabilities').value)||0;
  const netWorth=assets-liabilities;
  document.getElementById('nw-total').textContent=fmt(netWorth)+(netWorth<0?' (negative)':'');
  document.getElementById('nw-result').classList.add('show');
}

// ═══════════════════ FUEL COST ═══════════════════
function calcFuelCost(){
  const distance=parseFloat(document.getElementById('fc-distance').value)||0;
  const mileage=parseFloat(document.getElementById('fc-mileage').value)||1;
  const price=parseFloat(document.getElementById('fc-price').value)||0;
  const litres=distance/mileage;
  const total=litres*price;
  document.getElementById('fc-total').textContent=fmt(total);
  document.getElementById('fc-litres').textContent=litres.toFixed(2)+' litres';
  document.getElementById('fc-result').classList.add('show');
}

// ═══════════════════ TRAVEL BUDGET ═══════════════════
function calcTravelBudget(){
  const people=parseFloat(document.getElementById('tb-people').value)||1;
  const days=parseFloat(document.getElementById('tb-days').value)||0;
  const hotel=parseFloat(document.getElementById('tb-hotel').value)||0;
  const food=parseFloat(document.getElementById('tb-food').value)||0;
  const transport=parseFloat(document.getElementById('tb-transport').value)||0;
  const hotelTotal=hotel*days; // assume hotel cost is per room, not per person
  const foodTotal=food*days*people;
  const total=hotelTotal+foodTotal+transport;
  document.getElementById('tb-total').textContent=fmt(total)+' total';
  document.getElementById('tb-perperson').textContent=fmt(total/people);
  document.getElementById('tb-result').classList.add('show');
}

// ═══════════════════ HELPERS: FILE SIZE ═══════════════════
function fmtBytes(bytes){
  if(bytes<1024) return bytes+' B';
  if(bytes<1024*1024) return (bytes/1024).toFixed(1)+' KB';
  return (bytes/(1024*1024)).toFixed(2)+' MB';
}

// ═══════════════════ PDF MERGE ═══════════════════
let pmFiles=[];
$id('pm-input').addEventListener('change',function(e){
  pmFiles=pmFiles.concat(Array.from(e.target.files));
  renderPMList();
  this.value='';
});
function renderPMList(){
  const list=document.getElementById('pm-list');
  list.innerHTML=pmFiles.map((f,i)=>`<li><span>📑 ${f.name} (${fmtBytes(f.size)})</span><button onclick="removePMFile(${i})">✕</button></li>`).join('');
  document.getElementById('pm-btn').disabled=pmFiles.length<2;
}
function removePMFile(i){ pmFiles.splice(i,1); renderPMList(); }
async function mergePDFs(){
  const statusEl=document.getElementById('pm-status');
  const dlBtn=document.getElementById('pm-download');
  statusEl.textContent='Merging '+pmFiles.length+' PDFs...';
  dlBtn.style.display='none';
  show('pm-result');
  try{
    const {PDFDocument}=PDFLib;
    const merged=await PDFDocument.create();
    for(const file of pmFiles){
      const bytes=await file.arrayBuffer();
      const src=await PDFDocument.load(bytes);
      const pages=await merged.copyPages(src,src.getPageIndices());
      pages.forEach(p=>merged.addPage(p));
    }
    const mergedBytes=await merged.save();
    const blob=new Blob([mergedBytes],{type:'application/pdf'});
    const url=URL.createObjectURL(blob);
    dlBtn.href=url;
    dlBtn.download='merged.pdf';
    dlBtn.style.display='block';
    statusEl.textContent='✅ Merged '+pmFiles.length+' PDFs successfully. Total pages: '+merged.getPageCount();
  }catch(e){
    statusEl.textContent='❌ Could not merge PDFs. Make sure all files are valid, non-password-protected PDFs.';
  }
}

// ═══════════════════ PDF SPLIT ═══════════════════
let psFile=null;
document.getElementById('ps-input').addEventListener('change',function(e){
  psFile=e.target.files[0]||null;
  document.getElementById('ps-fileinfo').textContent=psFile?`Selected: ${psFile.name} (${fmtBytes(psFile.size)})`:'';
  document.getElementById('ps-btn').disabled=!psFile;
});
function parsePageRange(rangeStr,maxPages){
  const pages=new Set();
  rangeStr.split(',').forEach(part=>{
    part=part.trim();
    if(part.includes('-')){
      const [a,b]=part.split('-').map(n=>parseInt(n.trim(),10));
      if(!isNaN(a)&&!isNaN(b)){
        for(let i=Math.max(1,a);i<=Math.min(maxPages,b);i++) pages.add(i-1);
      }
    }else{
      const n=parseInt(part,10);
      if(!isNaN(n)&&n>=1&&n<=maxPages) pages.add(n-1);
    }
  });
  return Array.from(pages).sort((a,b)=>a-b);
}
async function splitPDF(){
  const statusEl=document.getElementById('ps-status');
  const dlBtn=document.getElementById('ps-download');
  const rangeStr=document.getElementById('ps-range').value.trim();
  dlBtn.style.display='none';
  show('ps-result');
  if(!psFile||!rangeStr){ statusEl.textContent='Please choose a file and enter a page range.'; return; }
  try{
    const {PDFDocument}=PDFLib;
    const bytes=await psFile.arrayBuffer();
    const src=await PDFDocument.load(bytes);
    const total=src.getPageCount();
    const indices=parsePageRange(rangeStr,total);
    if(indices.length===0){ statusEl.textContent=`No valid pages found in range. This PDF has ${total} pages.`; return; }
    const out=await PDFDocument.create();
    const pages=await out.copyPages(src,indices);
    pages.forEach(p=>out.addPage(p));
    const outBytes=await out.save();
    const blob=new Blob([outBytes],{type:'application/pdf'});
    const url=URL.createObjectURL(blob);
    dlBtn.href=url;
    dlBtn.download='extracted.pdf';
    dlBtn.style.display='block';
    statusEl.textContent=`✅ Extracted ${indices.length} page(s) from a ${total}-page PDF.`;
  }catch(e){
    statusEl.textContent='❌ Could not process this PDF. Make sure it is a valid, non-password-protected file.';
  }
}

// ═══════════════════ IMAGE TO PDF ═══════════════════
let i2pFiles=[];
document.getElementById('i2p-input').addEventListener('change',function(e){
  i2pFiles=i2pFiles.concat(Array.from(e.target.files));
  renderI2PList();
  this.value='';
});
function renderI2PList(){
  const list=document.getElementById('i2p-list');
  list.innerHTML=i2pFiles.map((f,i)=>`<li><span>🖼️ ${f.name} (${fmtBytes(f.size)})</span><button onclick="removeI2PFile(${i})">✕</button></li>`).join('');
  document.getElementById('i2p-btn').disabled=i2pFiles.length<1;
}
function removeI2PFile(i){ i2pFiles.splice(i,1); renderI2PList(); }
function loadImageAsDataURL(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=reject;
    reader.readAsDataURL(file);
  });
}
async function imagesToPDF(){
  const statusEl=document.getElementById('i2p-status');
  const dlBtn=document.getElementById('i2p-download');
  dlBtn.style.display='none';
  statusEl.textContent='Converting '+i2pFiles.length+' image(s) to PDF...';
  show('i2p-result');
  try{
    const {jsPDF}=window.jspdf;
    const doc=new jsPDF();
    for(let i=0;i<i2pFiles.length;i++){
      const dataUrl=await loadImageAsDataURL(i2pFiles[i]);
      const img=new Image();
      await new Promise(res=>{ img.onload=res; img.src=dataUrl; });
      const pageW=doc.internal.pageSize.getWidth();
      const pageH=doc.internal.pageSize.getHeight();
      const ratio=Math.min(pageW/img.width,pageH/img.height);
      const w=img.width*ratio, h=img.height*ratio;
      if(i>0) doc.addPage();
      doc.addImage(dataUrl,'JPEG',(pageW-w)/2,(pageH-h)/2,w,h);
    }
    const blob=doc.output('blob');
    const url=URL.createObjectURL(blob);
    dlBtn.href=url;
    dlBtn.download='images.pdf';
    dlBtn.style.display='block';
    statusEl.textContent=`✅ Converted ${i2pFiles.length} image(s) into a PDF.`;
  }catch(e){
    statusEl.textContent='❌ Could not convert images. Please try again with JPG/PNG files.';
  }
}

// ═══════════════════ PDF TO IMAGES ═══════════════════
let p2iFile=null;
document.getElementById('p2i-input').addEventListener('change',function(e){
  p2iFile=e.target.files[0]||null;
  document.getElementById('p2i-fileinfo').textContent=p2iFile?`Selected: ${p2iFile.name} (${fmtBytes(p2iFile.size)})`:'';
  document.getElementById('p2i-btn').disabled=!p2iFile;
});
async function pdfToImages(){
  const statusEl=document.getElementById('p2i-status');
  const thumbsEl=document.getElementById('p2i-thumbs');
  thumbsEl.innerHTML='';
  if(!p2iFile){ statusEl.textContent='Please choose a PDF file.'; show('p2i-result'); return; }
  statusEl.textContent='Rendering pages...';
  show('p2i-result');
  try{
    if(window['pdfjsLib']) pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.6.347/pdf.worker.min.js';
    const bytes=await p2iFile.arrayBuffer();
    const pdf=await pdfjsLib.getDocument({data:bytes}).promise;
    for(let i=1;i<=pdf.numPages;i++){
      const page=await pdf.getPage(i);
      const viewport=page.getViewport({scale:1.5});
      const canvas=document.createElement('canvas');
      canvas.width=viewport.width; canvas.height=viewport.height;
      const ctx=canvas.getContext('2d');
      await page.render({canvasContext:ctx,viewport}).promise;
      const dataUrl=canvas.toDataURL('image/png');
      const wrap=document.createElement('a');
      wrap.href=dataUrl;
      wrap.download=`page-${i}.png`;
      wrap.style.cssText='display:block;text-align:center;text-decoration:none;color:var(--muted);font-size:.8rem;';
      wrap.innerHTML=`<img src="${dataUrl}" style="width:90px;border:2px solid var(--border);border-radius:6px;display:block;margin-bottom:3px;"/>Page ${i} ⬇️`;
      thumbsEl.appendChild(wrap);
    }
    statusEl.textContent=`✅ Rendered ${pdf.numPages} page(s). Tap any thumbnail to download it as PNG.`;
  }catch(e){
    statusEl.textContent='❌ Could not render this PDF. Make sure it is a valid, non-password-protected file.';
  }
}

// ═══════════════════ KML VIEWER ═══════════════════
let kmlMapInstance=null;
document.getElementById('kml-input').addEventListener('change',function(e){
  const file=e.target.files[0];
  if(!file) return;
  document.getElementById('kml-fileinfo').textContent=`Selected: ${file.name} (${fmtBytes(file.size)})`;
  const statusEl=document.getElementById('kml-status');
  const mapEl=document.getElementById('kml-map');
  show('kml-result');
  statusEl.textContent='Loading KML...';
  const reader=new FileReader();
  reader.onload=function(evt){
    try{
      mapEl.style.display='block';
      if(kmlMapInstance){ kmlMapInstance.remove(); kmlMapInstance=null; }
      kmlMapInstance=L.map('kml-map');
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
        attribution:'&copy; OpenStreetMap contributors',maxZoom:19
      }).addTo(kmlMapInstance);
      const parser=new DOMParser();
      const kmlDoc=parser.parseFromString(evt.target.result,'text/xml');
      const kmlLayer=new L.KML(kmlDoc);
      kmlMapInstance.addLayer(kmlLayer);
      const bounds=kmlLayer.getBounds();
      if(bounds.isValid()){
        kmlMapInstance.fitBounds(bounds);
        statusEl.textContent='✅ KML loaded and rendered on the map below.';
      }else{
        kmlMapInstance.setView([20.5937,78.9629],5);
        statusEl.textContent='⚠️ KML loaded but no valid coordinates found to zoom to.';
      }
    }catch(err){
      statusEl.textContent='❌ Could not parse this KML file. Make sure it is a valid .kml (not .kmz) file.';
    }
  };
  reader.readAsText(file);
});

// ═══════════════════ MARKDOWN TO HTML (lightweight, no dependency) ═══════════════════
function convertMarkdown(){
  let md=document.getElementById('md-input').value;
  if(!md.trim()){ document.getElementById('md-output').textContent='Please paste some Markdown first.'; show('md-result'); return; }
  let html=md
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/^###### (.*)$/gm,'<h6>$1</h6>')
    .replace(/^##### (.*)$/gm,'<h5>$1</h5>')
    .replace(/^#### (.*)$/gm,'<h4>$1</h4>')
    .replace(/^### (.*)$/gm,'<h3>$1</h3>')
    .replace(/^## (.*)$/gm,'<h2>$1</h2>')
    .replace(/^# (.*)$/gm,'<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/`(.+?)`/g,'<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2">$1</a>')
    .replace(/^- (.*)$/gm,'<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g,m=>'<ul>\n'+m+'</ul>\n')
    .split('\n\n').map(p=>p.match(/^<(h\d|ul|li)/)?p:`<p>${p}</p>`).join('\n');
  document.getElementById('md-output').textContent=html;
  show('md-result');
}

// ═══════════════════ CSV TO JSON ═══════════════════
function convertCSVtoJSON(){
  const raw=document.getElementById('csv-input').value.trim();
  if(!raw){ document.getElementById('csv-output').textContent='Please paste some CSV data first.'; show('csv-result'); return; }
  try{
    const lines=raw.split(/\r?\n/).filter(l=>l.trim()!=='');
    const headers=lines[0].split(',').map(h=>h.trim());
    const result=lines.slice(1).map(line=>{
      const values=line.split(',').map(v=>v.trim());
      const obj={};
      headers.forEach((h,i)=>obj[h]=values[i]!==undefined?values[i]:'');
      return obj;
    });
    document.getElementById('csv-output').textContent=JSON.stringify(result,null,2);
  }catch(e){
    document.getElementById('csv-output').textContent='❌ Could not parse CSV. Make sure the first row contains column headers.';
  }
  show('csv-result');
}

// ═══════════════════ JSON FORMATTER ═══════════════════
function formatJSON(){
  const raw=document.getElementById('json-input').value.trim();
  if(!raw){ document.getElementById('json-output').textContent='Please paste some JSON first.'; show('json-result'); return; }
  try{
    const parsed=JSON.parse(raw);
    document.getElementById('json-output').textContent=JSON.stringify(parsed,null,2);
  }catch(e){
    document.getElementById('json-output').textContent='❌ Invalid JSON: '+e.message;
  }
  show('json-result');
}

// ═══════════════════ IMAGE COMPRESSOR ═══════════════════
let icFile=null;
document.getElementById('ic-input').addEventListener('change',function(e){
  icFile=e.target.files[0]||null;
  document.getElementById('ic-fileinfo').textContent=icFile?`Selected: ${icFile.name} (${fmtBytes(icFile.size)})`:'';
  document.getElementById('ic-btn').disabled=!icFile;
});
async function compressImage(){
  const statusEl=document.getElementById('ic-status');
  const dlBtn=document.getElementById('ic-download');
  dlBtn.style.display='none';
  if(!icFile){ statusEl.textContent='Please choose an image first.'; show('ic-result'); return; }
  const quality=parseFloat(document.getElementById('ic-quality').value)||0.7;
  statusEl.textContent='Compressing...';
  show('ic-result');
  try{
    const dataUrl=await loadImageAsDataURL(icFile);
    const img=new Image();
    await new Promise(res=>{ img.onload=res; img.src=dataUrl; });
    const canvas=document.createElement('canvas');
    canvas.width=img.width; canvas.height=img.height;
    canvas.getContext('2d').drawImage(img,0,0);
    canvas.toBlob(blob=>{
      const url=URL.createObjectURL(blob);
      dlBtn.href=url;
      dlBtn.download='compressed-'+icFile.name.replace(/\.[^.]+$/,'')+'.jpg';
      dlBtn.style.display='block';
      const savedPct=Math.max(0,((icFile.size-blob.size)/icFile.size)*100).toFixed(0);
      statusEl.textContent=`✅ Original: ${fmtBytes(icFile.size)} → Compressed: ${fmtBytes(blob.size)} (${savedPct}% smaller)`;
    },'image/jpeg',quality);
  }catch(e){
    statusEl.textContent='❌ Could not compress this image.';
  }
}

// ═══════════════════ IMAGE FORMAT CONVERTER ═══════════════════
let ifcFile=null;
document.getElementById('ifc-input').addEventListener('change',function(e){
  ifcFile=e.target.files[0]||null;
  document.getElementById('ifc-fileinfo').textContent=ifcFile?`Selected: ${ifcFile.name} (${fmtBytes(ifcFile.size)})`:'';
  document.getElementById('ifc-btn').disabled=!ifcFile;
});
async function convertImageFormat(){
  const statusEl=document.getElementById('ifc-status');
  const dlBtn=document.getElementById('ifc-download');
  dlBtn.style.display='none';
  if(!ifcFile){ statusEl.textContent='Please choose an image first.'; show('ifc-result'); return; }
  const targetType=document.querySelector('input[name="ifc-format"]:checked')?.value||'image/png';
  statusEl.textContent='Converting...';
  show('ifc-result');
  try{
    const dataUrl=await loadImageAsDataURL(ifcFile);
    const img=new Image();
    await new Promise(res=>{ img.onload=res; img.src=dataUrl; });
    const canvas=document.createElement('canvas');
    canvas.width=img.width; canvas.height=img.height;
    const ctx=canvas.getContext('2d');
    if(targetType==='image/jpeg'){ ctx.fillStyle='#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); }
    ctx.drawImage(img,0,0);
    const ext=targetType==='image/png'?'png':targetType==='image/webp'?'webp':'jpg';
    canvas.toBlob(blob=>{
      const url=URL.createObjectURL(blob);
      dlBtn.href=url;
      dlBtn.download='converted-'+ifcFile.name.replace(/\.[^.]+$/,'')+'.'+ext;
      dlBtn.style.display='block';
      statusEl.textContent=`✅ Converted to ${ext.toUpperCase()} (${fmtBytes(blob.size)})`;
    },targetType,0.92);
  }catch(e){
    statusEl.textContent='❌ Could not convert this image.';
  }
}

// ═══════════════════ BASE64 ENCODER/DECODER ═══════════════════
function runBase64(){
  const input=document.getElementById('b64-input').value;
  const mode=document.querySelector('input[name="b64-mode"]:checked')?.value||'encode';
  const outputEl=document.getElementById('b64-output');
  try{
    if(mode==='encode'){
      outputEl.textContent=btoa(unescape(encodeURIComponent(input)));
    }else{
      outputEl.textContent=decodeURIComponent(escape(atob(input.trim())));
    }
  }catch(e){
    outputEl.textContent='❌ Could not '+mode+'. Check your input — for decoding, it must be valid Base64.';
  }
  show('b64-result');
}

// ═══════════════════ TEXT TO SPEECH ═══════════════════
let ttsUtterance=null;
function speakText(){
  const text=document.getElementById('tts-input').value.trim();
  if(!text){ return; }
  if(!('speechSynthesis' in window)){ alert('Text-to-speech is not supported in this browser.'); return; }
  window.speechSynthesis.cancel();
  ttsUtterance=new SpeechSynthesisUtterance(text);
  ttsUtterance.rate=parseFloat(document.getElementById('tts-rate').value)||1;
  window.speechSynthesis.speak(ttsUtterance);
}
function stopSpeak(){
  if('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// ═══════════════════ SPEECH TO TEXT ═══════════════════
let recognition=null, isListening=false;
function toggleListen(){
  const btn=document.getElementById('stt-btn');
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){ alert('Speech recognition is not supported in this browser. Try Chrome.'); return; }
  if(isListening){
    recognition.stop();
    return;
  }
  recognition=new SpeechRecognition();
  recognition.continuous=true;
  recognition.interimResults=true;
  recognition.lang='en-IN';
  let finalText=document.getElementById('stt-output').value;
  recognition.onresult=function(e){
    let interim='';
    for(let i=e.resultIndex;i<e.results.length;i++){
      if(e.results[i].isFinal) finalText+=e.results[i][0].transcript+' ';
      else interim+=e.results[i][0].transcript;
    }
    document.getElementById('stt-output').value=finalText+interim;
  };
  recognition.onend=function(){
    isListening=false;
    btn.textContent='🎙️ START SPEAKING';
  };
  recognition.start();
  isListening=true;
  btn.textContent='⏹ STOP LISTENING';
}

// ═══════════════════ URL ENCODER/DECODER ═══════════════════
function runUrlEncode(){
  const input=document.getElementById('url-input').value;
  const mode=document.querySelector('input[name="url-mode"]:checked')?.value||'encode';
  const outputEl=document.getElementById('url-output');
  try{
    outputEl.textContent=mode==='encode'?encodeURIComponent(input):decodeURIComponent(input);
  }catch(e){
    outputEl.textContent='❌ Could not '+mode+'. Check that your input is valid.';
  }
  show('url-result');
}

// ═══════════════════ TEXT SUMMARIZER (extractive) ═══════════════════
function summarizeText(){
  const text=document.getElementById('sum-input').value.trim();
  const numLines=parseInt(document.querySelector('input[name="sum-len"]:checked')?.value||'3',10);
  const outputEl=document.getElementById('sum-output');
  if(!text){ outputEl.textContent='Please paste some text first.'; show('sum-result'); return; }

  const sentences=text.replace(/\n+/g,' ').match(/[^.!?]+[.!?]+/g)||[text];
  if(sentences.length<=numLines){ outputEl.textContent=text; show('sum-result'); return; }

  const stopwords=new Set(['the','is','a','an','and','or','but','of','to','in','on','for','with','at','by','it','this','that','as','are','was','were','be','been','has','have','had','will','would','can','could','should']);
  const wordFreq={};
  text.toLowerCase().split(/\W+/).forEach(w=>{
    if(w&&!stopwords.has(w)) wordFreq[w]=(wordFreq[w]||0)+1;
  });

  const scored=sentences.map((s,idx)=>{
    const words=s.toLowerCase().split(/\W+/).filter(Boolean);
    const score=words.reduce((sum,w)=>sum+(wordFreq[w]||0),0)/Math.max(words.length,1);
    return {sentence:s.trim(),score,idx};
  });

  const top=scored.sort((a,b)=>b.score-a.score).slice(0,numLines).sort((a,b)=>a.idx-b.idx);
  outputEl.textContent=top.map(s=>'• '+s.sentence).join('\n');
  show('sum-result');
}

// ═══════════════════ LOAN PREPAYMENT SAVINGS ═══════════════════
function calcPrepaymentSavings(){
  const principal=parseFloat(document.getElementById('lps-principal').value)||0;
  const rate=parseFloat(document.getElementById('lps-rate').value)||0;
  const tenureYears=parseFloat(document.getElementById('lps-tenure').value)||0;
  const extra=parseFloat(document.getElementById('lps-extra').value)||0;
  if(principal<=0||rate<=0||tenureYears<=0){ return; }

  const monthlyRate=rate/12/100;
  const n=tenureYears*12;
  const emi=principal*monthlyRate*Math.pow(1+monthlyRate,n)/(Math.pow(1+monthlyRate,n)-1);
  const totalOriginal=emi*n;

  // simulate with extra prepayment each month
  let balance=principal, months=0, totalPaidNew=0;
  const newEmi=emi+extra;
  while(balance>0&&months<1200){
    const interestPortion=balance*monthlyRate;
    let payment=Math.min(newEmi,balance+interestPortion);
    balance=balance+interestPortion-payment;
    totalPaidNew+=payment;
    months++;
    if(balance<1) break;
  }

  const interestOriginal=totalOriginal-principal;
  const interestNew=totalPaidNew-principal;
  const interestSaved=interestOriginal-interestNew;
  const tenureSavedMonths=n-months;

  document.getElementById('lps-saved').textContent=fmt(interestSaved)+' interest saved';
  document.getElementById('lps-origtenure').textContent=Math.floor(n/12)+'y '+(n%12)+'m';
  document.getElementById('lps-newtenure').textContent=Math.floor(months/12)+'y '+(months%12)+'m ('+Math.floor(tenureSavedMonths/12)+'y '+(tenureSavedMonths%12)+'m earlier)';
  document.getElementById('lps-interestsaved').textContent=fmt(interestSaved);
  document.getElementById('lps-result').classList.add('show');
}

// ═══════════════════ E-WAY BILL THRESHOLD CHECKER ═══════════════════
function checkEwayBill(){
  const value=parseFloat(document.getElementById('ewb-value').value)||0;
  const type=document.querySelector('input[name="ewb-type"]:checked')?.value||'intrastate';
  const outputEl=document.getElementById('ewb-output');
  if(value<=0){ outputEl.textContent='Please enter the consignment value.'; show('ewb-result'); return; }

  const threshold=50000;
  let msg;
  if(value>=threshold){
    msg=`✅ An e-Way Bill IS required.\nConsignment value (${fmt(value)}) is at or above the ₹50,000 threshold for ${type==='interstate'?'inter-state':'intra-state'} movement.`;
  }else{
    msg=`ℹ️ An e-Way Bill is generally NOT required.\nConsignment value (${fmt(value)}) is below the standard ₹50,000 threshold. Some states require it for specific goods even below this limit — verify if applicable.`;
  }
  outputEl.textContent=msg;
  show('ewb-result');
}

// ═══════════════════ RETIREMENT CORPUS CALCULATOR ═══════════════════
function calcRetirementCorpus(){
  const age=parseFloat(document.getElementById('rc-age').value)||0;
  const retireAge=parseFloat(document.getElementById('rc-retireage').value)||0;
  const expenses=parseFloat(document.getElementById('rc-expenses').value)||0;
  const inflation=parseFloat(document.getElementById('rc-inflation').value)||6;
  const postYears=parseFloat(document.getElementById('rc-postyears').value)||25;

  if(retireAge<=age||expenses<=0){ return; }

  const yearsToRetire=retireAge-age;
  const futureMonthlyExpense=expenses*Math.pow(1+inflation/100,yearsToRetire);
  const futureAnnualExpense=futureMonthlyExpense*12;
  // Using a simple safe withdrawal approach assuming corpus needs to last postYears at a real return roughly matching inflation
  const corpusNeeded=futureAnnualExpense*postYears*0.7; // 0.7 factor approximates corpus earning some return while drawing down

  document.getElementById('rc-corpus').textContent=fmt(corpusNeeded)+' corpus needed';
  document.getElementById('rc-futureexp').textContent=fmt(futureMonthlyExpense)+'/month at age '+retireAge;
  document.getElementById('rc-result').classList.add('show');
}

// ═══════════════════ SALARY HIKE CALCULATOR ═══════════════════
document.querySelectorAll('input[name="sh-mode"]').forEach(r=>{
  r.addEventListener('change',function(){
    document.getElementById('sh-inputlabel').textContent=this.value==='pct'?'Hike Percentage (%)':'New Annual CTC (₹)';
    document.getElementById('sh-value').placeholder=this.value==='pct'?'e.g. 20':'e.g. 960000';
  });
});
function calcSalaryHike(){
  const current=parseFloat(document.getElementById('sh-current').value)||0;
  const mode=document.querySelector('input[name="sh-mode"]:checked')?.value||'pct';
  const value=parseFloat(document.getElementById('sh-value').value)||0;
  if(current<=0||value<=0){ return; }

  let newCtc,pct;
  if(mode==='pct'){
    pct=value;
    newCtc=current*(1+pct/100);
  }else{
    newCtc=value;
    pct=((newCtc-current)/current)*100;
  }
  const monthlyIncrease=(newCtc-current)/12;

  document.getElementById('sh-newctc').textContent=fmt(newCtc)+' new CTC';
  document.getElementById('sh-pct').textContent=pct.toFixed(1)+'%';
  document.getElementById('sh-monthly').textContent='~'+fmt(monthlyIncrease)+'/month (before tax)';
  document.getElementById('sh-result').classList.add('show');
}

// ═══════════════════ PAGE COUNT & READING TIME ═══════════════════
function estimatePages(){
  const text=document.getElementById('pc-input').value.trim();
  if(!text){ return; }
  const words=text.split(/\s+/).filter(Boolean).length;
  const wordsPerPage=500; // typical A4, single-spaced, 12pt
  const pages=Math.max(1,Math.ceil(words/wordsPerPage));
  const readingWPM=200;
  const speakingWPM=130;
  const readMinutes=words/readingWPM;
  const speakMinutes=words/speakingWPM;

  document.getElementById('pc-words').textContent=words.toLocaleString('en-IN');
  document.getElementById('pc-pages').textContent=pages+' page'+(pages>1?'s':'');
  document.getElementById('pc-readtime').textContent=readMinutes<1?Math.round(readMinutes*60)+' sec':readMinutes.toFixed(1)+' min';
  document.getElementById('pc-speaktime').textContent=speakMinutes<1?Math.round(speakMinutes*60)+' sec':speakMinutes.toFixed(1)+' min';
  document.getElementById('pc-result').classList.add('show');
}

// ═══════════════════ 30 NEW TOOLS ═══════════════════

// Take-Home Salary
function calcTakeHome(){
  const ctc=parseFloat(document.getElementById('ths-ctc').value)||0;
  const basicPct=parseFloat(document.getElementById('ths-basic').value)||40;
  if(!ctc)return;
  const basic=ctc*basicPct/100;
  const pf=basic*0.12;
  const annualInHand=ctc-pf;
  document.getElementById('ths-monthly').textContent='Approx Monthly In-Hand: '+fmt(annualInHand/12);
  document.getElementById('ths-pf').textContent=fmt(pf);
  document.getElementById('ths-annual').textContent=fmt(annualInHand);
  show('ths-result');
}

// Car Loan EMI
function calcCarLoan(){
  const price=parseFloat(document.getElementById('car-price').value)||0;
  const down=parseFloat(document.getElementById('car-down').value)||0;
  const r=parseFloat(document.getElementById('car-rate').value)/12/100;
  const n=parseInt(document.getElementById('car-tenure').value)||0;
  const loan=price-down;
  if(!loan||!r||!n)return;
  const emi=loan*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  document.getElementById('car-emi').textContent='Monthly EMI: '+fmt(emi);
  document.getElementById('car-loanamt').textContent=fmt(loan);
  document.getElementById('car-int').textContent=fmt(emi*n-loan);
  show('car-result');
}

// Profit Margin
function calcProfitMargin(){
  const cost=parseFloat(document.getElementById('pm-cost').value)||0;
  const sell=parseFloat(document.getElementById('pm-sell').value)||0;
  if(!cost||!sell)return;
  const profit=sell-cost;
  document.getElementById('pm-profit').textContent='Profit: '+fmt(profit);
  document.getElementById('pm-marginpct').textContent=(profit/sell*100).toFixed(2)+'%';
  document.getElementById('pm-markup').textContent=(profit/cost*100).toFixed(2)+'%';
  show('pm-result');
}

// Break-Even
function calcBreakEven(){
  const fixed=parseFloat(document.getElementById('be-fixed').value)||0;
  const price=parseFloat(document.getElementById('be-price').value)||0;
  const vc=parseFloat(document.getElementById('be-var').value)||0;
  const contrib=price-vc;
  if(!fixed||contrib<=0)return;
  const units=Math.ceil(fixed/contrib);
  document.getElementById('be-units').textContent='Break-Even: '+units.toLocaleString('en-IN')+' units';
  document.getElementById('be-revenue').textContent=fmt(units*price);
  show('be-result');
}

// Average
function calcAverage(){
  const raw=document.getElementById('avg-input').value;
  const nums=raw.split(/[\s,]+/).map(parseFloat).filter(n=>!isNaN(n));
  if(!nums.length)return;
  const sum=nums.reduce((a,b)=>a+b,0);
  document.getElementById('avg-mean').textContent='Average: '+(sum/nums.length).toFixed(2);
  document.getElementById('avg-sum').textContent=sum.toFixed(2);
  document.getElementById('avg-minmax').textContent=Math.min(...nums)+' / '+Math.max(...nums);
  document.getElementById('avg-count').textContent=nums.length;
  show('avg-result');
}

// Loan Comparison
function calcLoanCompare(){
  const amt=parseFloat(document.getElementById('lc-amt').value)||0;
  function emiCalc(rate,ten){
    const r=rate/12/100,n=ten;
    if(!amt||!r||!n)return null;
    const emi=amt*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    return {emi, total:emi*n};
  }
  const a=emiCalc(parseFloat(document.getElementById('lc-rateA').value), parseInt(document.getElementById('lc-tenA').value));
  const b=emiCalc(parseFloat(document.getElementById('lc-rateB').value), parseInt(document.getElementById('lc-tenB').value));
  if(!a||!b)return;
  document.getElementById('lc-a').textContent=fmt(a.emi)+' / '+fmt(a.total-amt);
  document.getElementById('lc-b').textContent=fmt(b.emi)+' / '+fmt(b.total-amt);
  document.getElementById('lc-verdict').textContent=(a.total<b.total?'Loan A':'Loan B')+' costs less overall';
  show('lc-result');
}

// BMR
function calcBMR(){
  const gender=document.querySelector('input[name="bmr-gender"]:checked').value;
  const w=parseFloat(document.getElementById('bmr-weight').value)||0;
  const h=parseFloat(document.getElementById('bmr-height').value)||0;
  const age=parseFloat(document.getElementById('bmr-age').value)||0;
  if(!w||!h||!age)return;
  const bmr=gender==='m' ? (10*w+6.25*h-5*age+5) : (10*w+6.25*h-5*age-161);
  document.getElementById('bmr-value').textContent='BMR: '+Math.round(bmr)+' kcal/day';
  show('bmr-result');
}

// Pregnancy Due Date
function calcDueDate(){
  const lmp=document.getElementById('preg-lmp').value;
  if(!lmp)return;
  const due=new Date(lmp);
  due.setDate(due.getDate()+280);
  document.getElementById('preg-date').textContent='Estimated Due Date: '+due.toDateString();
  show('preg-result');
}

// Sleep Cycle
function calcSleepCycle(){
  const mode=document.querySelector('input[name="sleep-mode"]:checked').value;
  const out=document.getElementById('sleep-out');
  if(mode==='wake'){
    const t=document.getElementById('sleep-time').value;
    if(!t)return;
    const [h,m]=t.split(':').map(Number);
    const wake=new Date(); wake.setHours(h,m,0,0);
    let times=[];
    for(let cycles=6; cycles>=4; cycles--){
      const bed=new Date(wake.getTime()-cycles*90*60000-15*60000);
      times.push(bed.toTimeString().slice(0,5)+' ('+cycles+' cycles)');
    }
    out.textContent='Go to bed at: '+times.join(' or ');
  } else {
    const now=new Date();
    let times=[];
    for(let cycles=6; cycles>=4; cycles--){
      const wake=new Date(now.getTime()+cycles*90*60000+15*60000);
      times.push(wake.toTimeString().slice(0,5)+' ('+cycles+' cycles)');
    }
    out.textContent='Wake up at: '+times.join(' or ');
  }
  show('sleep-result');
}

// Typing Speed Test
let tsStartTime=null, tsTimer=null;
function startTypingTest(){
  const input=document.getElementById('ts-input');
  const btn=document.getElementById('ts-startbtn');
  input.value=''; input.disabled=false; input.focus();
  btn.disabled=true; btn.textContent='TYPING...';
  tsStartTime=Date.now();
  tsTimer=setTimeout(()=>finishTypingTest(),30000);
}
function finishTypingTest(){
  const input=document.getElementById('ts-input');
  const sample=document.getElementById('ts-sample').textContent;
  input.disabled=true;
  const btn=document.getElementById('ts-startbtn');
  btn.disabled=false; btn.textContent='START (30s)';
  const typed=input.value;
  const words=typed.trim()?typed.trim().split(/\s+/).length:0;
  const wpm=Math.round(words/(30/60));
  let correct=0;
  for(let i=0;i<Math.min(typed.length,sample.length);i++) if(typed[i]===sample[i]) correct++;
  const acc=typed.length? Math.round(correct/typed.length*100) : 0;
  document.getElementById('ts-wpm').textContent='Speed: '+wpm+' WPM';
  document.getElementById('ts-acc').textContent=acc+'%';
  show('ts-result');
}

// Random Number Generator
function genRandomNumber(){
  const min=parseInt(document.getElementById('rng-min').value)||0;
  const max=parseInt(document.getElementById('rng-max').value)||100;
  const val=Math.floor(Math.random()*(max-min+1))+min;
  document.getElementById('rng-value').textContent='Result: '+val;
  show('rng-result');
}

// Dice Roller
function rollDice(){
  const count=Math.min(6,Math.max(1,parseInt(document.getElementById('dice-count').value)||1));
  const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
  let rolls=[];
  for(let i=0;i<count;i++) rolls.push(faces[Math.floor(Math.random()*6)]);
  document.getElementById('dice-out').textContent=rolls.join(' ');
  show('dice-result');
}

// Coin Flip
function flipCoin(){
  document.getElementById('coin-out').textContent=Math.random()<0.5?'🪙 HEADS':'🪙 TAILS';
  show('coin-result');
}

// Number to Words (Indian system)
function calcNumberToWords(){
  const num=parseInt(document.getElementById('ntw-num').value);
  if(isNaN(num))return;
  const ones=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  const tens=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  function twoDigit(n){ if(n<20) return ones[n]; return tens[Math.floor(n/10)]+(n%10?' '+ones[n%10]:''); }
  function threeDigit(n){ let s=''; if(n>=100){ s+=ones[Math.floor(n/100)]+' Hundred '; n%=100; } s+=twoDigit(n); return s.trim(); }
  function convert(n){
    if(n===0) return 'Zero';
    let neg = n<0; n=Math.abs(n);
    let crore=Math.floor(n/10000000); n%=10000000;
    let lakh=Math.floor(n/100000); n%=100000;
    let thousand=Math.floor(n/1000); n%=1000;
    let rest=n;
    let parts=[];
    if(crore) parts.push(threeDigit(crore)+' Crore');
    if(lakh) parts.push(threeDigit(lakh)+' Lakh');
    if(thousand) parts.push(threeDigit(thousand)+' Thousand');
    if(rest) parts.push(threeDigit(rest));
    return (neg?'Minus ':'')+parts.join(' ').trim();
  }
  document.getElementById('ntw-out').textContent=convert(num);
  show('ntw-result');
}

// Roman Numeral
function calcRoman(){
  let num=parseInt(document.getElementById('rn-num').value);
  if(!num||num<1||num>3999){ document.getElementById('rn-out').textContent='Enter a number 1-3999'; show('rn-result'); return; }
  const vals=[1000,900,500,400,100,90,50,40,10,9,5,4,1];
  const syms=['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];
  let out='';
  for(let i=0;i<vals.length;i++){ while(num>=vals[i]){ out+=syms[i]; num-=vals[i]; } }
  document.getElementById('rn-out').textContent=out;
  show('rn-result');
}

// Binary/Hex/Decimal
function calcBaseConvert(){
  const val=document.getElementById('base-val').value.trim();
  const from=parseInt(document.getElementById('base-from').value);
  const dec=parseInt(val, from);
  if(isNaN(dec)) return;
  document.getElementById('base-dec').textContent=dec;
  document.getElementById('base-bin').textContent=dec.toString(2);
  document.getElementById('base-hex').textContent=dec.toString(16).toUpperCase();
  show('base-result');
}

// Palindrome
function checkPalindrome(){
  const t=document.getElementById('pal-text').value.toLowerCase().replace(/[^a-z0-9]/g,'');
  const rev=t.split('').reverse().join('');
  document.getElementById('pal-out').textContent = t && t===rev ? '✅ It is a palindrome!' : '❌ Not a palindrome';
  show('pal-result');
}

// Text Diff
function calcTextDiff(){
  const a=document.getElementById('diff-a').value.split('\n');
  const b=document.getElementById('diff-b').value.split('\n');
  const max=Math.max(a.length,b.length);
  let out=[];
  let same=0;
  for(let i=0;i<max;i++){
    const la=a[i]||'', lb=b[i]||'';
    if(la===lb){ same++; out.push('  '+la); }
    else { out.push('- '+la); out.push('+ '+lb); }
  }
  document.getElementById('diff-out').textContent=`${same}/${max} lines identical\n\n`+out.join('\n');
  show('diff-result');
}

// Character Frequency
function calcCharFreq(){
  const t=document.getElementById('cf-text').value.toLowerCase().replace(/[^a-z]/g,'');
  const freq={};
  for(const c of t) freq[c]=(freq[c]||0)+1;
  const sorted=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,10);
  document.getElementById('cf-out').textContent = sorted.map(([c,n])=>`${c}: ${n}`).join('\n') || 'No letters found';
  show('cf-result');
}

// Random Quote
const quoteList=[
  ['"The way to get started is to quit talking and begin doing."','Walt Disney'],
  ['"Success usually comes to those who are too busy to be looking for it."','Henry David Thoreau'],
  ['"Don\'t watch the clock; do what it does. Keep going."','Sam Levenson'],
  ['"The future belongs to those who believe in the beauty of their dreams."','Eleanor Roosevelt'],
  ['"Opportunities don\'t happen, you create them."','Chris Grosser'],
  ['"It always seems impossible until it\'s done."','Nelson Mandela'],
  ['"Quality means doing it right when no one is looking."','Henry Ford'],
  ['"Small daily improvements lead to staggering long-term results."','Robin Sharma']
];
function genQuote(){
  const q=quoteList[Math.floor(Math.random()*quoteList.length)];
  document.getElementById('quote-out').textContent=q[0]+'\n— '+q[1];
  show('quote-result');
}

// Invoice Number Generator
function genInvoiceNumbers(){
  const prefix=document.getElementById('inv-prefix').value||'INV';
  const start=parseInt(document.getElementById('inv-start').value)||1;
  const count=Math.min(50,parseInt(document.getElementById('inv-count').value)||1);
  const year=new Date().getFullYear();
  let out=[];
  for(let i=0;i<count;i++) out.push(`${prefix}-${year}-${String(start+i).padStart(4,'0')}`);
  document.getElementById('inv-out').textContent=out.join('\n');
  show('inv-result');
}

// Hashtag Generator
function genHashtags(){
  const topics=document.getElementById('ht-topic').value.split(',').map(t=>t.trim()).filter(Boolean);
  if(!topics.length)return;
  const extras=['daily','life','India','trending','love','instagood','explore'];
  let tags=topics.map(t=>'#'+t.replace(/\s+/g,''));
  topics.forEach(t=> extras.forEach(e=> tags.push('#'+t.replace(/\s+/g,'')+e.charAt(0).toUpperCase()+e.slice(1))));
  document.getElementById('ht-out').textContent=tags.slice(0,20).join(' ');
  show('ht-result');
}

// Time Zone Converter
function calcTimeZone(){
  const t=document.getElementById('tz-time').value;
  if(!t)return;
  const [h,m]=t.split(':').map(Number);
  const base=new Date(); base.setHours(h,m,0,0);
  function offset(hrs){ const d=new Date(base.getTime()+hrs*3600000); return d.toTimeString().slice(0,5); }
  document.getElementById('tz-ny').textContent=offset(-10.5);
  document.getElementById('tz-ldn').textContent=offset(-5.5);
  document.getElementById('tz-dxb').textContent=offset(-1.5);
  document.getElementById('tz-sgp').textContent=offset(2.5);
  document.getElementById('tz-tyo').textContent=offset(3.5);
  show('tz-result');
}

// Running Pace
function calcPace(){
  const dist=parseFloat(document.getElementById('pace-dist').value)||0;
  const time=parseFloat(document.getElementById('pace-time').value)||0;
  if(!dist||!time)return;
  const paceMin=time/dist;
  const min=Math.floor(paceMin), sec=Math.round((paceMin-min)*60);
  document.getElementById('pace-out').textContent=`Pace: ${min}:${String(sec).padStart(2,'0')} min/km`;
  show('pace-result');
}

// Body Surface Area
function calcBSA(){
  const h=parseFloat(document.getElementById('bsa-h').value)||0;
  const w=parseFloat(document.getElementById('bsa-w').value)||0;
  if(!h||!w)return;
  const bsa=Math.sqrt((h*w)/3600);
  document.getElementById('bsa-out').textContent='BSA: '+bsa.toFixed(2)+' m²';
  show('bsa-result');
}

// LTV
function calcLTV(){
  const prop=parseFloat(document.getElementById('ltv-prop').value)||0;
  const loan=parseFloat(document.getElementById('ltv-loan').value)||0;
  if(!prop||!loan)return;
  document.getElementById('ltv-out').textContent='LTV: '+(loan/prop*100).toFixed(1)+'%';
  show('ltv-result');
}

// Rent vs Buy
function calcRentVsBuy(){
  const rent=parseFloat(document.getElementById('rvb-rent').value)||0;
  const price=parseFloat(document.getElementById('rvb-price').value)||0;
  const rate=parseFloat(document.getElementById('rvb-rate').value)||0;
  if(!rent||!price||!rate)return;
  const rentTotal=rent*12*5;
  const r=rate/12/100, n=240; // assume 20yr loan tenure for EMI calc
  const emi=price*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  const emiTotal=emi*60;
  document.getElementById('rvb-rentTotal').textContent=fmt(rentTotal);
  document.getElementById('rvb-emiTotal').textContent=fmt(emiTotal);
  document.getElementById('rvb-verdict').textContent=(rentTotal<emiTotal?'Renting':'Buying')+' costs less over 5 years (excl. equity built)';
  show('rvb-result');
}

// Credit Card Interest
function calcCCInterest(){
  const amt=parseFloat(document.getElementById('cci-amt').value)||0;
  const rate=parseFloat(document.getElementById('cci-rate').value)||0;
  if(!amt||!rate)return;
  document.getElementById('cci-monthly').textContent='Monthly Interest: '+fmt(amt*rate/100);
  document.getElementById('cci-annual').textContent=(rate*12).toFixed(1)+'% p.a.';
  show('cci-result');
}

// Social Caption Length
function checkCaptionLength(){
  const len=document.getElementById('cap-text').value.length;
  function fitTxt(limit){ return len+' / '+limit+(len>limit?' ⚠️ over limit':' ✅'); }
  document.getElementById('cap-x').textContent=fitTxt(280);
  document.getElementById('cap-ig').textContent=fitTxt(2200);
  document.getElementById('cap-wa').textContent=fitTxt(139);
  show('cap-result');
}

// Acronym Maker
function genAcronym(){
  const phrase=document.getElementById('acr-text').value;
  const acronym=phrase.split(/\s+/).filter(Boolean).map(w=>w[0].toUpperCase()).join('');
  document.getElementById('acr-out').textContent=acronym||'Enter a phrase';
  show('acr-result');
}

