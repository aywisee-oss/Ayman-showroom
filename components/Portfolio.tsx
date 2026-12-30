'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { Reveal } from './Reveal';

export default function Portfolio(){
  const { ar }=useLang();
  return <section id="portfolio" className="bg-ivory py-20 sm:py-28 text-charcoal scroll-mt-20">
    <div className="mx-auto max-w-7xl px-6">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-charcoal/15 pb-6">
          <div>
            <p className="mb-4 text-sm font-medium text-charcoal/60">{ar?'محفظة الأعمال الإبداعية':'Creative portfolio'}</p>
            <h2 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">{ar?'أفكار تتحوّل إلى تجارب بصرية.':'Ideas made visible.'}</h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-4 rounded-full bg-[#293e30] px-6 py-3 text-sm font-medium text-white hover:bg-charcoal">{ar?'استكشف محفظة الأعمال':'Explore portfolio'}<ArrowUpRight size={19}/></Link>
        </div>
      </Reveal>
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {[{img:'a-hero.webp', name:'AYWISE', label: ar?'هوية عطر تصوّرية':'Concept fragrance identity'},{img:'c-bamboo-nature.webp',name:'COCOONZ',label:ar?'مفهوم إعلاني مستقل':'Independent advertising concept'}].map((w,i)=><Reveal key={w.name} delay={i*80}><Link href="/work" className="group block"><div className="relative aspect-[1.4] overflow-hidden bg-[#25372d]"><img loading="lazy" src={'/ayman-magazine/assets/images/'+w.img} alt={w.name+' — '+w.label} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ivory text-charcoal"><ArrowUpRight size={20}/></span></div><div className="flex items-center justify-between gap-3 border-b border-charcoal/15 py-4"><h3 className="text-xl font-semibold">{w.name}</h3><p className="text-sm text-charcoal/60">{w.label}</p></div></Link></Reveal>)}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-sm"><p className="text-charcoal/60">{ar?'20 عملًا بصريًا · 13 مشروعًا ومجموعة':'20 visual works · 13 projects & collections'}</p><Link href="/portfolio" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">{ar?'المجلة الإبداعية الكاملة':'Full creative magazine'}<ArrowUpRight size={16}/></Link></div>
    </div>
  </section>
}
