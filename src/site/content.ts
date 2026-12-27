export const site = {
  name: 'Prateek Goyal',
  role: 'Founding engineer',
  company: 'Metaforms AI',
  title: 'SDE-II',
  location: 'Bengaluru, India',
  availability: 'Remote',
  email: 'gprateek015@gmail.com',
  // Set to '' to hide the Resume button; the PDF lives in public/resume.pdf.
  resumeHref: '/resume.pdf',
  headline: 'I make AI agents reliable enough to ship.',
  subhead:
    'Founding engineer at Metaforms AI. I joined when the team was five, led product, and spent time in customer offices as a forward-deployed engineer. The products I built now do $2–3M a year.',
  links: {
    github: 'https://github.com/goyal-prateek',
    linkedin: 'https://www.linkedin.com/in/goyal-prateek',
    debrix: 'https://debrix.io',
  },
  proof: [
    {
      label: 'Sandboxed Python execution',
      detail:
        'Customer scripts run under process and network isolation. Validation time on the workflows that depend on it fell 60–80%.',
    },
    {
      label: 'Guardrailed LLM workflows',
      detail:
        'The Survey Programming Copilot: 70% output accuracy, five enterprise clients onboarded in three months.',
    },
    {
      label: 'A grid that holds 10,000 cells',
      detail:
        'Virtualized rendering, undo and redo, Excel paste, and optimistic sync that keeps client and server honest.',
    },
  ],
  whatIDo: [
    {
      title: 'Agent reliability',
      body:
        'Evals, guardrails and deterministic replay. The work that turns a demo into something you can put in front of a customer: what counts as a pass, what happens when the model does something new, and how you find out which part broke.',
      proof: 'Debrix, an open-source debugger for agent failures',
      href: '#experiments',
    },
    {
      title: 'Sandboxed execution',
      body:
        'Running code you do not trust without giving it the keys. Isolation, audit logging, and the operational detail around it: what the process can touch, what it cannot, and what you have afterwards when something goes wrong.',
      proof: 'In production at Metaforms AI',
      href: '#work',
    },
    {
      title: 'Product surfaces',
      body:
        'When the interface is the hard part. Tauri and Rust on the desktop, React grids that hold ten thousand cells, optimistic sync that keeps the client and the server honest.',
      proof: 'The survey grid, in production',
      href: '#work',
    },
  ],
  work: [
    {
      title: 'Sandboxed Python execution',
      context: 'Metaforms AI · 2025',
      problem:
        'Survey authors needed to run their own Python inside the product. A customer script could not be allowed to reach the host.',
      built:
        'A sandboxed execution layer with process and network isolation, an audit log for every run, and release gates around it so a change to the sandbox could not ship quietly.',
      changed:
        'Validation time on the agentic data-validation workflows that depend on it fell 60–80%. Customers run real code inside the product without the product taking on their blast radius.',
    },
    {
      title: 'Survey Programming Copilot',
      context: 'Metaforms AI · 2024–present',
      problem:
        'Customers author surveys in Excel, so anything that replaced Excel had to feel like it.',
      built:
        'A grid that holds more than ten thousand cells with virtualized rendering, undo and redo, Excel paste and optimistic sync against FastAPI, plus the backend for the LLM workflows that draft the survey, behind guardrails on what the model is allowed to write.',
      changed:
        'Output accuracy reached 70%, programming time fell 50–80%, and five enterprise clients were onboarded in the first three months.',
    },
  ],
  experiments: [
    {
      slug: 'debrix',
      title: 'Debrix',
      status: 'Open source · MIT',
      tagline: 'A debugger for the one agent failure your logs cannot explain.',
      body:
        'Freeze a failed run, change one boundary at a time, and only call it fixed when the real change passes the original scenario with no overrides. Python SDK and IDE skills for Cursor, Claude Code and Codex. The macOS app is in early access.',
      logoSrc: '/projects/debrix-logo.svg',
      links: [
        { label: 'debrix.io', href: 'https://debrix.io', primary: true },
        { label: 'GitHub', href: 'https://github.com/goyal-prateek/debrix' },
        { label: 'pip install debrix', href: 'https://pypi.org/project/debrix/' },
      ],
      note: 'Local-first. No account, nothing uploaded.',
    },
    {
      slug: 'burrow',
      title: 'Burrow',
      status: 'In progress',
      tagline: 'A production server that lives on a Mac at home, and what it costs to trust it.',
      body:
        'An outbound tunnel, a launchd daemon, sleep disabled, static assets somewhere else, and a write-up of the failure modes: power cuts, disk encryption, a laptop that reboots at the wrong moment. It saves roughly ₹7,000–12,000 a year against Lightsail, which is the least interesting thing about it.',
      logoSrc: '',
      links: [],
      note: 'Repository and write-up to follow.',
    },
  ],
  experience: [
    {
      company: 'Metaforms AI',
      location: 'Bengaluru',
      range: 'May 2024 – Present',
      titles: 'Founding engineer · SDE-II (May 2025 – present) · SDE-I (May 2024 – Apr 2025)',
      summary:
        'Joined as the fifth engineer, before Series A. Twenty people now. Led product, worked as a forward-deployed engineer with customers to shape the roadmap, and the products I built do $2–3M a year.',
      highlights: [
        'Sandboxed Python execution for customer scripts with process and network isolation: validation time down 60–80%.',
        'A questionnaire language and grammar that took data-validation agent accuracy to 90%.',
        'Survey Programming Copilot: 70% output accuracy, programming time down 50–80%, five enterprise clients onboarded in three months.',
        'An Excel-like grid over 10k+ cells with virtualization, multi-level undo and redo, Excel paste and optimistic sync.',
        'Voice streaming moved to LiveKit over WebRTC (1.5s less latency); ECS deployments 70% faster; initial load 4s to 3.2s.',
      ],
    },
  ],
  about: [
    'I am a founding engineer at Metaforms AI in Bengaluru, where I have worked on a customer-facing AI product since 2024. Most of my work is on the part of AI products nobody demos: the eval harness, the guardrail, the sandbox that keeps a customer’s code away from the host.',
    'I care about AI systems that stay reliable, observable and affordable once they leave the demo. Not just calling a model, but designing workflows that degrade gracefully, stay within budget, and stay debuggable when things go wrong in the wild.',
    'I am tech-agnostic about the stack. I pick languages, runtimes and cloud primitives for the constraint, not the logo. Lately that has meant Rust and Tauri on the desktop, FastAPI and Postgres on the server, Redis and worker pools for the queue, and sandboxed execution for code I do not trust.',
    'Outside work I build the tools I want to exist, a debugger for agent failures and a server that lives at home, and I write down what I learn from them.',
  ],
  openTo: [
    {
      title: 'Full-time',
      body:
        'Platform, agent infrastructure or backend roles at companies putting agents in front of real users. Remote from Bengaluru.',
    },
    {
      title: 'Contract',
      body:
        'Two to six weeks to make an existing agent reliable: an eval harness, a guardrail, or a failure you cannot get to the bottom of.',
    },
  ],
  education: {
    school: 'Jabalpur Engineering College',
    degree: 'B.Tech, Computer Science and Engineering',
    range: '2020 – 2024',
  },
  profiles: [
    { name: 'LeetCode', href: 'https://leetcode.com/u/goyal_prateek/', note: 'Knight' },
    { name: 'Codeforces', href: 'https://codeforces.com/profile/prateek_01', note: 'Specialist' },
  ],
  footerNote:
    'B.Tech CSE, Jabalpur Engineering College, 2024 · ICPC Amritapuri regionalist',
  updated: 'December 2026',
} as const

export type SiteContent = typeof site
