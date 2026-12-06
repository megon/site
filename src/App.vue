<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <header class="sticky top-0 z-20 border-b border-white/10 bg-[#071225]/95 backdrop-blur">
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" class="flex items-center gap-3" aria-label="Megon home">
          <img src="./assets/logo.png" alt="Megon" class="h-8 w-auto">
        </a>

        <div class="flex items-center gap-3 sm:gap-4">
          <div class="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#services" class="transition hover:text-white">{{ copy.nav.services }}</a>
            <a href="#process" class="transition hover:text-white">{{ copy.nav.process }}</a>
            <a href="#about" class="transition hover:text-white">{{ copy.nav.about }}</a>
          </div>

          <a href="#contact" class="rounded-md bg-[#1C53B7] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#2B6EEA]">
            {{ copy.nav.contact }}
          </a>

          <div class="flex rounded-md border border-white/15 p-1 text-xs font-bold text-slate-300">
            <button
              v-for="option in languageOptions"
              :key="option.value"
              type="button"
              class="rounded px-3 py-1.5 transition"
              :class="locale === option.value ? 'bg-white text-slate-950' : 'hover:text-white'"
              @click="setLocale(option.value)"
            >
              {{ option.label }}
            </button>
          </div>
        </div>
      </nav>
    </header>

    <main id="top">
      <section class="blueprint-surface border-b border-white/10">
        <div class="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:py-32">
          <div class="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#8FB7FF]">
            <span class="h-px w-10 bg-[#1C53B7]"></span>
            <span>{{ copy.hero.kicker }}</span>
          </div>
          <h1 class="text-4xl font-extrabold leading-[1.05] tracking-normal text-white sm:text-5xl lg:text-6xl">
            {{ copy.hero.title }}
          </h1>
          <p class="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            {{ copy.hero.body }}
          </p>

          <div class="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              :href="primaryHref"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center justify-center rounded-md bg-[#1C53B7] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#2B6EEA]"
              @click="trackCta('hero', primaryChannel)"
            >
              {{ hasWhatsapp ? copy.cta.whatsapp : copy.cta.form }}
            </a>
            <a href="#services" class="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-white/35 hover:bg-white/5">
              {{ copy.hero.secondaryCta }}
            </a>
          </div>
        </div>
      </section>

      <section id="services" class="border-b border-white/10 bg-slate-100 text-slate-950">
        <div class="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 class="section-title text-slate-950">{{ copy.services.title }}</h2>

          <div class="mt-10 border-y border-slate-300">
            <article v-for="service in copy.services.items" :key="service.title" class="grid gap-3 border-b border-slate-300 py-7 last:border-b-0 md:grid-cols-[6rem_1fr] md:gap-6">
              <div class="font-mono text-4xl font-bold leading-none text-[#1C53B7]">
                {{ service.step }}
              </div>
              <div>
                <h3 class="text-xl font-bold text-slate-950 sm:text-2xl">{{ service.title }}</h3>
                <p class="mt-3 leading-7 text-slate-600">{{ service.body }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="process" class="border-b border-white/10 bg-[#0B1424]">
        <div class="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 class="section-title">{{ copy.process.title }}</h2>

          <div class="mt-10 grid gap-6 md:grid-cols-3">
            <div v-for="step in copy.process.steps" :key="step.title" class="border-l-2 border-[#1C53B7] pl-5">
              <p class="font-mono text-sm text-[#8FB7FF]">{{ step.step }}</p>
              <h3 class="mt-2 text-lg font-bold text-white">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-300">{{ step.body }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" class="border-b border-white/10 bg-white text-slate-950">
        <div class="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-20">
          <div>
            <h2 class="section-title text-slate-950">{{ copy.about.title }}</h2>
            <p class="mt-5 text-lg leading-8 text-slate-600">{{ copy.about.body }}</p>
          </div>

          <div class="rounded-lg border border-[#1C53B7]/25 bg-slate-950 p-5 shadow-sm sm:p-8">
            <img src="./assets/client-logos-desktop.png" :alt="copy.about.alt" class="hidden w-full md:block">
            <img src="./assets/client-logos.png" :alt="copy.about.alt" class="w-full md:hidden">
          </div>
        </div>
      </section>

      <section id="contact" class="bg-[#071225]">
        <div class="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 class="section-title max-w-3xl">{{ copy.contact.title }}</h2>
          <p class="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{{ copy.contact.body }}</p>

          <div class="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              :href="primaryHref"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center justify-center rounded-md bg-[#1C53B7] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#2B6EEA]"
              @click="trackCta('contact', primaryChannel)"
            >
              {{ hasWhatsapp ? copy.cta.whatsapp : copy.cta.form }}
            </a>
            <a
              v-if="hasWhatsapp"
              :href="contact.typeform"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-4 text-sm font-bold text-white transition hover:border-white/35 hover:bg-white/5"
              @click="trackCta('contact', 'form')"
            >
              {{ copy.cta.form }}
            </a>
            <a
              :href="`mailto:${contact.email}`"
              class="text-sm font-semibold text-slate-300 transition hover:text-white sm:ml-3"
              @click="trackCta('contact', 'email')"
            >
              {{ contact.email }}
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-white/10 bg-[#050B16]">
      <div class="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-6 text-sm text-slate-400 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© {{ year }} Megon<span v-if="contact.cnpj"> · CNPJ {{ contact.cnpj }}</span></p>
        <p>
          <a :href="`mailto:${contact.email}`" class="transition hover:text-white">{{ contact.email }}</a>
          <span v-if="hasWhatsapp"> · <a :href="whatsappHref" target="_blank" rel="noopener" class="transition hover:text-white">WhatsApp</a></span>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, ref, watchEffect } from 'vue'
import { contact, whatsappLink } from './config.js'
import { track } from './analytics.js'

const props = defineProps({
  initialLocale: {
    type: String,
    default: ''
  }
})

const languageOptions = [
  { value: 'pt-BR', label: 'PT' },
  { value: 'en', label: 'EN' }
]

const browserLocale = typeof window !== 'undefined' && window.location.pathname.startsWith('/en')
  ? 'en'
  : 'pt-BR'
const locale = ref(props.initialLocale || browserLocale)
const year = new Date().getFullYear()

const content = {
  'pt-BR': {
    meta: {
      title: 'Megon | IA e automação para pequenas empresas',
      description: 'A Megon automatiza processos manuais de pequenas empresas com IA e sistemas simples: do diagnóstico ao sistema funcionando, incluindo atendimento no WhatsApp.'
    },
    whatsappMessage: 'Olá! Vim pelo site da Megon e quero conversar sobre automatizar uma tarefa da minha empresa.',
    nav: {
      services: 'Serviços',
      process: 'Como funciona',
      about: 'Quem somos',
      contact: 'Contato'
    },
    cta: {
      whatsapp: 'Falar no WhatsApp',
      form: 'Contar o que preciso'
    },
    hero: {
      kicker: 'IA e automação para pequenas empresas',
      title: 'Menos trabalho repetitivo. Mais tempo para o seu negócio.',
      body: 'Mapeamos os processos manuais da sua empresa e automatizamos com IA e sistemas simples: pedidos, orçamentos, planilhas, atendimento no WhatsApp. Sem jargão.',
      secondaryCta: 'Ver o que fazemos'
    },
    services: {
      title: 'Por onde começar.',
      items: [
        {
          step: '01',
          title: 'Diagnóstico dos seus processos',
          body: 'Mapeamos como o trabalho é feito hoje e entregamos uma lista clara: o que vale automatizar, em que ordem e quanto custa. Você decide o que seguir.'
        },
        {
          step: '02',
          title: 'Automação e sistema sob medida',
          body: 'Transformamos planilhas, papéis e tarefas repetidas em um sistema simples ou em automações que rodam sozinhas. Seguimos cuidando depois. Já criou algo com IA? Também revisamos e colocamos no ar com segurança.'
        },
        {
          step: '03',
          title: 'Atendimento no WhatsApp com IA',
          body: 'Um assistente que responde as dúvidas mais comuns e chama a sua equipe quando a conversa precisa de uma pessoa.'
        }
      ]
    },
    process: {
      title: 'Como funciona.',
      steps: [
        {
          step: '01',
          title: 'Conversa',
          body: 'Você conta qual tarefa quer tirar do dia a dia e a gente diz com honestidade se faz sentido automatizar.'
        },
        {
          step: '02',
          title: 'Proposta clara',
          body: 'Você recebe o que será feito, o prazo e o valor antes de qualquer coisa começar.'
        },
        {
          step: '03',
          title: 'Entrega e acompanhamento',
          body: 'Colocamos para funcionar, mostramos para a equipe e seguimos por perto para ajustar o que for preciso.'
        }
      ]
    },
    about: {
      title: 'Uma empresa pequena, falando com empresas pequenas.',
      body: 'A Megon é conduzida por Marco, desenvolvedor de software em São Paulo. Você fala direto com quem faz o trabalho. Antes de focar em pequenas empresas, já apoiamos empresas de vários portes em software, integrações e manutenção.',
      alt: 'Logos de empresas que já trabalharam com a Megon'
    },
    contact: {
      title: 'Qual tarefa da sua empresa você gostaria de não fazer mais à mão?',
      body: 'Conte em poucas linhas. A primeira conversa serve para entender o seu caso e dizer se, e como, a gente consegue ajudar.'
    }
  },
  en: {
    meta: {
      title: 'Megon | AI and automation for small businesses',
      description: 'Megon automates manual processes in small businesses with AI and simple systems: from diagnosis to a working system, including WhatsApp support.'
    },
    whatsappMessage: 'Hi! I found Megon through your website and I would like to talk about automating a task in my business.',
    nav: {
      services: 'Services',
      process: 'How it works',
      about: 'About',
      contact: 'Contact'
    },
    cta: {
      whatsapp: 'Chat on WhatsApp',
      form: 'Tell us what you need'
    },
    hero: {
      kicker: 'AI and automation for small businesses',
      title: 'Less repetitive work. More time for your business.',
      body: 'We map the manual processes in your business and automate them with AI and simple systems: orders, quotes, spreadsheets, WhatsApp support. No jargon.',
      secondaryCta: 'See what we do'
    },
    services: {
      title: 'Where to start.',
      items: [
        {
          step: '01',
          title: 'Diagnosis of your processes',
          body: 'We map how the work is done today and hand you a clear list: what is worth automating, in what order, and what it costs. You decide what to pursue.'
        },
        {
          step: '02',
          title: 'Automation and custom systems',
          body: 'We turn spreadsheets, paperwork, and repeated tasks into a simple system or automations that run on their own. We keep looking after it afterwards. Already built something with AI? We also review it and put it online safely.'
        },
        {
          step: '03',
          title: 'WhatsApp support with AI',
          body: 'An assistant that answers the most common questions and calls in your team when a conversation needs a person.'
        }
      ]
    },
    process: {
      title: 'How it works.',
      steps: [
        {
          step: '01',
          title: 'Conversation',
          body: 'You tell us which task you want off your plate, and we tell you honestly whether automating it makes sense.'
        },
        {
          step: '02',
          title: 'Clear proposal',
          body: 'You get what will be done, the timeline, and the price before anything starts.'
        },
        {
          step: '03',
          title: 'Delivery and follow-up',
          body: 'We get it running, walk your team through it, and stay close to adjust whatever is needed.'
        }
      ]
    },
    about: {
      title: 'A small company, talking to small companies.',
      body: 'Megon is run by Marco, a software developer in São Paulo. You talk directly to the person doing the work. Before focusing on small businesses, we supported companies of all sizes with software, integrations, and maintenance.',
      alt: 'Logos of companies that have worked with Megon'
    },
    contact: {
      title: 'Which task in your business would you like to stop doing by hand?',
      body: 'Tell us in a few lines. The first conversation is just to understand your case and tell you whether, and how, we can help.'
    }
  }
}

const copy = computed(() => content[locale.value])
const hasWhatsapp = Boolean(contact.whatsapp)
const whatsappHref = computed(() => whatsappLink(copy.value.whatsappMessage))
const primaryHref = computed(() => (hasWhatsapp ? whatsappHref.value : contact.typeform))
const primaryChannel = hasWhatsapp ? 'whatsapp' : 'form'

function trackCta(location, channel) {
  track('cta_click', { location, channel, locale: locale.value })
}

function setLocale(nextLocale) {
  locale.value = nextLocale
  track('language_change', { to: nextLocale })
  const nextPath = nextLocale === 'en' ? '/en/' : '/'

  if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
    window.history.pushState({}, '', nextPath)
  }
}

watchEffect(() => {
  if (typeof document === 'undefined') {
    return
  }

  document.documentElement.lang = locale.value
  document.title = copy.value.meta.title

  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.setAttribute('content', copy.value.meta.description)
  }

  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) {
    canonical.setAttribute('href', locale.value === 'en' ? 'https://megon.com.br/en/' : 'https://megon.com.br/')
  }
})
</script>
