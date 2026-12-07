import GalleryControls from "./GalleryControls";
export function Inventory() {
  return <section className="chapter inventory" id="experience"><div>
    <p className="label">Experience / Jakarta / 2024–present</p>
    <h2>Inside the<br/><em>stockroom.</em></h2>
    <p>In my family’s spare-parts business, every delivery, sale and recount changes what’s on the shelf. I built a web app that uses a phone camera to identify parts and keeps a history of every stock adjustment.</p>
    <details><summary>How the system works</summary><p>Staff scan barcodes to find parts and record incoming or outgoing stock. Administrators review the audit trail, check stock levels and export CSV reports. An offline demo stores records in the browser.</p></details>
    <small>React · TypeScript · TanStack Start · Supabase</small></div>
    <figure className="scanner"><div className="frame" aria-hidden="true"><div className="barcode"/><i/></div><figcaption>Device camera → barcode → stock record</figcaption></figure>
  </section>;
}
export function Research() {
  return <section className="chapter research" id="model-studies">
    <div className="binary-rain" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const bits = ((i + 13) * 2719).toString(2);
        return <div key={i} className="binary-lane"><span style={{
          animationDuration: (8 + i % 7) + "s",
          animationDelay: -(i * 3.71) + "s"
        }}>{bits}</span></div>;
      })}
    </div><p className="label">Machine learning</p><h2>Model <em>studies.</em></h2>
    <div className="studies">{[
      ["Skin lesion classification","89.3%","I fine-tuned ResNet-50 to classify skin lesion images, using preprocessing and augmentation. My evaluation also recorded 93.3% precision and recall.","https://shorturl.at/IkdCw"],
      ["Phishing website detection","92.3%","I trained a CNN–LSTM model to classify websites from their HTML. Word-level and character-level inputs capture both the language and the structure of a page.","https://shorturl.at/3P3ZI"]
    ].map(([name,score,body,url])=><article key={name}><h3>{name}</h3><strong>{score}</strong><small>Classification accuracy</small><p>{body}</p><a href={url}>View project ↗</a></article>)}</div>
  </section>;
}
export function Background() {
  return <section className="gallery-track" id="beyond-code"><div className="story-gallery"><div className="gallery-heading"><div><p className="label">Education &amp; community</p><h2>Beyond <em>code.</em></h2></div><GalleryControls/></div><div className="story-rail" tabIndex={0} role="region" aria-label="Education and community gallery">
    {[
      ["2022–2028","Computer Science, BINUS University","I’m pursuing a bachelor’s degree in Jakarta Barat, with a GPA of 3.7 out of 4.0."],
      ["Team project","NASA Space Apps Challenge","I built a weather application backend around the NASA POWER API, handling date-range analysis, rainfall prediction and JSON export."],
      ["2024–2025","Peer mentoring, HIMTI","I helped fellow computer science students prepare for exams through study materials, group discussions and explanations of difficult topics."]
    ].map(([date,title,body],i)=><article key={title}><small>{date}</small><img src={"/gallery-"+["binus","weather","himti"][i]+".webp"} alt="" loading="lazy"/><h3>{title}</h3><p>{body}</p></article>)}</div></div>
  </section>;
}
