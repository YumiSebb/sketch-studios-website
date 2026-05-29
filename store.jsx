/* Store — "Coming Soon" (Brushstroke Ribbon). Commissions route to Milky via WhatsApp. */

const WA = 'https://wa.me/19298849382';

function StorePage() {
  const s = {
    wrap: { background:'var(--cream)', fontFamily:'var(--sans)', display:'flex', flexDirection:'column', alignItems:'center', padding:'40px 24px 64px', textAlign:'center' },
    tile: { width:'100%', maxWidth:330, aspectRatio:'4/3', borderRadius:20, background:'linear-gradient(135deg, #F5E2E2 0%, #E2AAAA 100%)', position:'relative', overflow:'hidden', marginBottom:36, display:'flex', alignItems:'center', justifyContent:'center' },
    dots: { position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(139,31,31,0.12) 1.5px, transparent 1.5px)', backgroundSize:'18px 18px' },
    ribbon: { position:'absolute', top:26, right:-46, transform:'rotate(45deg)', background:'var(--red)', color:'white', padding:'8px 56px', fontSize:11, fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', boxShadow:'0 4px 12px rgba(61,18,6,0.2)' },
    tileScript: { fontFamily:'var(--script)', fontSize:54, color:'var(--deep)', fontWeight:700, position:'relative', lineHeight:0.9 },
    h1: { fontFamily:'var(--serif)', fontSize:34, lineHeight:1.05, color:'var(--text)', marginBottom:14 },
    desc: { fontSize:14.5, lineHeight:1.7, color:'var(--text-mid)', maxWidth:320, marginBottom:32 },
    cta: { display:'flex', alignItems:'center', justifyContent:'center', gap:10, background:'var(--red)', color:'white', padding:'17px', borderRadius:10, fontWeight:700, fontSize:12, letterSpacing:'0.08em', textTransform:'uppercase', textDecoration:'none', width:'100%', maxWidth:330, marginBottom:18 },
    note: { fontSize:13, lineHeight:1.6, color:'var(--text-mid)', maxWidth:320 },
    noteB: { color:'var(--text)', fontWeight:600 },
    phone: { display:'inline-flex', alignItems:'center', gap:6, color:'var(--red)', fontWeight:700, textDecoration:'none' },
  };
  return (
    <div className="page">
      <section style={s.wrap}>
        <div style={s.tile}>
          <div style={s.dots}></div>
          <div style={s.ribbon}>Coming Soon</div>
          <div style={s.tileScript}>Milky's<br/>Shop</div>
        </div>
        <h1 style={s.h1}>Something lovely is<br/>being painted.</h1>
        <p style={s.desc}>The store gallery is coming soon. Originals, prints, and gifts — all made by hand.</p>
        <a href={WA} style={s.cta}><WhatsAppIcon size={18} color="white"/>Reach out for a commission</a>
        <p style={s.note}>Have a piece in mind already? <span style={s.noteB}>Text or call Milky</span> at <a href="tel:9298849382" style={s.phone}>929.884.9382</a> — she takes every commission request personally.</p>
      </section>
      <SiteFooter />
    </div>
  );
}

window.StorePage = StorePage;
