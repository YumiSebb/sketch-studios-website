/* Gallery page — Instagram-style grid
   Mobile: tap → vertical scrollable feed (swipe up like IG)
   Desktop: tap → centered overlay with left/right arrows */
function GalleryPage() {
  useScrollAnim();
  const [tab, setTab] = React.useState('students');
  const [selected, setSelected] = React.useState(null);
  const feedRef = React.useRef(null);
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

  React.useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const galleryData = {
    students: [
      { src: '/gallery/students/student-01.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-02.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-03.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-04.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-05.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-06.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-07.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-08.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-09.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-10.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-11.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-12.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-13.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-14.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-15.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-17.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
      { src: '/gallery/students/student-18.webp', title: '', meta: '', artist: 'Student Work', date: '', desc: '' },
    ],
    teacher: [
      { src: '/gallery/teacher/bonfire-dance.webp', title: 'Soul on Fire', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/the-violinist.webp', title: 'Free Spirit', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/rainbow-purim.webp', title: 'Identity', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/red-haired-portrait.webp', title: 'Red Boy', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/sepia-self-portrait.webp', title: 'Old Soul', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/winter-figures.webp', title: 'Brave', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/birds-of-mind.webp', title: 'Being', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/purim-girl.webp', title: 'Na Nach Child', meta: 'Oil on canvas', artist: 'Milky', date: '', desc: '' },
      { src: '/gallery/teacher/yellow-boat.webp', title: 'Still Water', meta: 'Acrylic on canvas', artist: 'Milky', date: '', desc: '' },
    ],
  };
  const items = galleryData[tab];

  // Scroll to tapped post when feed opens (mobile)
  React.useEffect(() => {
    if (selected !== null && isMobile && feedRef.current) {
      requestAnimationFrame(() => {
        const post = feedRef.current.querySelector(`[data-index="${selected}"]`);
        if (post) feedRef.current.scrollTo({ top: post.offsetTop, behavior: 'instant' });
      });
    }
  }, [selected !== null]);

  // Escape to close
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Desktop: arrow key navigation
  React.useEffect(() => {
    if (selected === null || isMobile) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setSelected(s => Math.min(s + 1, items.length - 1));
      if (e.key === 'ArrowLeft') setSelected(s => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, items.length, isMobile]);

  // Lock body scroll when open
  React.useEffect(() => {
    if (selected !== null) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  return (
    <div className="page">
      {/* Header */}
      <section className="ig-header">
        <div className="ig-profile">
          <div className="ig-avatar">·M</div>
          <div>
            <h1 className="ig-username">milky.art.studio</h1>
            <p className="ig-bio">Art lessons for kids, teens & adults · Brooklyn & Zoom</p>
          </div>
        </div>
        <div className="ig-tabs">
          <button className={`ig-tab${tab==='students'?' active':''}`} onClick={()=>{setTab('students');setSelected(null);}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg>
            Student Work
          </button>
          <button className={`ig-tab${tab==='teacher'?' active':''}`} onClick={()=>{setTab('teacher');setSelected(null);}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            Milky's Work
          </button>
        </div>
      </section>

      {/* Grid */}
      <div className="ig-grid">
        {items.map((item, i) => (
          <div key={`${tab}-${i}`} className="ig-cell" onClick={() => setSelected(i)}>
            <img src={item.src.replace('.webp', '-thumb.webp')} alt={item.title || (item.artist === 'Milky' ? `Original painting by Milky, Brooklyn art teacher, ${item.meta || 'mixed media'}` : 'Student artwork from .Milky Studio Co Brooklyn art lessons')} loading="lazy" />
          </div>
        ))}
      </div>

      {/* MOBILE: Vertical scrollable feed */}
      {selected !== null && isMobile && (
        <div className="ig-feed-overlay">
          <div className="ig-feed-topbar">
            <button className="ig-feed-back" onClick={() => setSelected(null)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <span className="ig-feed-topbar-title">{tab === 'students' ? 'Student Work' : "Milky's Work"}</span>
            <div style={{width:44}}></div>
          </div>
          <div className="ig-feed-scroll" ref={feedRef}>
            {items.map((item, i) => (
              <div key={`${tab}-feed-${i}`} className="ig-post" data-index={i}>
                <div className="ig-post-header">
                  <div className="ig-detail-avatar">·S</div>
                  <div>
                    <div className="ig-detail-artist">{item.artist}</div>
                    <div className="ig-detail-date">{item.date}</div>
                  </div>
                </div>
                <div className="ig-post-img">
                  <img src={item.src} alt={item.title || (item.artist === 'Milky' ? `Original painting by Milky, Brooklyn art teacher, ${item.meta || 'mixed media'}` : 'Student artwork from .Milky Studio Co Brooklyn art lessons')} loading="lazy" />
                </div>
                <div className="ig-post-info">
                  <div className="ig-detail-title">{item.title}</div>
                  <div className="ig-detail-meta">{item.meta}</div>
                  <p className="ig-detail-desc">{item.desc}</p>
                </div>
              </div>
            ))}
            <div style={{padding:'24px 16px',textAlign:'center'}}>
              <a href="/booking/" className="btn btn-red" style={{width:'100%',maxWidth:300,fontSize:10}}>Book a lesson</a>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP: Centered overlay with arrows */}
      {selected !== null && !isMobile && (
        <div className="ig-detail-overlay" onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
          <div className="ig-detail">
            <div className="ig-detail-header">
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div className="ig-detail-avatar">·S</div>
                <div>
                  <div className="ig-detail-artist">{items[selected].artist}</div>
                  <div className="ig-detail-date">{items[selected].date}</div>
                </div>
              </div>
              <button className="ig-detail-close" onClick={() => setSelected(null)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <div className="ig-detail-img">
              <img src={items[selected].src} alt={items[selected].title || (items[selected].artist === 'Milky' ? `Original painting by Milky, Brooklyn art teacher, ${items[selected].meta || 'mixed media'}` : 'Student artwork from .Milky Studio Co Brooklyn art lessons')} />
              {selected > 0 && (
                <button className="ig-nav ig-nav-prev" onClick={(e) => { e.stopPropagation(); setSelected(selected - 1); }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </button>
              )}
              {selected < items.length - 1 && (
                <button className="ig-nav ig-nav-next" onClick={(e) => { e.stopPropagation(); setSelected(selected + 1); }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </button>
              )}
            </div>
            <div className="ig-detail-info">
              <div className="ig-detail-title">{items[selected].title}</div>
              <div className="ig-detail-meta">{items[selected].meta}</div>
              <p className="ig-detail-desc">{items[selected].desc}</p>
              <a href="/booking/" className="btn btn-red" style={{width:'100%',marginTop:16,fontSize:10}}>Book a lesson</a>
            </div>
          </div>
        </div>
      )}

      <CtaBanner
        eyebrow="Your work could be here"
        title='Everyone starts <span class="script">somewhere.</span>'
        subtitle="Book a lesson and start creating."
      />
      <SiteFooter />
    </div>
  );
}
window.GalleryPage = GalleryPage;
