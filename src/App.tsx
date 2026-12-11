import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import GalleryHeading from './shaders/neuform-isolated/sources/gallery-heading'
import Skiper19Section from './components/skiper19'

const siteLinks = [
  { label: 'Story', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
]
const socialLinks = ['Instagram', 'TikTok', 'YouTube']
type ProjectPreview = {
  src: string
  alt: string
  label: string
  href: string
}

type ProjectGalleryImage = {
  src: string
  alt: string
  caption: string
}

type ProjectSlot = {
  number: string
  title: string
  note: string
  visual: string
  previews?: ProjectPreview[]
  links?: { label: string; href: string }[]
  animation?: string
  coverVideo?: string
  coverPoster?: string
  gallery?: ProjectGalleryImage[]
}

const projectSlots: ProjectSlot[] = [
  {
    number: '01',
    title: '霓虹天际线 · Neon Skyline',
    note: 'WebGL 跑酷游戏：穿过赛博屋顶、海上列车与无尽森林，在三条跑道间切换形态色，冲向 1000 米天际线。',
    visual: 'NEON / 07 · RUN THE SKYLINE',
    previews: [
      {
        src: './project-neon-intro.webp',
        alt: '霓虹天际线项目介绍网站预览',
        label: '项目介绍',
        href: 'https://neon-city-story.app.workbuddy.host/?sharecode=ALV45CQEM6',
      },
      {
        src: './project-neon-game.webp',
        alt: '霓虹天际线 WebGL 游戏网站预览',
        label: '游玩作品',
        href: 'https://asitakwa.github.io/-/',
      },
    ],
    links: [
      { label: '项目介绍 ↗', href: 'https://neon-city-story.app.workbuddy.host/?sharecode=ALV45CQEM6' },
      { label: '游玩作品 ↗', href: 'https://asitakwa.github.io/-/' },
    ],
    animation: './project-neon-runner.webp',
  },
  {
    number: '02',
    title: 'Pawgo',
    note: '智能宠物项圈产品动效，展示不同配色、设备屏幕状态与灯光反馈。',
    visual: 'SMART PET COLLAR · PRODUCT LOOP',
    coverVideo: './project-pawgo.mp4',
    coverPoster: './project-pawgo-poster.webp',
    gallery: [
      {
        src: './pawgo-collar.webp',
        alt: 'Pawgo 智能宠物项圈产品特写',
        caption: '产品特写 · 香槟色织带与 OLED 屏幕',
      },
      {
        src: './pawgo-wear.webp',
        alt: '金毛犬佩戴 Pawgo 智能项圈',
        caption: '佩戴场景 · 全天候舒适贴合',
      },
      {
        src: './pawgo-app-use.webp',
        alt: '主人通过手机 App 查看 Pawgo 数据',
        caption: '手机应用 · 实时定位与健康数据',
      },
      {
        src: './pawgo-app-ui.webp',
        alt: 'Pawgo 手机 App 界面展示',
        caption: 'App 界面 · 出行助手与行为记录',
      },
    ],
  },
]

const reveal = (open: boolean, from: 'translate-y-6' | 'translate-y-4' = 'translate-y-6') =>
  `transition-all duration-500 ease-out ${
    open ? 'translate-y-0 opacity-100' : `${from} opacity-0`
  }`

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = isOpen ? 'hidden' : previousOverflow

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-[#141414] font-hn text-cream">
      <main className="relative h-[100dvh] w-full overflow-hidden">
        <img
          src="https://motionsites.org/assets/prompt-media/92770d17c4bb85659a5c.webp"
          alt=""
          className="anim-fade-in absolute inset-0 h-full w-full object-cover"
        />

        <div
          className="anim-fade-up absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
          style={{ animationDelay: '500ms' }}
        >
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
            <span className="pr-[6vw]">Li YanYi &mdash; Portfolio&nbsp;</span>
            <span className="pr-[6vw]">Li YanYi &mdash; Portfolio&nbsp;</span>
          </div>
        </div>

        <div className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28" />

        <img
          src="./portrait.png"
          alt="Portrait"
          className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center sm:object-[center_10%]"
        />

        <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <a
            href="#about"
            className="anim-fade-up font-hn text-lg tracking-wide"
            style={{ animationDelay: '800ms' }}
          >
            Li YanYi
          </a>

          <div className="hidden items-start gap-16 sm:flex lg:gap-24">
            <span className="anim-fade-up text-sm" style={{ animationDelay: '900ms' }}>
              2026
            </span>

            <nav className="hidden flex-col gap-0.5 text-sm sm:flex" aria-label="Site index">
              {siteLinks.map(({ label, href }, index) => (
                <a
                  key={label}
                  href={href}
                  className="anim-fade-up transition-opacity duration-300 hover:opacity-60"
                  style={{ animationDelay: `${1000 + index * 80}ms` }}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="hidden flex-col gap-0.5 text-sm sm:flex" aria-label="Find me">
              {socialLinks.map((label, index) => (
                <a
                  key={label}
                  href="#"
                  className="anim-fade-up transition-opacity duration-300 hover:opacity-60"
                  style={{ animationDelay: `${1150 + index * 80}ms` }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
          <div className="anim-fade-up" style={{ animationDelay: '1400ms' }}>
            <div>Accounting Undergraduate</div>
            <div>ATB in Progress</div>
            <div>Li YanYi / 李彦颐</div>
          </div>
          <div className="anim-fade-up text-right" style={{ animationDelay: '1550ms' }}>
            <div>A portfolio by</div>
            <div>Li YanYi</div>
          </div>
        </footer>
      </main>

      <section id="about" className="relative bg-[#141414] px-6 pb-20 pt-24 sm:px-10 sm:pb-28 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.2em] text-cream/50">李彦颐 / Li YanYi</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-[1.4fr_0.6fr] sm:items-end sm:gap-16">
            <h2 className="text-[1.65rem] leading-[1.18] sm:text-5xl sm:leading-[1.14]">
              <span className="block">Accounting undergraduate,</span>
              <span className="block">ATB in progress.</span>
            </h2>
            <div className="max-w-xs text-sm leading-relaxed text-cream/60">
              <p>财务会计本科 · ATB 在读</p>
              <p className="mt-2">A personal archive of selected work.</p>
            </div>
          </div>
          <div className="mt-14 h-px w-full bg-cream/20 sm:mt-20" />
        </div>
      </section>

      <Skiper19Section />

      <GalleryHeading />

      <section id="works" className="relative bg-[#141414] px-6 pb-28 sm:px-10 sm:pb-40">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <h3 className="text-xs uppercase tracking-[0.2em] text-cream/50">Selected Work</h3>
            <span className="text-xs text-cream/40">02 Projects</span>
          </div>

          <div className="mt-10 flex flex-col gap-12 sm:mt-14 sm:gap-16">
            {projectSlots.map(({ number, title, note, visual, previews, links, animation, coverVideo, coverPoster, gallery }, index) => (
              <article
                key={number}
                className={`grid gap-6 sm:grid-cols-[1.05fr_0.95fr] sm:items-start sm:gap-12 ${
                  index > 0 ? 'border-t border-cream/10 pt-12 sm:pt-16' : ''
                }`}
              >
                <div>
                  {previews ? (
                    <div className="grid grid-cols-1 gap-3">
                      {previews.map(({ src, alt, label, href }) => (
                        <a
                          key={src}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative block aspect-video overflow-hidden border border-cream/15 bg-[#0b0f17] transition-colors duration-300 hover:border-cream/40"
                        >
                          <img
                            src={src}
                            alt={alt}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <span className="absolute bottom-0 left-0 bg-black/65 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-cream">
                            {label}
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : coverVideo ? (
                    <div className="aspect-[4/3] overflow-hidden border border-cream/15 bg-[#0b0f17]">
                      <video
                        src={coverVideo}
                        poster={coverPoster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-between border border-cream/15 bg-cream/[0.05] p-6 transition-colors duration-300 hover:border-cream/30 sm:p-8">
                      <span className="text-xs uppercase tracking-[0.2em] text-cream/40">{number}</span>
                      <span className="text-sm leading-relaxed text-cream/50">{visual}</span>
                    </div>
                  )}
                </div>

                <div className="sm:pt-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-xl sm:text-2xl">{title}</h4>
                    <span className="shrink-0 text-xs text-cream/40">2026</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-cream/50">{note}</p>
                  {links && (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      {links.map(({ label, href }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b border-cream/30 pb-0.5 transition-colors duration-300 hover:border-cream hover:opacity-60"
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  )}
                  {animation && (
                    <div className="mt-6 border border-cream/15 bg-[#0b0f17]">
                      <img
                        src={animation}
                        alt="霓虹天际线跑酷角色动态预览"
                        className="aspect-square w-full object-cover"
                      />
                    </div>
                  )}
                </div>

                {gallery && (
                  <div className="sm:col-span-2">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-cream/50">
                        Product Gallery · 产品图集
                      </span>
                      <span className="text-xs text-cream/30">{gallery.length} Images</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {gallery.map(({ src, alt, caption }) => (
                        <figure key={src}>
                          <div className="aspect-video overflow-hidden border border-cream/15 bg-[#0b0f17]">
                            <img
                              src={src}
                              alt={alt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                            />
                          </div>
                          <figcaption className="mt-2 text-xs leading-relaxed text-cream/40">
                            {caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div id="contact" className="mt-24 border-t border-cream/20 pt-8 text-sm text-cream/60">
            Contact details will be added here.
          </div>
        </div>
      </section>

      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 sm:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        aria-hidden={!isOpen}
        aria-label="Mobile menu"
        className={`fixed inset-y-0 right-0 z-40 w-[80%] max-w-sm bg-[#141414] px-8 py-10 text-cream transition-transform duration-[600ms] [transition-timing-function:cubic-bezier(0.76,0,0.24,1)] sm:hidden ${
          isOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
          className={`absolute right-6 top-6 z-50 text-cream transition-all duration-500 ${
            isOpen ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
          }`}
          style={{ transitionDelay: isOpen ? '300ms' : '0ms' }}
        >
          <X size={26} strokeWidth={1.5} />
        </button>

        <div className="mt-10 flex flex-col gap-12">
          <section>
            <h2
              className={`text-xs uppercase tracking-[0.2em] text-cream/50 ${reveal(isOpen, 'translate-y-4')}`}
              style={{ transitionDelay: isOpen ? '250ms' : '0ms' }}
            >
              Site Index
            </h2>
            <nav className="mt-6 flex flex-col gap-1 text-4xl leading-tight" aria-label="Site index">
              {siteLinks.map(({ label, href }, index) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className={reveal(isOpen, 'translate-y-6')}
                  style={{ transitionDelay: isOpen ? `${300 + index * 80}ms` : '0ms' }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </section>

          <section>
            <h2
              className={`text-xs uppercase tracking-[0.2em] text-cream/50 ${reveal(isOpen, 'translate-y-4')}`}
              style={{ transitionDelay: isOpen ? '500ms' : '0ms' }}
            >
              Find Me
            </h2>
            <div className="mt-5 flex max-w-xs flex-wrap gap-x-5 gap-y-2 text-sm">
              {socialLinks.map((label, index) => (
                <a
                  key={label}
                  href="#"
                  onClick={() => setIsOpen(false)}
                  className={reveal(isOpen, 'translate-y-4')}
                  style={{ transitionDelay: isOpen ? `${550 + index * 60}ms` : '0ms' }}
                >
                  {label}
                </a>
              ))}
            </div>
          </section>
        </div>
      </aside>

      <div
        className="anim-fade-up fixed right-6 top-6 z-50 sm:hidden"
        style={{ animationDelay: '900ms' }}
      >
        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className={`flex h-10 w-10 flex-col items-center justify-center transition-opacity duration-200 ${
            isOpen ? 'pointer-events-none opacity-0 delay-500' : 'opacity-100 delay-0'
          }`}
        >
          <span className="relative h-4 w-6">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-cream transition-all duration-[500ms] [transition-timing-function:cubic-bezier(0.76,0,0.24,1)] ${
                isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'rotate-0'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-cream transition-opacity duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-cream transition-all duration-[500ms] [transition-timing-function:cubic-bezier(0.76,0,0.24,1)] ${
                isOpen ? 'bottom-auto top-1/2 -translate-y-1/2 -rotate-45' : 'rotate-0'
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  )
}
