import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { LinkButton } from '../components/ui/LinkButton'

export default function Landing01AgencyPage() {
  return (
    <div className="min-h-screen bg-white text-[#161C2D]">
      <header className="bg-[#F4F7FA]">
        <Container className="flex h-[50px] items-center justify-between">
          <Link
            to="/"
            className="text-[24px] font-bold tracking-[-0.133333px]"
            style={{ fontFamily: 'var(--font-brand)' }}
          >
            Brainwave.io
          </Link>
          <nav className="hidden items-center gap-8 text-[15px] font-bold leading-[26px] tracking-[-0.1px] text-[#161C2D] md:flex">
            <a className="hover:opacity-80 transition-opacity" href="#demos">
              Demos
            </a>
            <a className="hover:opacity-80 transition-opacity" href="#pages">
              Pages
            </a>
            <a className="hover:opacity-80 transition-opacity" href="#support">
              Support
            </a>
            <a className="hover:opacity-80 transition-opacity" href="#contact">
              Contact
            </a>
          </nav>
          <LinkButton
            href="#get-theme"
            className="h-[50px] w-[209px] px-6 text-[15px] leading-[26px] tracking-[-0.1px]"
          >
            Get this theme
          </LinkButton>
        </Container>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#F4F7FA]">
          <Container className="grid items-start gap-10 pb-16 pt-14 lg:grid-cols-2 lg:gap-14">
            <div className="pt-2">
              <div
                className="text-[13px] font-bold uppercase tracking-[1.625px] text-[#F54B4B]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Let’s shift your business
              </div>

              <h1
                className="mt-6 text-[44px] font-bold leading-[1.08] tracking-[-2px] text-[#161C2D] sm:text-[54px] lg:text-[60px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Shift your business fast with Shade Pro.
              </h1>
              <p
                className="mt-6 max-w-[520px] text-[19px] leading-8 tracking-[-0.2px] text-[color:var(--color-muted)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                With lots of unique blocks, you can easily build a page without
                coding. Build your next consultancy website within few minutes.
              </p>

              <div className="mt-10">
                <Button className="h-[59px] w-[220px]" size="lg">
                  Get started a project
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end">
              <img
                src="./assets/images/hero-headshot.png"
                alt="Smiling person"
                className="h-auto w-full max-w-[463px] rounded-full"
              />
              <img
                src="./assets/icons/hero-waves.svg"
                alt=""
                className="pointer-events-none absolute bottom-6 right-10 h-auto w-[26px] opacity-100"
                aria-hidden="true"
              />
            </div>
          </Container>
        </section>

        <section id="features" className="bg-[#F4F7FA]">
          <Container className="py-16">
            <div className="mx-auto max-w-[589px] text-center">
              <div
                className="text-[13px] font-bold uppercase tracking-[1.625px] text-[#F54B4B]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Why choose us
              </div>
              <h2
                className="mt-6 text-[30px] font-bold leading-[1.25] tracking-[-1.2px] text-[#161C2D] sm:text-[36px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                People choose us because we serve the best for everyone
              </h2>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-14">
              {[
                {
                  title: 'Dedicated project manager',
                  icon: './assets/icons/icon-contact.svg',
                  bg: 'rgba(71, 59, 240, 0.1)',
                },
                {
                  title: 'Organized tasks',
                  icon: './assets/icons/icon-layers.svg',
                  bg: 'rgba(245, 75, 75, 0.1)',
                },
                {
                  title: 'Easy feedback sharing',
                  icon: './assets/icons/icon-chat.svg',
                  bg: 'rgba(104, 213, 133, 0.1)',
                },
                {
                  title: 'Never miss deadline',
                  icon: './assets/icons/icon-timelapse.svg',
                  bg: 'rgba(22, 28, 45, 0.1)',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-7">
                  <div
                    className="flex h-[79px] w-[79px] shrink-0 items-center justify-center rounded-[15px]"
                    style={{ background: item.bg }}
                  >
                    <img
                      src={item.icon}
                      alt=""
                      className="h-9 w-9"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <div
                      className="text-[21px] font-bold leading-8 tracking-[-0.5px] text-[#161C2D]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </div>
                    <p
                      className="mt-3 max-w-[300px] text-[17px] leading-[29px] tracking-[-0.2px] text-[color:var(--color-muted)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      With lots of unique blocks, you can easily build a page
                      without coding. Build your next landing page.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white">
          <Container className="py-10">
            <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4">
              <img
                src="./assets/ground_truth/landing/01-agency.png"
                alt="01-Agency full frame reference"
                className="h-auto w-full rounded-xl bg-white"
                loading="lazy"
              />
            </div>
          </Container>
        </section>
      </main>
    </div>
  )
}
