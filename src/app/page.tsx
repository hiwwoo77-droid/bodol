import Image from "next/image";
import {
  Clock3,
  Mail,
  MapPin,
  ScrollText,
  Sparkles,
  Star,
  WandSparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { InquiryForm } from "@/components/contact/InquiryForm";

const historyMoments = [
  {
    year: "2015",
    title: "고깔모자의 첫 바느질",
    description:
      "보돌이가 오래된 천과 별가루 실을 모아 첫 번째 마법주머니를 만들었습니다. 잃어버린 하루의 기분을 다시 꺼내 쓰는 작은 도구였죠.",
  },
  {
    year: "2019",
    title: "아뜰리에의 문을 열다",
    description:
      "기성품 대신 손의 온도가 남는 도구를 만들기 위해, 손님의 취향과 사연을 듣고 제작하는 예약 공방 형식으로 문을 열었습니다.",
  },
  {
    year: "2026",
    title: "도시 한복판의 마법가게",
    description:
      "전시와 판매, 주문 제작, 작은 협업 프로젝트를 함께 운영하며 동화적이지만 오래 쓸 수 있는 생활용 마법도구를 소개하고 있습니다.",
  },
];

const projects = [
  {
    name: "새벽길 길찾기 램프",
    category: "Direction Charm",
    image: "/artwork/lamp.png",
    price: "68,000원부터",
    lead: "제작 5일",
    description:
      "늦은 밤 귀갓길이 길게 느껴지는 사람을 위한 손바닥 램프. 은은한 노란빛이 손의 방향을 먼저 잡아주고, 침대 옆 무드등으로도 오래 남습니다.",
  },
  {
    name: "기억 보관 유리병",
    category: "Memory Vessel",
    image: "/artwork/jar.png",
    price: "52,000원부터",
    lead: "맞춤 각인 가능",
    description:
      "편지, 꽃잎, 티켓처럼 사소한 물건을 장면째 보관하는 유리병. 선물용 주문이 가장 많고, 기념일 문장을 병목에 새겨 넣을 수 있습니다.",
  },
  {
    name: "휴일 연장 티스푼",
    category: "Domestic Ritual",
    image: "/artwork/spoon.png",
    price: "39,000원부터",
    lead: "2개 세트 가능",
    description:
      "차를 젓는 시간만큼 호흡이 길어지도록 만든 작은 의식용 티스푼. 집에 돌아온 저녁의 리듬을 천천히 바꾸는 용도로 사랑받는 작업입니다.",
  },
];

const atelierNotes = [
  "오래 곁에 둘 수 있는 재료",
  "예약 기반 주문 제작",
  "선물용 문장 각인 가능",
];

const contacts = [
  {
    icon: Mail,
    label: "Owl Post",
    value: "bodoriatelier@magicshop.kr",
  },
  {
    icon: MapPin,
    label: "Atelier",
    value: "서울 어딘가, 반짝이는 골목의 2층",
  },
  {
    icon: Clock3,
    label: "Open Hours",
    value: "수요일-일요일, 오후 1시-8시",
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <section className="relative min-h-screen border-b border-black/10 px-6 pb-16 pt-6 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <header className="flex flex-col gap-5 py-4 md:flex-row md:items-center md:justify-between">
            <a href="#top" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#1a1417] shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
                <Sparkles className="h-5 w-5 text-brand-700" />
              </div>
              <div>
                <p className="font-[var(--font-display)] text-lg font-bold text-[#f5dfb7]">
                  보돌이네 마법가게
                </p>
                <p className="text-xs uppercase tracking-[0.24em] text-[#9a8a78]">
                  Hat Atelier
                </p>
              </div>
            </a>

            <nav className="flex flex-wrap items-center gap-3 text-sm text-[#c8beb3] md:gap-6">
              {[
                ["#about", "About"],
                ["#history", "History"],
                ["#projects", "Project"],
                ["#contact", "Contact"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition-colors hover:text-[#f3cc87] md:border-none md:bg-transparent md:px-0 md:py-0"
                >
                  {label}
                </a>
              ))}
            </nav>
          </header>

          <div
            id="top"
            className="grid items-center gap-10 lg:min-h-[calc(100vh-164px)]"
          >
            <AnimatedSection delay={0.12} className="relative">
              <div className="relative overflow-hidden rounded-[32px] border border-[#2d2326] bg-[#080708] shadow-[0_30px_70px_rgba(0,0,0,0.32)]">
                <Image
                  src="/artwork/hero.png"
                  alt="보돌이네 마법가게 아뜰리에 일러스트"
                  width={1400}
                  height={1600}
                  priority
                  className="h-auto min-h-[72vh] w-full object-cover object-center opacity-58"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(0,0,0,0.28)_52%,rgba(0,0,0,0.78)_100%)]" />
                <div className="absolute left-1/2 top-[18%] h-px w-[72%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,243,214,0.95),transparent)] opacity-80" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6b5840] bg-[#171214]/80 px-4 py-2 text-sm text-[#cbb089] backdrop-blur-sm">
                    <WandSparkles className="h-4 w-4 text-brand-600" />
                    고깔모자 아뜰리에에서 태어난 작은 생활 마법도구
                  </p>
                  <h1 className="gold-glow font-[var(--font-display)] text-[4.5rem] font-bold leading-[0.9] md:text-[8.5rem] lg:text-[11rem]">
                    BODORI&apos;S
                    <br />
                    MAGICAL
                    <br />
                    OBJET
                  </h1>
                  <p className="mt-5 text-xl tracking-[0.5em] text-[#efd7b0] md:text-2xl">
                    보 돌 이 네 마 법 가 게
                  </p>
                  <div className="mt-8 h-px w-[62%] max-w-4xl bg-[linear-gradient(90deg,transparent,rgba(246,222,176,0.9),transparent)]" />
                  <p className="mt-8 max-w-2xl text-base leading-8 text-[#d4cabf] md:text-lg">
                    {siteConfig.tagline}. 선물, 주문 제작, 전시 프로젝트를 통해
                    잊고 지나친 감각을 다시 손안에 올려두는 공방형 상점입니다.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Button
                      href="#projects"
                      size="lg"
                      className="rounded-full px-8 shadow-[0_16px_40px_rgba(111,68,171,0.28)]"
                    >
                      대표 도구 보기
                    </Button>
                    <Button
                      href="#contact"
                      variant="secondary"
                      size="lg"
                      className="rounded-full border border-[#7e694c] bg-black/40 px-8 text-[#f0ddbe] hover:bg-black/60"
                    >
                      문의 남기기
                    </Button>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-3 p-5 md:p-6">
                  {atelierNotes.map((note) => (
                    <div
                      key={note}
                      className="rounded-2xl border border-white/10 bg-black/38 px-4 py-4 text-sm text-[#d8cec4] shadow-[0_14px_28px_rgba(0,0,0,0.18)] backdrop-blur-sm"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-20 md:px-10 lg:px-16">
        <AnimatedSection className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[#c3aa84]">About</p>
            <h2 className="gold-glow mt-4 font-[var(--font-display)] text-4xl font-bold md:text-5xl">
              물건이 아니라
              <br />
              장면을 건네는 가게
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="paper-card rounded-[28px] p-7">
              <p className="text-sm uppercase tracking-[0.18em] text-brand-700">Philosophy</p>
              <p className="mt-4 text-base leading-8 text-[#55423d]">
                보돌이네 마법가게의 도구들은 세상을 크게 바꾸지 않습니다. 대신
                밤의 방향, 차 한 잔의 온도, 기억을 꺼내는 손짓 같은 아주 사소한
                순간을 조금 더 또렷하게 만듭니다.
              </p>
            </div>
            <div className="rounded-[28px] border border-[#3a2e2a] bg-[#110e10] p-7 text-[#f7e9d5] shadow-[0_18px_40px_rgba(0,0,0,0.24)]">
              <p className="text-sm uppercase tracking-[0.18em] text-[#f5cc8a]">Craft</p>
              <p className="mt-4 text-base leading-8 text-[#f2e3d0]">
                가죽, 유리, 실, 금속, 종이처럼 오래 곁에 둘 수 있는 재료를 고르고,
                선물로 건네도 어색하지 않은 색과 결로 마무리합니다.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <section
        id="history"
        className="border-y border-white/6 bg-[#090809] px-6 py-20 md:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-[0.24em] text-[#c3aa84]">History</p>
            <h2 className="gold-glow mt-4 font-[var(--font-display)] text-4xl font-bold md:text-5xl">
              고깔모자 아뜰리에의 시간
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {historyMoments.map((moment, index) => (
              <AnimatedSection
                key={moment.year}
                delay={index * 0.08}
                className="paper-card rounded-[28px] p-7"
              >
                <div className="flex items-center gap-3">
                  <ScrollText className="h-5 w-5 text-brand-700" />
                  <p className="text-sm uppercase tracking-[0.22em] text-[#8a6a59]">
                    {moment.year}
                  </p>
                </div>
                <h3 className="mt-6 font-[var(--font-display)] text-2xl font-bold text-[#2f1d20]">
                  {moment.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-[#5c4a44]">
                  {moment.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 py-20 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#c3aa84]">Project</p>
              <h2 className="gold-glow mt-4 font-[var(--font-display)] text-4xl font-bold md:text-5xl">
                오래 기억되는 대표 마법도구
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[#cfc4b7]">
              주문 제작과 선물 상담에서 특히 자주 고르는 작업들입니다. 각 도구는
              누군가의 생활 장면을 상상하는 일에서부터 시작됩니다.
            </p>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <AnimatedSection
                key={project.name}
                delay={index * 0.08}
                className="overflow-hidden rounded-[28px] border border-[#2f2528] bg-[#0e0c0f] shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
              >
                <div className="relative">
                  <Image
                    src={project.image}
                    alt={project.name}
                    width={900}
                    height={700}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#fff0c5] backdrop-blur-sm">
                    {project.category}
                  </div>
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#f5dfb7]">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#c0a784]">
                        {project.price} · {project.lead}
                      </p>
                    </div>
                    <Star className="mt-1 h-5 w-5 shrink-0 text-brand-700" />
                  </div>
                  <p className="mt-4 text-base leading-8 text-[#d2c6bc]">
                    {project.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-black/10 bg-[#2a1820] px-6 py-20 text-[#f6eadf] md:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-[0.24em] text-[#f1cd8c]">Contact</p>
            <h2 className="mt-4 font-[var(--font-display)] text-4xl font-bold md:text-5xl">
              당신이 찾는 마법의
              <br />
              쓰임을 들려주세요
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#ead9ca]">
              선물, 전시, 브랜드 협업, 주문 제작 모두 가능합니다. 어떤 하루를
              위해 어떤 도구가 필요한지 이야기해 주시면, 아뜰리에에서 가장 잘
              어울리는 방향으로 답장을 보냅니다.
            </p>
            <div className="mt-10 space-y-5">
              {contacts.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-2xl border border-white/8 bg-black/10 p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <Icon className="h-5 w-5 text-[#f5d08d]" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-[#d5b792]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-base leading-7 text-[#f7ecdf]">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <InquiryForm />
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
