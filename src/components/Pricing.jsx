import React from 'react'

const Plan = ({ title, price, features, popular }) => (
  <div className={"p-8 rounded-2xl border transition-colors " + (popular ? 'border-indigo-500/50 bg-neutral-100/50 dark:bg-neutral-900/50 shadow-[0_0_40px_rgba(99,102,241,0.05)] transform md:-translate-y-4' : 'bg-neutral-100/20 dark:bg-neutral-900/20') + ' dark:border-white/10'}>
    {popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-medium text-white">Most Popular</div>}
    <h3 className="text-lg font-medium mb-2 text-black dark:text-white">{title}</h3>
    <div className="text-3xl font-medium mb-6 text-black dark:text-white">{price} <span className="text-sm text-neutral-500 dark:text-neutral-400 font-normal">/mo</span></div>
    <ul className="space-y-4 mb-8 text-sm text-neutral-700 dark:text-neutral-300">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-black dark:bg-white"></span>{f}</li>
      ))}
    </ul>
    <button className={"w-full py-2.5 rounded-lg text-sm font-medium " + (popular ? 'bg-black text-white dark:bg-white dark:text-black' : 'border text-black dark:text-white dark:border-white/10')}> {popular ? 'Get Started' : title === 'Starter' ? 'Start Free' : 'Contact Sales'}</button>
  </div>
)

export default function Pricing(){
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-32">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-medium tracking-tight mb-4 text-black dark:text-white">Transparent Pricing</h2>
        <p className="text-neutral-600 dark:text-neutral-400">Scale your team without hidden fees.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
        <Plan title="Starter" price="$0" features={["Small teams","Community support","Limited listings"]} />
        <Plan title="Growth" price="$299" features={["Priority listings","Dedicated support","Analytics"]} popular />
        <Plan title="Enterprise" price="Custom" features={["SAML SSO","Enterprise SLA","Volume pricing"]} />
      </div>
    </section>
  )
}
