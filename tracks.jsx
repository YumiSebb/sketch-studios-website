/* Tracks page — Calm Cards direction */

const TRACKS = [
  {
    id: 'core',
    n: '01',
    title: 'Core Technique',
    pitch: 'Actually learn to draw and paint, not just dabble. Structured lessons that build real skills.',
    bestFor: 'Skill builders',
    img: '/gallery/tracks/core.webp',
  },
  {
    id: 'flow',
    n: '02',
    title: 'Intuitive Flow',
    pitch: "Art as a mindful, pressure-free creative outlet. No grades, no pressure. Just paint.",
    bestFor: 'Creative expression',
    img: '/gallery/tracks/flow.webp',
  },
  {
    id: 'master',
    n: '03',
    title: 'Advanced Mastery',
    pitch: 'Oil, watercolor, and hyper-realistic portrait drawing for students ready to push further.',
    bestFor: 'Pushing further',
    img: '/gallery/tracks/mastery.webp',
  },
];

function TracksPage() {
  useScrollAnim();

  return (
    <div className="page tracks-clean">
      <section className="tracks-clean-hero">
        <div className="label anim" style={{justifyContent:'center'}}>Three tracks</div>
        <h1 className="tracks-clean-h1 anim">Choose your <span className="script">path.</span></h1>
        <p className="tracks-clean-sub anim">Three ways to learn with Milky. Pick the one that fits, or let her help you decide.</p>
      </section>

      <div className="tracks-clean-cards">
        {TRACKS.map((t) => (
          <div key={t.id} className="tracks-clean-card anim">
            <div className="tracks-clean-img">
              <img src={t.img} alt={t.title} loading="lazy" />
              <div className="tracks-clean-num">{t.n}</div>
            </div>
            <div className="tracks-clean-body">
              <h2 className="tracks-clean-title">{t.title}</h2>
              <p className="tracks-clean-pitch">{t.pitch}</p>
              <div className="tracks-clean-foot">
                <div>
                  <div className="tracks-clean-k">Best for</div>
                  <div className="tracks-clean-v">{t.bestFor}</div>
                </div>
                <a href={`/booking/?track=${t.id}`} className="tracks-clean-link">
                  Explore
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="tracks-clean-helper">
        <h2 className="tracks-clean-helper-title anim">Not sure which fits?<br/><span className="script">Milky will help you choose.</span></h2>
        <a href="/booking/" className="btn btn-red anim">Book a lesson →</a>
      </section>

      <SiteFooter />
    </div>
  );
}
window.TracksPage = TracksPage;
