'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import styles from './work.module.css';

type Local = { ar: string; en: string };
type Category = 'identity' | 'campaign' | 'information' | 'digital' | 'editorial';
type Picture = { file: string; caption: Local };
type Project = { id: string; title: Local; category: Category; summary: Local; kind: 'concept' | 'experience' | 'study'; images: Picture[]; fit?: 'contain'; tone?: string; feature?: boolean };
const L = (ar: string, en: string): Local => ({ ar, en });
const P = (file: string, ar: string, en: string): Picture => ({ file, caption: L(ar, en) });
const base = '/ayman-magazine/assets/images/';
const cats: Record<Category, Local> = {
  identity: L('هوية وشعارات', 'Identity & marks'),
  campaign: L('إخراج إعلاني', 'Art direction'),
  information: L('إنفوجرافيك', 'Information design'),
  digital: L('تسويق رقمي', 'Digital marketing'),
  editorial: L('تصميم تحريري', 'Editorial design')
};
const kinds = {
  concept: L('مشروع تصوّري', 'Concept project'),
  experience: L('دراسة خبرة مهنية', 'Professional case study'),
  study: L('مشروع شخصي', 'Personal project')
};
const logos: Project[] = [
  ['sanad', 'سند', 'SANAD', 'استشارات — ثبات وسند بخط صاعد.', 'Consulting — a rising calligraphic mark suggesting stability.'],
  ['riwaq', 'رواق', 'RIWAQ', 'تصميم داخلي — قوس معماري بروح الرواق.', 'Interiors — an architectural arch translated into an Arabic mark.'],
  ['lujain', 'لُجين', 'LUJAIN', 'مجوهرات — قطرة نور بلمعان كالماس.', 'Jewelry — a luminous droplet with diamond-like character.'],
  ['sukoon', 'سكون', 'SUKOON', 'عافية — انسياب هادئ كالنسمة.', 'Wellness — a flowing, calm calligraphic form.'],
  ['ufuq', 'أفق', 'UFUQ', 'استوديو إبداعي — اتساع نحو الأفق.', 'Creative studio — a mark opening toward the horizon.'],
  ['tiryaq', 'ترياق', 'TIRYAQ', 'عطور — تعبير خطّي مستوحى من النار والدخان.', 'Fragrance — a calligraphic expression inspired by fire and smoke.'],
].map(([id, ar, en, descAr, descEn]): Project => ({
  id, title: L(ar, en), category: 'identity', kind: 'study', summary: L(descAr, descEn), fit: 'contain', tone: '#181c19', images: [P('logo-' + id + '.png', ar + ' — الشعار', en + ' — mark')]
}));
const projects: Project[] = [
  { id: 'aywise', title: L('AYWISE — هوية عطر', 'AYWISE — fragrance identity'), category:'identity', kind:'concept', feature:true, tone:'#24372c', summary:L('تصوّر لهوية عطر فاخر يجمع بين المونوغرام الخطّي، وتصميم العبوة، ومشاهد مستوحاة من الطبيعة. علامة خيالية وليست منتجًا تجاريًا.', 'A conceptual fragrance identity combining a calligraphic monogram, packaging and nature-inspired art direction. A fictional brand, not a commercial product.'), images:[P('a-hero.webp','الإعلان الرئيسي','Hero campaign'),P('a-packaging.webp','تصميم العبوة','Packaging'),P('a-notes.webp','الطابع العطري والمكونات','Fragrance notes'),P('a-board.webp','لوحة الهوية والإعلان','Identity board')] },
  { id:'cocoonz', title:L('COCOONZ — ما وراء الراحة','COCOONZ — beyond comfort'), category:'campaign', kind:'concept', feature:true, tone:'#26382d', summary:L('مفهوم إعلاني شخصي لمراتب Bamboo وOxygen، يربط الراحة بالطبيعة عبر الإخراج السينمائي والدمج البصري والنصوص العربية. عمل مستقل بمساعدة الذكاء الاصطناعي، وليس حملة رسمية للعلامة.', 'An independent advertising concept for Bamboo and Oxygen mattresses, connecting comfort with nature through cinematic art direction, compositing and Arabic copy. AI-assisted personal work; not an official brand campaign.'), images:[P('c-bamboo-nature.webp','Bamboo — قوة طبيعية لنوم أعمق','Bamboo — natural strength for deeper sleep'),P('c-bamboo-power.webp','Bamboo — قوة طبيعية تحتضن الراحة','Bamboo — natural power embraces comfort'),P('c-oxygen.webp','Oxygen — تنفّس عمق الراحة','Oxygen — breathe into comfort')] },
  ...logos,
  { id:'self', title:L('تطوير الذات','Personal development'), category:'information', kind:'study', fit:'contain', tone:'#e9e4d9', summary:L('خارطة بصرية للممارسات اليومية وتطوير العادات وتنظيم الأهداف؛ تحويل المحتوى إلى تسلسل سهل القراءة.', 'A visual roadmap for daily habits, personal growth and goal-setting, translating content into a readable sequence.'), images:[P('i-self.webp','خارطة عملية لتطوير الذات','Personal growth roadmap')] },
  { id:'business', title:L('إدارة الأعمال','Business administration'), category:'information', kind:'study', fit:'contain', tone:'#e9e4d9', summary:L('شرح بصري لوظائف الإدارة والتفكير الاستراتيجي وإدارة الموارد، من الفكرة إلى النمو.', 'A visual explanation of management functions, strategic thinking and resource management, from idea to growth.'), images:[P('i-business.webp','من الفكرة إلى النمو','From idea to growth')] },
  { id:'marketing', title:L('COCOONZ — التسويق الرقمي','COCOONZ — digital marketing'), category:'digital', kind:'experience', fit:'contain', tone:'#e6e4dc', summary:L('عرض مصوّر للخبرة في التخطيط التسويقي والإعلانات الرقمية وتحسين محركات البحث والمحتوى ودعم المبيعات، دون إضافة أرقام أداء غير موثقة.', 'An illustrated account of experience in marketing planning, digital advertising, SEO, content and sales support, without unverified performance claims.'), images:[P('d-case.webp','دراسة حالة التسويق الرقمي','Digital marketing case study')] },
  { id:'ecommerce', title:L('COCOONZ — تجربة المتجر','COCOONZ — e-commerce experience'), category:'digital', kind:'experience', fit:'contain', tone:'#e6e4dc', summary:L('دراسة مصوّرة لرحلة العميل وإدارة المتجر الإلكتروني، تركز على الوصول إلى المنتجات ومقارنة الخيارات والثقة والتوافق مع الجوال.', 'An illustrated look at the e-commerce journey and store management, focusing on discovery, comparison, trust and mobile usability.'), images:[P('d-ecom.webp','دراسة تجربة التجارة الإلكترونية','E-commerce case study')] },
  { id:'editorial', title:L('رحلتي نحو التطور','A journey of growth'), category:'editorial', kind:'study', fit:'contain', tone:'#ddd6c8', summary:L('ثلاث لوحات تحريرية شخصية تجمع بين السرد البصري والطباعة وتقديم الخبرات والطموح.', 'Three personal editorial designs combining visual storytelling, typography, experience and ambition.'), images:[P('p-brief.webp','نبذة بصرية شخصية','Visual introduction'),P('p-journey.webp','رحلتي نحو التطور والنجاح','Journey of growth'),P('p-ambition.webp','الطموح المستمر','Continued ambition')] },
];
const copy = {
 ar: {label:'محفظة الأعمال', heading:'أفكار تتحوّل إلى تجارب بصرية.', intro:'أيمن الحسام — تصميم إبداعي، هويات بصرية، إخراج فني وتجارب رقمية.', works:'استكشف الأعمال', career:'المسيرة المهنية', magazine:'المجلة الإبداعية', selected:'أعمال مختارة', all:'الكل', count:'مشروعًا / مجموعة', pieces:'عملًا بصريًا', view:'استكشف المشروع', images:'الأعمال', prev:'السابق', next:'التالي', close:'إغلاق', contact:'لنعمل معًا', line:'أرحّب بالفرص الإبداعية والمهنية.', email:'البريد الإلكتروني', footer:'أيمن الحسام · الرياض', note:'تُميّز المشاريع التصوّرية والشخصية عن دراسات الخبرة المهنية.'},
 en: {label:'Creative portfolio', heading:'Ideas made visible.', intro:'Ayman Al Hussam — creative design, visual identities, art direction and digital experiences.', works:'Explore work', career:'Career', magazine:'Creative magazine', selected:'Selected work', all:'All', count:'projects & collections', pieces:'visual works', view:'Explore project', images:'Works', prev:'Previous', next:'Next', close:'Close', contact:'Let’s work together.', line:'Open to creative and professional opportunities.', email:'Email me', footer:'Ayman Al Hussam · Riyadh', note:'Personal and conceptual projects are distinguished from professional case studies.'}
};
export default function WorkPage() {
  const { lang, setLang } = useLang();
  const t = copy[lang], ar = lang === 'ar';
  const [filter, setFilter] = useState<'all' | Category>('all');
  const [active, setActive] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const filtered = projects.filter(p => filter === 'all' || p.category === filter);
  const pieces = filtered.reduce((total, p) => total + p.images.length, 0);
  const open = (project: Project) => {
    opener.current = document.activeElement as HTMLElement | null;
    setActive(project); setIndex(0);
  };
  const close = () => { dialog.current?.close(); setActive(null); opener.current?.focus(); };
  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
    if (!active) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = old; };
  }, [active]);
  const move = (n: number) => active && setIndex(i => (i + n + active.images.length) % active.images.length);
  function card(p: Project, i: number) {
    return <button type="button" key={p.id} onClick={() => open(p)} className={styles.card} data-feature={p.feature && filter === 'all' ? 'true' : undefined} style={{animationDelay: Math.min(i * 35, 210) + 'ms'}}>
      <span className={styles.imageWrap} style={{background:p.tone || '#252522'}}>
        <img src={base+p.images[0].file} alt={p.images[0].caption[lang]} loading={i<2 ? 'eager' : 'lazy'} decoding="async" className={p.fit ? styles.contain : styles.cover}/>
        <span className={styles.openIcon} aria-hidden="true"><ArrowUpRight size={20}/></span>
      </span>
      <span className={styles.cardInfo}>
        <span className={styles.cardCat}>{cats[p.category][lang]} · {kinds[p.kind][lang]}</span>
        <span className={styles.cardTitle}>{p.title[lang]}</span>
        <span className={styles.cardMeta}>{ar ? (p.images.length===1 ? 'صورة واحدة' : p.images.length+' صور') : (p.images.length===1 ? '1 work' : p.images.length+' works')}</span>
      </span>
    </button>;
  }
  return <main dir={ar?'rtl':'ltr'} className={styles.page}>
    <header className={styles.header}>
      <Link href="/" className={styles.wordmark}>AYMAN <span>AL HUSSAM</span></Link>
      <nav aria-label={ar?'التنقل':'Navigation'} className={styles.nav}>
        <a href="#selected">{t.label}</a>
        <Link href="/#experience">{t.career}</Link>
        <Link href="/portfolio">{t.magazine}</Link>
      </nav>
      <button className={styles.lang} onClick={()=>setLang(ar?'en':'ar')} aria-label={ar?'Switch to English':'التبديل إلى العربية'}>{ar?'EN':'عربي'}</button>
    </header>
    <div className={styles.shell}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>{t.label}</p>
          <h1>{t.heading}</h1>
          <p className={styles.intro}>{t.intro}</p>
          <a className={styles.cta} href="#selected">{t.works}<ArrowDown size={19}/></a>
        </div>
        <button className={styles.heroImage} onClick={()=>open(projects[0])} aria-label={projects[0].title[lang]}>
          <img src={base+'a-hero.webp'} alt={projects[0].images[0].caption[lang]} fetchPriority="high"/>
          <span className={styles.heroCap}><span dir="ltr">AYWISE / EAU DE PARFUM</span><ArrowUpRight size={19}/></span>
        </button>
      </section>
      <section id="selected" className={styles.selected}>
        <div className={styles.sectionHeading}>
          <h2>{t.selected}</h2>
          <p aria-live="polite">{ar ? (filtered.length===1 ? 'مشروع واحد' : filtered.length+' مشروعًا / مجموعة') : (filtered.length===1 ? '1 project' : filtered.length+' projects & collections')} · {ar ? (pieces===1 ? 'عمل بصري واحد' : pieces+' عملًا بصريًا') : (pieces===1 ? '1 visual work' : pieces+' visual works')}</p>
        </div>
        <div className={styles.filters} aria-label={t.selected}>
          <button type="button" aria-pressed={filter==='all'} onClick={()=>setFilter('all')}>{t.all}</button>
          {(Object.keys(cats) as Category[]).map(c=><button key={c} type="button" aria-pressed={filter===c} onClick={()=>setFilter(c)}>{cats[c][lang]}</button>)}
        </div>
        <p className={styles.note}>{t.note}</p>
        <div className={styles.grid} key={filter}>{filtered.map(card)}</div>
      </section>
      <footer className={styles.footer}>
        <div><h2>{t.contact}</h2><p>{t.line}</p></div>
        <div className={styles.footerLinks}><a href="mailto:aywisee@gmail.com">{t.email}<ArrowUpRight size={19}/></a><Link href="/portfolio">{t.magazine}<ArrowUpRight size={19}/></Link><Link href="/#experience">{t.career}<ArrowUpRight size={19}/></Link></div>
        <small>{t.footer}</small>
      </footer>
    </div>
    <dialog ref={dialog} className={styles.dialog} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}} onKeyDown={e=>{if(active && e.key==='ArrowRight') move(ar?-1:1);if(active && e.key==='ArrowLeft') move(ar?1:-1);}} aria-labelledby="work-title">
      {active && <article className={styles.detail}>
        <div className={styles.detailHeader}>
          <div><p className={styles.cardCat}>{cats[active.category][lang]} · {kinds[active.kind][lang]}</p><h2 id="work-title">{active.title[lang]}</h2></div>
          <button className={styles.close} onClick={close} aria-label={t.close} autoFocus><X size={24}/></button>
        </div>
        <p className={styles.summary}>{active.summary[lang]}</p>
        <div className={styles.detailImage} style={{background:active.tone || '#eee'}}><img src={base+active.images[index].file} alt={active.images[index].caption[lang]}/></div>
        <div className={styles.detailNav}>
          <div><strong>{active.images[index].caption[lang]}</strong><span>{index+1} / {active.images.length}</span></div>
          {active.images.length>1 && <div className={styles.arrows}><button onClick={()=>move(-1)} aria-label={t.prev}>{ar?<ArrowRight size={20}/>:<ArrowLeft size={20}/>}</button><button onClick={()=>move(1)} aria-label={t.next}>{ar?<ArrowLeft size={20}/>:<ArrowRight size={20}/>}</button></div>}
        </div>
        {active.images.length>1 && <div className={styles.thumbs}>{active.images.map((p,i)=><button key={p.file} onClick={()=>setIndex(i)} aria-pressed={index===i} aria-label={p.caption[lang]} style={{background:active.tone}}><img src={base+p.file} alt=""/></button>)}</div>}
      </article>}
    </dialog>
  </main>;
}
