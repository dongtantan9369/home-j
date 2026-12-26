// 2026-12-24 입주자모집공고문 원문 기준. 단위: 분양가 만원, 확장비 원
const FL=['2층','3층','4층','5층','6~10층','11~20층','21층 이상'];
const T={
'59A':{m:59.98,g:55,s:70,x:25252000,p:[230000,233690,237380,241070,244760]},
'59B':{m:59.99,g:68,s:86,x:22059000,p:[227350,231040,234720,238410,242100,245780]},
'80A':{m:80.72,g:3,s:2,x:31567000,p:[301780,306680,311570,316460,321360]},
'80B':{m:80.62,g:9,s:9,x:27301000,p:[299680,304590,309510,314420,319330]},
'84A':{m:84.98,g:231,s:281,x:33196000,p:[316040,321160,326290,331410,336540,341660,346790]},
'84B':{m:84.99,g:368,s:453,x:27746000,p:[316570,321760,326950,332140,337330,342520,347710]},
'84C':{m:84.96,g:13,s:12,x:29041000,p:[319140,324310,329490,334670,339840,345020]},
'99A':{m:99.98,g:71,s:10,x:32764000,p:[364640,370680,376720,382770,388810,394850,400900]},
'114A':{m:114.92,g:8,s:0,x:37513000,p:[416080,422970,429870]},
'114B':{m:114.97,g:26,s:5,x:36292000,p:[418400,425420,432430,439440,446450,453460]},
'114C':{m:114.98,g:4,s:0,x:35804000,p:[416130,423110]},
'130A':{m:130.96,g:10,s:2,x:38461000,p:[465070,472900,480780]},
'130C':{m:130.89,g:5,s:0,x:33290000,p:[464990,472820]}
};
// 예치금(만원): [85㎡ 이하, 102㎡ 이하, 135㎡ 이하]
const DEP={seoul:[300,600,1000],incheon:[250,400,700],gg:[200,300,400]};

// 돈 계산 (단위: 원)
function calc(o){ // o:{t,f,mid,loan,cash,sale}
  const d=T[o.t],P=d.p[o.f]*1e4,X=d.x;
  const tax=Math.round((P+X)*(d.m>85?0.035:0.033));
  const midLoan=o.mid?P*.4:0;
  const n1=P*.2+X*.1;
  const n2=X*.1+P*.6-midLoan;
  const n3=P*.2+midLoan+X*.8+tax-o.loan;
  const gap=[o.cash-n1,o.cash-n1-n2,o.cash+o.sale-n1-n2-n3];
  return {P,X,tax,midLoan,n1,n2,n3,all:P+X+tax,gap};
}
// 자격 판정. a:{area,home,head,bank,won,tags[]}
function judge(a){
  const r={sp:[],spNo:'',first:null,firstNo:[],second:false,secondNo:'',warn:a.won==='y'};
  if(a.area==='etc'){r.out=true;return r;}
  const b24=a.bank==='24',b6=b24||a.bank==='6',one=a.head==='y'&&b24&&a.won==='n';
  if(a.home!=='0')r.spNo='집이 있으면 특별공급은 넣을 수 없어요.';
  else{
    const ok=(k,need)=>{if(a.tags.includes(k))r.sp.push({k,ok:!need.length,need});};
    const n6=b6?[]:['청약통장 6개월 이상'];
    const n1=[];if(a.head!=='y')n1.push('세대주');if(!b24)n1.push('청약통장 24개월 이상');if(a.won!=='n')n1.push('세대 모두 5년 안에 당첨된 적 없음');
    ok('신혼부부',n6);ok('다자녀',n6);ok('신생아',n1);ok('생애최초',n1);ok('노부모부양',n1);
    if(!a.tags.length)r.spNo='고르신 특별공급 조건이 없어요.';
  }
  if(a.home==='2')r.firstNo.push('세대가 가진 집이 2채 이상');
  if(a.head!=='y')r.firstNo.push('세대주가 아님');
  if(!b24)r.firstNo.push('청약통장 24개월이 안 됨');
  if(a.won!=='n')r.firstNo.push('5년 안에 세대 중 당첨된 사람이 있음');
  if(!r.firstNo.length)r.first={day:a.area==='s2'?5:6,score:a.home==='0'};
  if(a.bank!=='no')r.second=true;else r.secondNo='청약통장이 있어야 해요.';
  return r;
}
if(typeof module!=='undefined')module.exports={T,FL,DEP,calc,judge};
