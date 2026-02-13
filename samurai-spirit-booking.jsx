import { useState, useEffect, useRef, useMemo } from "react";

// ─── DATA ───
const BUDO_LIST = [
  { id:"kendo", jp:"剣道", en:"Kendo", icon:"⚔️", desc:"The Way of the Sword", color:"#3a4a5c" },
  { id:"judo", jp:"柔道", en:"Judo", icon:"🥋", desc:"The Gentle Way", color:"#4a5a3c" },
  { id:"kyudo", jp:"弓道", en:"Kyudo", icon:"🏹", desc:"The Way of the Bow", color:"#5a4a3c" },
  { id:"sumo", jp:"相撲", en:"Sumo", icon:"🤼", desc:"Japan's National Sport", color:"#4c3a3a" },
  { id:"karate", jp:"空手", en:"Karate", icon:"🥊", desc:"The Empty Hand", color:"#3c4a4a" },
  { id:"naginata", jp:"なぎなた", en:"Naginata", icon:"🔱", desc:"Art of the Halberd", color:"#4a3c5a" },
  { id:"aikido", jp:"合気道", en:"Aikido", icon:"☯️", desc:"Way of Harmony", color:"#3a5a4a" },
  { id:"shorinji", jp:"少林寺拳法", en:"Shorinji Kempo", icon:"👊", desc:"Moving Zen", color:"#5a3c4a" },
  { id:"jukendo", jp:"銃剣道", en:"Jukendo", icon:"🗡️", desc:"Way of the Bayonet", color:"#4a4a3c" },
];

const TOURS = [
  { id:1, type:"experience", budo:"kyudo", title:"弓道体験 — 禅と弓の道", titleEn:"Kyudo Experience", location:"京都・嵐山", duration:"2時間", price:8000, capacity:8, tag:"人気", img:"#2c3e2e", desc:"京都の伝統的な弓道場で、禅の精神と弓の技術を学ぶ本格体験。正座・礼法から始まり、実際に的に向かって矢を放ちます。", timeSlots:["09:00","11:00","14:00","16:00"] },
  { id:2, type:"experience", budo:"kendo", title:"剣道体験 — 侍の剣", titleEn:"Kendo Experience", location:"東京・文京区", duration:"2.5時間", price:10000, capacity:6, tag:"新着", img:"#3a2c2c", desc:"都内の歴史ある道場で剣道を体験。防具の着け方から基本の打ち込みまで、初心者でも安心の丁寧な指導。", timeSlots:["10:00","13:30","16:00"] },
  { id:3, type:"experience", budo:"sumo", title:"相撲体験 — 力と伝統", titleEn:"Sumo Experience", location:"大阪・浪速区", duration:"3時間", price:15000, capacity:10, tag:"特別", img:"#2c2e3a", desc:"大阪の相撲部屋を訪問。朝稽古の見学と、実際に土俵に上がっての体験。締めにちゃんこ鍋を楽しめます。", timeSlots:["06:00","09:00"] },
  { id:4, type:"lecture", budo:"all", title:"座学 — 武士道と武道の哲学", titleEn:"Bushido & Budo Philosophy", location:"東京・千代田区", duration:"1.5時間", price:5000, capacity:15, tag:"座学", img:"#2e2c3a", desc:"武士道と武道の違い、その歴史的背景を学ぶ座学ツアー。新渡戸稲造『武士道』を紐解きながら、日本精神の本質に迫ります。", timeSlots:["10:00","13:00","15:30"] },
  { id:5, type:"lecture", budo:"all", title:"座学 — 日本らしさの継承", titleEn:"Inheriting Japanese Spirit", location:"京都・東山区", duration:"2時間", price:6000, capacity:12, tag:"座学", img:"#3a3a2c", desc:"茶室で行う特別座学。武道に込められた「礼」「義」「勇」の精神を、実際の所作と共に体験しながら学びます。", timeSlots:["10:00","14:00"] },
  { id:6, type:"accommodation", budo:"multiple", title:"宿泊武道体験 — 京都2日間", titleEn:"2-Day Budo Stay Kyoto", location:"京都・嵯峨", duration:"1泊2日", price:35000, capacity:6, tag:"宿泊", img:"#2c3a2e", desc:"古民家に宿泊しながら、弓道・剣道の2つの武道を体験。夜は座学で武士道の精神を学ぶ特別プログラム。", timeSlots:["14:00"] },
  { id:7, type:"experience", budo:"karate", title:"空手体験 — 空の手", titleEn:"Karate Experience", location:"沖縄・那覇", duration:"2時間", price:9000, capacity:8, tag:"", img:"#3c4a4a", desc:"空手発祥の地・沖縄で本格空手体験。基本の型（カタ）を学び、空手の精神と呼吸法を体感します。", timeSlots:["09:00","11:00","14:00"] },
  { id:8, type:"accommodation", budo:"multiple", title:"武道村プレビュー — 3日間", titleEn:"3-Day Budo Village Preview", location:"新潟・十日町", duration:"2泊3日", price:55000, capacity:4, tag:"限定", img:"#2e3a3a", desc:"将来の「武道村」構想のプレビュー体験。空き家をリノベした宿で、柔道・合気道・座学をフルコースで。", timeSlots:["13:00"] },
];

const SIM_PLANS = [
  { name:"Travel Basic", days:7, data:"3GB", price:1500, features:["4G/5G対応","テザリング可","24h サポート"] },
  { name:"Budo Explorer", days:14, data:"10GB", price:2800, features:["4G/5G対応","テザリング可","24h サポート","道場ナビアプリ付き"] },
  { name:"Samurai Unlimited", days:30, data:"無制限", price:4500, features:["4G/5G対応","テザリング可","24h サポート","道場ナビアプリ付き","翻訳アプリ付き","緊急通訳サービス"] },
];

function getAvailability(tourId, year, month) {
  const map = {};
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    if (date < today) { map[d] = { status:'past', remaining:0 }; continue; }
    const seed = (tourId * 31 + d * 7 + month * 13 + year) % 17;
    if (seed < 3) map[d] = { status:'full', remaining:0 };
    else if (seed < 6) map[d] = { status:'limited', remaining: (seed % 3) + 1 };
    else map[d] = { status:'available', remaining: (seed % 5) + 3 };
  }
  return map;
}

const MONTHS_JP = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
const WEEKDAYS = ['日','月','火','水','木','金','土'];

function Calendar({ tourId, selectedDate, onSelect }) {
  const today = new Date();
  const [vy, setVy] = useState(today.getFullYear());
  const [vm, setVm] = useState(today.getMonth());
  const av = useMemo(() => getAvailability(tourId, vy, vm), [tourId, vy, vm]);
  const fd = new Date(vy, vm, 1).getDay();
  const dim = new Date(vy, vm + 1, 0).getDate();
  const prev = () => { if(vm===0){setVy(y=>y-1);setVm(11);}else setVm(m=>m-1); };
  const next = () => { if(vm===11){setVy(y=>y+1);setVm(0);}else setVm(m=>m+1); };
  const isPast = vy<today.getFullYear()||(vy===today.getFullYear()&&vm<today.getMonth());
  const isSel = d => selectedDate&&selectedDate.getFullYear()===vy&&selectedDate.getMonth()===vm&&selectedDate.getDate()===d;

  return (
    <div style={{maxWidth:480,margin:'0 auto'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'1.2rem'}}>
        <button onClick={prev} disabled={isPast} style={{background:'none',border:'1px solid rgba(0,0,0,.1)',width:34,height:34,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.9rem',transition:'all .2s',color:'var(--ink,#1a1a18)'}}>◀</button>
        <div style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1.3rem',fontWeight:600}}>{vy}年 {MONTHS_JP[vm]}</div>
        <button onClick={next} style={{background:'none',border:'1px solid rgba(0,0,0,.1)',width:34,height:34,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.9rem',transition:'all .2s',color:'var(--ink,#1a1a18)'}}>▶</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',marginBottom:'.4rem'}}>
        {WEEKDAYS.map(w=><div key={w} style={{textAlign:'center',fontSize:'.6rem',fontWeight:500,color:w==='日'?'#c44b4b':w==='土'?'#4a7aaa':'#aaa',letterSpacing:'.1em',padding:'.4rem 0'}}>{w}</div>)}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3}}>
        {Array(fd).fill(null).map((_,i)=><div key={`e${i}`}/>)}
        {Array.from({length:dim},(_,i)=>{
          const d=i+1, a=av[d], dow=new Date(vy,vm,d).getDay();
          const past=a?.status==='past', full=a?.status==='full', sel=isSel(d);
          const isToday=d===today.getDate()&&vm===today.getMonth()&&vy===today.getFullYear();
          return (
            <div key={d} onClick={()=>{if(!past&&!full)onSelect(new Date(vy,vm,d));}}
              style={{aspectRatio:'1',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
                border:sel?'2px solid #c4753b':'1px solid transparent',background:sel?'#c4753b':isToday?'rgba(196,117,59,.06)':'transparent',
                cursor:past||full?'default':'pointer',opacity:past?.3:1,borderRadius:2,transition:'all .2s',
              }}>
              <span style={{fontSize:'.85rem',fontWeight:500,color:sel?'#fff':full?'#ccc':dow===0?'#c44b4b':dow===6?'#4a7aaa':undefined,textDecoration:full?'line-through':'none'}}>{d}</span>
              {!past&&<div style={{width:5,height:5,borderRadius:'50%',marginTop:3,background:sel?'#fff':full?'#c44b4b':a?.status==='limited'?'#d4915a':'#4a8a5a'}}/>}
            </div>
          );
        })}
      </div>
      <div style={{display:'flex',gap:'1.2rem',justifyContent:'center',marginTop:'1rem',paddingTop:'.8rem',borderTop:'1px solid rgba(0,0,0,.06)'}}>
        {[['#4a8a5a','空きあり'],['#d4915a','残りわずか'],['#c44b4b','満席']].map(([c,l])=>(
          <div key={l} style={{display:'flex',alignItems:'center',gap:'.35rem',fontSize:'.62rem',color:'#999'}}>
            <div style={{width:7,height:7,borderRadius:'50%',background:c}}/>{l}
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingModal({ tour, onClose }) {
  const [step, setStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [form, setForm] = useState({name:'',email:'',phone:'',note:''});
  const [sim, setSim] = useState('none');

  const simExtra = sim==='none'?0:SIM_PLANS.find(s=>s.name===sim)?.price||0;
  const total = tour.price*guests + simExtra*guests;
  const dateStr = selectedDate?`${selectedDate.getFullYear()}/${selectedDate.getMonth()+1}/${selectedDate.getDate()}`:'';
  const canNext = () => { if(step===0)return selectedDate&&selectedTime; if(step===1)return form.name&&form.email; return true; };
  const labels = ['日時選択','お客様情報','確認・決済'];

  const stepColors = (i) => i===step?{borderColor:'#c4753b',color:'#c4753b',bg:'rgba(196,117,59,.08)'}:i<step?{borderColor:'#4a8a5a',color:'#fff',bg:'#4a8a5a'}:{borderColor:'rgba(0,0,0,.12)',color:'#999',bg:'transparent'};

  if(step===3) return (
    <div onClick={onClose} style={{position:'fixed',inset:0,zIndex:300,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(8px)',animation:'fadeIn .3s ease'}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'#faf8f4',width:'95%',maxWidth:640,maxHeight:'92vh',overflowY:'auto',animation:'scaleIn .35s ease',position:'relative',padding:'2.5rem'}}>
        <button onClick={onClose} style={{position:'absolute',top:'1rem',right:'1.2rem',background:'none',border:'none',fontSize:'1.5rem',cursor:'pointer',color:'#999'}}>×</button>
        <div style={{textAlign:'center',padding:'2rem 0',animation:'slideUp .6s ease'}}>
          <div style={{width:64,height:64,borderRadius:'50%',background:'#4a8a5a',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.8rem',margin:'0 auto 1.2rem',animation:'checkBounce .5s ease .2s both'}}>✓</div>
          <h2 style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1.8rem',marginBottom:'.5rem'}}>ご予約が完了しました</h2>
          <p style={{color:'#888',fontSize:'.85rem'}}>確認メールを {form.email} にお送りしました。</p>
          <div style={{display:'inline-block',background:'#f5f0e8',padding:'.4rem 1rem',fontFamily:'monospace',fontSize:'.8rem',letterSpacing:'.1em',margin:'.8rem 0 1.5rem'}}>SS-{Date.now().toString(36).toUpperCase()}</div>
          <div style={{textAlign:'left',background:'#f5f0e8',padding:'1.5rem',margin:'1rem 0'}}>
            {[['体験',tour.title],['日時',`${dateStr} ${selectedTime}`],['場所',tour.location],['人数',`${guests}名`],['お名前',form.name]].map(([l,v])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'.35rem 0',fontSize:'.78rem'}}><span style={{color:'#888'}}>{l}</span><span>{v}</span></div>
            ))}
            {sim!=='none'&&<div style={{display:'flex',justifyContent:'space-between',padding:'.35rem 0',fontSize:'.78rem'}}><span style={{color:'#888'}}>eSIM</span><span>{sim} ×{guests}</span></div>}
            <div style={{display:'flex',justifyContent:'space-between',borderTop:'2px solid #1a1a18',marginTop:'.5rem',paddingTop:'.5rem',fontWeight:700}}>
              <span>合計</span><span style={{color:'#c4753b',fontFamily:'Cormorant Garamond,serif',fontSize:'1.3rem'}}>¥{total.toLocaleString()}</span>
            </div>
          </div>
          <button onClick={onClose} style={{padding:'.85rem 2.4rem',background:'#c4753b',color:'#fff',border:'none',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.75rem',fontWeight:500,letterSpacing:'.12em',cursor:'pointer',marginTop:'.5rem'}}>閉じる</button>
        </div>
      </div>
    </div>
  );

  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,zIndex:300,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(8px)',animation:'fadeIn .3s ease'}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'#faf8f4',width:'95%',maxWidth:900,maxHeight:'92vh',overflowY:'auto',animation:'scaleIn .35s ease',position:'relative'}}>
        <button onClick={onClose} style={{position:'absolute',top:'1rem',right:'1.2rem',background:'none',border:'none',fontSize:'1.5rem',cursor:'pointer',color:'#999',zIndex:5,width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center'}}>×</button>

        {/* Header */}
        <div style={{padding:'2rem 2.5rem 1.5rem',borderBottom:'1px solid rgba(0,0,0,.06)'}}>
          <h2 style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1.6rem',fontWeight:700,marginBottom:'.2rem'}}>{tour.title}</h2>
          <div style={{fontSize:'.75rem',color:'#999',display:'flex',gap:'1rem',flexWrap:'wrap'}}>
            <span>📍 {tour.location}</span><span>⏱ {tour.duration}</span>
            <span style={{color:'#c4753b',fontWeight:600}}>¥{tour.price.toLocaleString()} / 人</span>
          </div>
        </div>

        {/* Steps indicator */}
        <div style={{display:'flex',padding:'1rem 2.5rem',borderBottom:'1px solid rgba(0,0,0,.06)'}}>
          {labels.map((label,i)=>{
            const sc=stepColors(i);
            return (
              <div key={i} style={{flex:1,display:'flex',alignItems:'center',gap:'.5rem',padding:'.6rem 0',position:'relative'}}>
                <div style={{width:26,height:26,borderRadius:'50%',border:`2px solid ${sc.borderColor}`,background:sc.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.65rem',fontWeight:600,color:sc.color,flexShrink:0}}>
                  {i<step?'✓':i+1}
                </div>
                <span style={{fontSize:'.68rem',color:i===step?'#1a1a18':i<step?'#4a8a5a':'#999',fontWeight:i===step?500:400,letterSpacing:'.04em'}}>{label}</span>
                <div style={{position:'absolute',bottom:0,left:0,right:0,height:2,background:i===step?'#c4753b':i<step?'#4a8a5a':'rgba(0,0,0,.06)'}}/>
              </div>
            );
          })}
        </div>

        {/* Body */}
        <div style={{padding:'2rem 2.5rem',minHeight:380}}>
          {step===0&&(
            <div key="s0" style={{animation:'fadeUp .4s ease'}}>
              <Calendar tourId={tour.id} selectedDate={selectedDate} onSelect={d=>{setSelectedDate(d);setSelectedTime('');}} />
              {selectedDate&&(
                <div style={{marginTop:'1.5rem',paddingTop:'1.5rem',borderTop:'1px solid rgba(0,0,0,.06)',animation:'fadeUp .3s ease'}}>
                  <h4 style={{fontSize:'.72rem',fontWeight:500,letterSpacing:'.08em',color:'#888',marginBottom:'.8rem'}}>
                    時間を選択 — {dateStr}
                    {getAvailability(tour.id,selectedDate.getFullYear(),selectedDate.getMonth())[selectedDate.getDate()]?.status==='limited'&&
                      <span style={{marginLeft:'.6rem',color:'#d4915a',fontWeight:600}}>⚠ 残りわずか</span>}
                  </h4>
                  <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap'}}>
                    {tour.timeSlots.map(t=>(
                      <button key={t} onClick={()=>setSelectedTime(t)}
                        style={{padding:'.6rem 1.4rem',border:selectedTime===t?'2px solid #c4753b':'1px solid rgba(0,0,0,.1)',
                          fontSize:'.8rem',fontWeight:500,cursor:'pointer',transition:'all .25s',
                          background:selectedTime===t?'#c4753b':'#fff',color:selectedTime===t?'#fff':'#1a1a18',
                          fontFamily:'Noto Sans JP,sans-serif'}}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step===1&&(
            <div key="s1" style={{animation:'fadeUp .4s ease'}}>
              <div style={{marginBottom:'1.5rem'}}>
                <label style={{display:'block',fontSize:'.65rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',color:'#888',marginBottom:'.6rem'}}>人数 / Number of Guests</label>
                <div style={{display:'flex',alignItems:'center'}}>
                  <button onClick={()=>setGuests(g=>Math.max(1,g-1))} disabled={guests<=1} style={{width:40,height:40,border:'1px solid rgba(0,0,0,.1)',background:'#fff',fontSize:'1.1rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>−</button>
                  <div style={{width:60,height:40,borderTop:'1px solid rgba(0,0,0,.1)',borderBottom:'1px solid rgba(0,0,0,.1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',fontWeight:600}}>{guests}</div>
                  <button onClick={()=>setGuests(g=>Math.min(tour.capacity,g+1))} disabled={guests>=tour.capacity} style={{width:40,height:40,border:'1px solid rgba(0,0,0,.1)',background:'#fff',fontSize:'1.1rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>+</button>
                  <span style={{marginLeft:'.8rem',fontSize:'.7rem',color:'#aaa'}}>最大{tour.capacity}名</span>
                </div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                <div style={{marginBottom:'1.3rem'}}><label style={{display:'block',fontSize:'.65rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',color:'#888',marginBottom:'.4rem'}}>お名前 / Full Name *</label>
                  <input placeholder="Taro Yamada" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={{width:'100%',padding:'.75rem 1rem',border:'1px solid rgba(0,0,0,.1)',background:'#fff',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.82rem',outline:'none'}}/></div>
                <div style={{marginBottom:'1.3rem'}}><label style={{display:'block',fontSize:'.65rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',color:'#888',marginBottom:'.4rem'}}>メールアドレス / Email *</label>
                  <input type="email" placeholder="your@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={{width:'100%',padding:'.75rem 1rem',border:'1px solid rgba(0,0,0,.1)',background:'#fff',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.82rem',outline:'none'}}/></div>
              </div>
              <div style={{marginBottom:'1.3rem'}}><label style={{display:'block',fontSize:'.65rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',color:'#888',marginBottom:'.4rem'}}>電話番号 / Phone (任意)</label>
                <input placeholder="+81 90-1234-5678" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={{width:'100%',padding:'.75rem 1rem',border:'1px solid rgba(0,0,0,.1)',background:'#fff',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.82rem',outline:'none'}}/></div>

              <div style={{marginBottom:'1.3rem'}}>
                <label style={{display:'block',fontSize:'.65rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',color:'#888',marginBottom:'.4rem'}}>eSIMプラン（オプション）</label>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:'.8rem',marginTop:'.3rem'}}>
                  <div onClick={()=>setSim('none')} style={{padding:'1rem',border:sim==='none'?'2px solid #c4753b':'1px solid rgba(0,0,0,.08)',cursor:'pointer',background:sim==='none'?'rgba(196,117,59,.04)':'#fff',transition:'all .25s'}}>
                    <div style={{fontWeight:600,fontSize:'.78rem'}}>なし</div><div style={{fontSize:'.65rem',color:'#999'}}>eSIM不要</div>
                  </div>
                  {SIM_PLANS.map(s=>(
                    <div key={s.name} onClick={()=>setSim(s.name)} style={{padding:'1rem',border:sim===s.name?'2px solid #c4753b':'1px solid rgba(0,0,0,.08)',cursor:'pointer',background:sim===s.name?'rgba(196,117,59,.04)':'#fff',transition:'all .25s'}}>
                      <div style={{fontWeight:600,fontSize:'.78rem'}}>{s.name}</div>
                      <div style={{fontSize:'.65rem',color:'#999'}}>{s.days}日間 / {s.data}</div>
                      <div style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1rem',fontWeight:700,color:'#c4753b',marginTop:'.3rem'}}>¥{s.price.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{marginBottom:'1.3rem'}}><label style={{display:'block',fontSize:'.65rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',color:'#888',marginBottom:'.4rem'}}>備考 / Notes</label>
                <textarea placeholder="アレルギー、質問など" value={form.note} onChange={e=>setForm({...form,note:e.target.value})} style={{width:'100%',padding:'.75rem 1rem',border:'1px solid rgba(0,0,0,.1)',background:'#fff',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.82rem',outline:'none',resize:'vertical',minHeight:70}}/></div>
            </div>
          )}

          {step===2&&(
            <div key="s2" style={{animation:'fadeUp .4s ease'}}>
              <div style={{marginBottom:'1rem',fontSize:'.8rem',color:'#888'}}>以下の内容でよろしければ「予約を確定する」を押してください。</div>
              <div style={{background:'#f5f0e8',padding:'1.5rem',marginBottom:'1.5rem'}}>
                {[['体験',tour.title],['日時',`${dateStr}  ${selectedTime}`],['場所',tour.location],['人数',`${guests}名`],['お名前',form.name],['メール',form.email]].map(([l,v])=>(
                  <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',fontSize:'.8rem'}}><span style={{color:'#888'}}>{l}</span><span style={{fontWeight:500}}>{v}</span></div>
                ))}
                {form.phone&&<div style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',fontSize:'.8rem'}}><span style={{color:'#888'}}>電話</span><span style={{fontWeight:500}}>{form.phone}</span></div>}
                {sim!=='none'&&<div style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',fontSize:'.8rem'}}><span style={{color:'#888'}}>eSIM</span><span style={{fontWeight:500}}>{sim} ×{guests}名</span></div>}
                {form.note&&<div style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',fontSize:'.8rem'}}><span style={{color:'#888'}}>備考</span><span style={{fontWeight:500}}>{form.note}</span></div>}
              </div>
              <div style={{background:'#1a1a18',color:'#fff',padding:'1.5rem'}}>
                <div style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',fontSize:'.8rem'}}><span style={{color:'rgba(255,255,255,.5)'}}>体験料</span><span>¥{tour.price.toLocaleString()} × {guests}名</span></div>
                {sim!=='none'&&<div style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',fontSize:'.8rem'}}><span style={{color:'rgba(255,255,255,.5)'}}>eSIM</span><span>¥{simExtra.toLocaleString()} × {guests}名</span></div>}
                <div style={{display:'flex',justifyContent:'space-between',borderTop:'2px solid rgba(255,255,255,.2)',marginTop:'.6rem',paddingTop:'.8rem',fontWeight:700,fontSize:'1rem'}}>
                  <span>合計</span><span style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1.5rem',color:'#c4753b'}}>¥{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div style={{padding:'1.2rem 2.5rem',borderTop:'1px solid rgba(0,0,0,.06)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          {step>0?<button onClick={()=>setStep(s=>s-1)} style={{padding:'.7rem 1.6rem',background:'transparent',border:'1px solid rgba(0,0,0,.12)',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.75rem',cursor:'pointer'}}>← 戻る</button>:<div/>}
          <button disabled={!canNext()} onClick={()=>setStep(s=>s+1)}
            style={{padding:'.7rem 2rem',background:canNext()?'#c4753b':'#ccc',color:'#fff',border:'none',fontFamily:'Noto Sans JP,sans-serif',fontSize:'.75rem',fontWeight:500,letterSpacing:'.08em',cursor:canNext()?'pointer':'not-allowed',transition:'all .3s'}}>
            {step===2?'予約を確定する':'次へ →'}
          </button>
        </div>
      </div>
    </div>
  );
}

const TourCard = ({t,onClick}) => {
  const tl=t.type==='lecture'?'座学':t.type==='accommodation'?'宿泊':'体験';
  const tc=t.type==='lecture'?'#5a5a7a':t.type==='accommodation'?'#a07850':'#5a7247';
  return (
    <div onClick={onClick} style={{background:'#fff',overflow:'hidden',cursor:'pointer',transition:'all .35s',border:'1px solid rgba(0,0,0,.04)'}}>
      <div style={{height:200,position:'relative',display:'flex',alignItems:'center',justifyContent:'center',background:`linear-gradient(135deg,${t.img},${t.img}dd)`}}>
        <span style={{fontSize:'3.5rem',opacity:.5}}>{BUDO_LIST.find(b=>b.id===t.budo)?.icon||'🥋'}</span>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,.5),transparent 50%)'}}/>
        {t.tag&&<span style={{position:'absolute',top:'.8rem',left:'.8rem',zIndex:2,fontSize:'.58rem',fontWeight:500,letterSpacing:'.1em',textTransform:'uppercase',background:'#c4753b',color:'#fff',padding:'.25rem .7rem'}}>{t.tag}</span>}
        <span style={{position:'absolute',bottom:'.8rem',left:'.8rem',zIndex:2,fontSize:'.68rem',color:'rgba(255,255,255,.8)'}}>📍 {t.location}</span>
        <span style={{position:'absolute',top:'.8rem',right:'.8rem',zIndex:2,fontSize:'.55rem',fontWeight:500,letterSpacing:'.08em',textTransform:'uppercase',padding:'.25rem .6rem',background:tc,color:'#fff'}}>{tl}</span>
      </div>
      <div style={{padding:'1.5rem'}}>
        <div style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1.2rem',fontWeight:600,marginBottom:'.35rem'}}>{t.title}</div>
        <div style={{fontSize:'.65rem',color:'#aaa',letterSpacing:'.06em',marginBottom:'.6rem'}}>{t.titleEn}</div>
        <p style={{fontSize:'.75rem',color:'#888',lineHeight:1.75,marginBottom:'1rem',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{t.desc}</p>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:'1rem',borderTop:'1px solid rgba(0,0,0,.05)'}}>
          <div style={{fontFamily:'Cormorant Garamond,serif',fontSize:'1.2rem',fontWeight:700,color:'#c4753b'}}>¥{t.price.toLocaleString()}<small style={{fontSize:'.6rem',fontWeight:400,color:'#999'}}> / 人</small></div>
          <div style={{fontSize:'.68rem',color:'#999'}}>⏱ {t.duration}</div>
        </div>
      </div>
    </div>
  );
};

// ─── PAGES (compact) ───
const TopPage = ({setPage}) => (
  <div style={{animation:'pageIn .5s ease both'}}>
    <section className="hero"><div className="hero-bg"/><div className="hero-tex"/><div className="hero-ghost">武士道精神</div>
      <div className="hero-content">
        <div className="hero-badge">Authentic Budō Experience Platform</div>
        <h1 className="display">SAMURAI<br/>SPIRIT<em>Where tradition meets experience</em></h1>
        <p className="hero-sub">全国の道場と繋がる、武道体験予約プラットフォーム。<br/>座学・実技・宿泊体験で日本の精神文化を深く体感。</p>
        <div className="hero-btns"><button className="btn-p" onClick={()=>setPage('experiences')}>体験を探す</button><button className="btn-o" onClick={()=>setPage('about')}>武道を知る</button></div>
      </div>
      <div className="scroll-ind"><span>Scroll</span><div className="scroll-line"/></div>
    </section>
    <div className="sec-dark" style={{padding:'0 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}><div className="stats-bar">
      {[['36M+','Annual Visitors'],['9','Martial Arts'],['47','Prefectures'],['100+','Partner Dojos']].map(([n,l],i)=>(<div className="stat-item" key={i}><div className="stat-num">{n}</div><div className="stat-lbl">{l}</div></div>))}
    </div></div></div>
    <div className="sec-dark" style={{padding:'5rem 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}>
      <div className="sec-lbl">Why Budō</div><div className="sec-ttl" style={{color:'#fff'}}>武道の継承 = インバウンド対策</div>
      <p className="sec-desc" style={{marginBottom:'2rem'}}>海外で高い評価を受ける武道を活用し、継承問題とインバウンド対策を同時に解決。</p>
      <div className="why-grid">{[['🎯','インバウンド対策','日本文化体験への需要急増に応える。'],['⚠️','継承問題','需要減少・高齢化・後継者不足の危機。'],['🏯','日本らしさの継承','精神文化そのものを守る取り組み。'],['🌏','武道に注目','海外からの武道への憧れを最大活用。']].map(([i,t,d],j)=>(<div className="why-card" key={j}><div className="why-icon">{i}</div><div className="why-ttl">{t}</div><p className="why-desc">{d}</p></div>))}</div>
      <div style={{textAlign:'center',marginTop:'2.5rem'}}><button className="btn-p" onClick={()=>setPage('about')}>詳しく知る →</button></div>
    </div></div>
    <div className="sec-dark" style={{padding:'5rem 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}>
      <div style={{textAlign:'center',marginBottom:'3rem'}}><div className="sec-lbl">Nine Disciplines</div><div className="sec-ttl" style={{color:'#fff'}}>九つの武道</div></div>
      <div className="budo-grid">{BUDO_LIST.map(b=>(<div className="budo-card" key={b.id}><span className="budo-icon">{b.icon}</span><div className="budo-jp">{b.jp}</div><div className="budo-en">{b.en}</div></div>))}</div>
    </div></div>
    <div className="sec-warm" style={{padding:'5rem 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',marginBottom:'2.5rem',flexWrap:'wrap',gap:'1rem'}}>
        <div><div className="sec-lbl">Featured</div><div className="sec-ttl">人気の体験</div></div>
        <button className="btn-o" style={{color:'var(--ink)',borderColor:'rgba(0,0,0,.15)'}} onClick={()=>setPage('experiences')}>すべて見る →</button>
      </div>
      <div className="tour-grid">{TOURS.slice(0,3).map(t=><TourCard key={t.id} t={t} onClick={()=>setPage('experiences')}/>)}</div>
    </div></div>
    <div className="sec-warm" style={{padding:'6rem 2.5rem',textAlign:'center'}}>
      <div className="sec-lbl">Start Your Journey</div>
      <div className="sec-ttl" style={{maxWidth:600,margin:'0 auto 1rem'}}>Discover the Spirit of the Samurai</div>
      <button className="btn-p" onClick={()=>setPage('experiences')}>体験を探す</button>
    </div>
  </div>
);

const AboutPage = () => (
  <div style={{paddingTop:80,animation:'pageIn .5s ease both'}}>
    <div className="sec">
      <div className="sec-lbl">Philosophy</div><div className="sec-ttl">武士道と武道</div>
      <p className="sec-desc">「武士道」と「武道」は同じものではありません。</p>
      <div style={{textAlign:'center',margin:'2.5rem 0'}}><div style={{fontFamily:'Cormorant Garamond,serif',fontSize:'3rem',fontWeight:700,color:'#c4753b'}}>武士道 ≠ 武道</div><p style={{fontSize:'.82rem',color:'#888',marginTop:'.4rem'}}>似ているようで異なる二つの概念。</p></div>
      <div className="phil-grid">
        <div className="phil-card"><h3>武士道<small>Bushidō — The Way of the Warrior</small></h3><p>戦国〜江戸時代の武士の倫理観・道徳体系。「義」「勇」「仁」「礼」「誠」「名誉」「忠義」の七徳が核。愛国精神と自己犠牲が根底にあります。</p></div>
        <div className="phil-card"><h3>武道<small>Budō — The Martial Way</small></h3><p>武士道の精神に「自己確立」と「平和への道」を加えた現代の実践体系。心身の鍛錬で人格を磨き、礼法・精神修養を重視します。</p></div>
      </div>
    </div>
    <div className="sec-warm" style={{padding:'5rem 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}>
      <div className="sec-lbl">Succession Crisis</div><div className="sec-ttl">武道の継承問題</div>
      <div className="timeline">{[['需要の減少','若年層の武道離れが加速。'],['高齢化','指導者の引退相次ぐ。'],['後継者不足','全国で道場閉鎖が進行。'],['日本らしさの危機','精神文化の喪失。']].map(([t,d],i)=>(<div className="tl-item" key={i}><h4 className="serif">{t}</h4><p>{d}</p></div>))}</div>
    </div></div>
    <div className="sec" style={{textAlign:'center',maxWidth:700,margin:'0 auto'}}><div className="sec-lbl">Solution</div><div className="sec-ttl">武道の継承 = インバウンド対策</div><p className="sec-desc" style={{margin:'0 auto'}}>外国人観光客への本格体験が道場の収益となり継承を支える。</p></div>
    <div className="sec-dark" style={{padding:'5rem 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}>
      <div className="sec-lbl">Lecture Tours</div><div className="sec-ttl" style={{color:'#fff'}}>座学ツアー</div><p className="sec-desc" style={{marginBottom:'2rem'}}>武士道と武道の哲学を専門家から学ぶプログラム。</p>
      <div className="tour-grid">{TOURS.filter(t=>t.type==='lecture').map(t=><TourCard key={t.id} t={t} onClick={()=>{}}/>)}</div>
    </div></div>
  </div>
);

const ExperiencesPage = ({setBooking}) => {
  const [f,setF]=useState('all');
  const list=f==='all'?TOURS:TOURS.filter(t=>t.type===f);
  return (
    <div style={{paddingTop:80,animation:'pageIn .5s ease both'}}>
      <div className="sec">
        <div className="sec-lbl">Experiences</div><div className="sec-ttl">体験を選んで予約</div>
        <p className="sec-desc" style={{marginBottom:'2rem'}}>カードをクリックするとカレンダーで予約できます。</p>
        <div className="cards-filter">{[['all','すべて'],['experience','体験'],['lecture','座学'],['accommodation','宿泊']].map(([k,v])=>(<button key={k} className={`filter-btn${f===k?' on':''}`} onClick={()=>setF(k)}>{v}</button>))}</div>
        <div className="tour-grid">{list.map(t=><TourCard key={t.id} t={t} onClick={()=>setBooking(t)}/>)}</div>
      </div>
    </div>
  );
};

const SimPage = () => (
  <div style={{paddingTop:80,animation:'pageIn .5s ease both'}}>
    <div className="sec"><div className="sec-lbl">Connectivity</div><div className="sec-ttl">eSIMサービス</div><p className="sec-desc" style={{marginBottom:'2.5rem'}}>体験予約時にオプション追加できます。</p>
      <div className="sim-grid">{SIM_PLANS.map((s,i)=>(<div className={`sim-card${i===1?' pop':''}`} key={s.name}><div className="sim-name">{s.name}</div><div className="sim-price-lg">¥{s.price.toLocaleString()}<small> / {s.days}日間</small></div><div className="sim-info">{s.data}</div><ul className="sim-feats">{s.features.map((f,j)=><li key={j}>{f}</li>)}</ul><button className="btn-p" style={{width:'100%',fontSize:'.7rem'}}>選択する</button></div>))}</div>
    </div>
  </div>
);

const VisionPage = () => (
  <div style={{paddingTop:80,animation:'pageIn .5s ease both'}}>
    <div className="sec-dark" style={{padding:'6rem 2.5rem',textAlign:'center',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',fontFamily:"'Shippori Mincho',serif",fontSize:'clamp(4rem,12vw,9rem)',color:'rgba(255,255,255,.025)',whiteSpace:'nowrap'}}>武道村</div>
      <div style={{position:'relative',zIndex:2,maxWidth:700,margin:'0 auto'}}>
        <div className="sec-lbl">Future Vision</div><div className="sec-ttl" style={{color:'#fff',fontSize:'clamp(2rem,4vw,3rem)'}}>武道村 — Budō Village</div>
        <p className="sec-desc" style={{margin:'0 auto 2rem',textAlign:'center'}}>空き家を活用した宿泊型武道体験コミュニティ。</p>
        <div className="vis-feats">{[['🏘️','空き家リノベーション','地方の空き家を体験拠点に再生。'],['🥋','複数武道体験','滞在中に複数の武道を体験。'],['🤝','宿泊交流','地域住民との交流プログラム。']].map(([i,t,d],j)=>(<div className="vis-feat" key={j}><div className="vis-icon">{i}</div><div className="vis-ttl">{t}</div><p className="vis-desc">{d}</p></div>))}</div>
      </div>
    </div>
    <div className="sec"><div className="sec-lbl">Roadmap</div><div className="sec-ttl">ロードマップ</div>
      <div className="timeline">{[['Phase 1 — OTA企業スタート','予約プラットフォーム構築・道場連携開始。'],['Phase 2 — 事業拡大','対応武道・地域拡大。オプション充実。'],['Phase 3 — 武道村構想始動','空き家リノベ着手。宿泊プログラム展開。'],['Phase 4 — 武道村完成','複数武道一括体験エコシステム構築。']].map(([t,d],i)=>(<div className="tl-item" key={i}><h4 className="serif">{t}</h4><p>{d}</p></div>))}</div>
    </div>
    <div className="sec-warm" style={{padding:'5rem 2.5rem'}}><div style={{maxWidth:1200,margin:'0 auto'}}>
      <div className="sec-lbl">Now Available</div><div className="sec-ttl">武道村プレビュー体験</div>
      <div className="tour-grid">{TOURS.filter(t=>t.type==='accommodation').map(t=><TourCard key={t.id} t={t} onClick={()=>{}}/>)}</div>
    </div></div>
  </div>
);

// ─── APP ───
export default function App() {
  const [page,setPage]=useState('top');
  const [scrolled,setScrolled]=useState(false);
  const [booking,setBooking]=useState(null);
  useEffect(()=>{const h=()=>setScrolled(window.scrollY>50);window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h);},[]);
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[page]);

  return (<>
    <style>{css}</style>
    <nav className={`topnav${scrolled||page!=='top'?' solid':''}`} style={{color:page==='top'&&!scrolled?'#fff':'var(--ink)'}}>
      <div className="logo" onClick={()=>setPage('top')}>SAMURAI SPIRIT</div>
      <div className="links">
        {[['top','Top'],['about','About'],['experiences','Experiences'],['sim','eSIM'],['vision','武道村']].map(([k,v])=>(<button key={k} className={page===k?'active':''} onClick={()=>setPage(k)}>{v}</button>))}
        <button className="cta-btn" onClick={()=>setPage('experiences')}>Book Now</button>
      </div>
    </nav>
    <main>
      {page==='top'&&<TopPage setPage={setPage}/>}
      {page==='about'&&<AboutPage/>}
      {page==='experiences'&&<ExperiencesPage setBooking={setBooking}/>}
      {page==='sim'&&<SimPage/>}
      {page==='vision'&&<VisionPage/>}
    </main>
    {booking&&<BookingModal tour={booking} onClose={()=>setBooking(null)}/>}
    <footer className="footer">
      <div className="footer-inner">
        <div><div className="footer-brand">SAMURAI SPIRIT</div><p className="footer-tag">武道体験予約プラットフォーム。</p></div>
        <div><h4>Experiences</h4>{['剣道','柔道','弓道','空手','相撲'].map(s=><a key={s} href="#" onClick={e=>{e.preventDefault();setPage('experiences')}}>{s}</a>)}</div>
        <div><h4>Learn</h4>{[['武士道と武道','about'],['座学ツアー','about'],['武道村構想','vision']].map(([s,p])=><a key={s} href="#" onClick={e=>{e.preventDefault();setPage(p)}}>{s}</a>)}</div>
        <div><h4>Services</h4>{[['eSIMプラン','sim'],['交通手配','sim'],['通訳','sim']].map(([s,p])=><a key={s} href="#" onClick={e=>{e.preventDefault();setPage(p)}}>{s}</a>)}</div>
      </div>
      <div className="footer-bot"><span>© 2025 SAMURAI SPIRIT</span><span>Made with 武士道</span></div>
    </footer>
  </>);
}
