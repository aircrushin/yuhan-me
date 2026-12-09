import { Link } from '@tanstack/react-router'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import type { Profile, Repo } from '#/db/schema'
import { pickLocaleField } from '#/lib/i18n'
import { getLocale } from '#/paraglide/runtime'
import { m } from '#/paraglide/messages'

interface HeroProps {
  profile: Profile | null
}

export function Hero({ profile }: HeroProps) {
  const zh = getLocale() === 'zh'
  const facts = [
    { value: '100M+', label: zh ? '个人艺人账号累计播放量' : 'Streams across my artist accounts' },
    { value: '10+', label: zh ? '探索过的国家' : 'Countries explored' },
    { value: 'MSc', label: zh ? '人工智能硕士 · Monash' : 'Artificial Intelligence · Monash' },
  ]

  return (
    <section id="home" className="editorial-hero" aria-labelledby="home-title">
      <div className="page-wrap">
        <div className="editorial-masthead">
          <span>HENRY FU / AIRCRUSHIN</span>
          <span>{zh ? '独立创造者 · 公开构建' : 'Independent creator / Building in public'}</span>
          <span>01 / INTRO</span>
        </div>
        <div className="editorial-hero-grid">
          <div className="editorial-hero-main">
            <p className="editorial-eyebrow">{zh ? 'AI 开发者 · 独立开发 · 音乐创作' : 'AI builder / Indie developer / Music maker'}</p>
            <h1 id="home-title" className="editorial-headline" lang={zh ? 'zh' : 'en'}>
              {zh ? <>用创造力，<br />构建<span>自由。</span></> : <>Building products.<br />Building <span>freedom.</span></>}
            </h1>
            <p className="editorial-intro">
              {zh ? '我是 Henry，一名 AI 硕士、独立开发者和电子音乐创作者。我用技术把想法变成产品，公开记录创造、商业实验与成长。' : 'I’m Henry, an AI graduate, independent developer and electronic music creator. I turn ideas into products and share what I learn about building, business and creative independence.'}
            </p>
            <div className="editorial-actions">
              <Link to="/projects" className="editorial-action-primary">{zh ? '探索我的作品' : 'Explore my work'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link to="/blog" className="editorial-action-secondary">{zh ? '阅读我的笔记' : 'Read my notes'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <aside className="editorial-identity" aria-label={zh ? '个人名片' : 'About the creator'}>
            <div className="editorial-identity-top"><span>FIELD NOTES</span><span>NO. 001</span></div>
            <div className="editorial-identity-art">
              {profile?.avatarUrl ? <img src={profile.avatarUrl} alt="Henry Fu" width={320} height={320} /> : <span aria-hidden="true">HF<span>.</span></span>}
            </div>
            <div className="editorial-identity-bottom">
              <div><strong>Henry Fu</strong><p>{profile?.location || 'Chengdu, China'}</p></div>
              <Link to="/contact" className="editorial-contact" aria-label={zh ? '联系我' : 'Get in touch'}><ArrowUpRight size={22} aria-hidden="true" /></Link>
            </div>
          </aside>
        </div>
        <dl className="editorial-facts">
          {facts.map((fact) => <div key={fact.value}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
        <a href="#about" className="editorial-scroll"><ArrowDown size={15} aria-hidden="true" />{zh ? '关于我与我的探索' : 'More about my journey'}</a>
      </div>
    </section>
  )
}

interface RepoTeaserListProps {
  repos: Repo[]
}

export function HeroRepoTeasers({ repos }: RepoTeaserListProps) {
  if (repos.length === 0) return null
  return (
    <section className="page-wrap mt-2">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {repos.slice(0, 4).map((repo) => (
          <Link key={repo.githubId} to="/projects" className="surface-card group flex flex-col gap-2 px-4 py-3 text-sm">
            <span className="font-medium text-[color:var(--sea-ink)]">
              {pickLocaleField(repo, 'customTitle') || repo.name}
            </span>
            <span className="line-clamp-2 text-xs text-[color:var(--sea-ink-soft)]">
              {pickLocaleField(repo, 'customDescription') || repo.description || m.project_details_soon()}
            </span>
            <span className="mt-auto inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[color:var(--lagoon-deep)] opacity-80 group-hover:opacity-100">
              {repo.language || m.project_type_fallback()} <ArrowUpRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
