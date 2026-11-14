'use client';

import { motion, MotionConfig } from 'framer-motion';
import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* ─── i18n ───────────────────────────────────────────────────────────── */

type Lang = 'pt' | 'en';

type Link = { label: string; href: string };

const copy = {
    pt: {
        location: 'são paulo, brasil',
        tagline: 'backend developer · devops',
        bio: 'Analista de Desenvolvimento Júnior na Inpower Br, cursando ADS na FATEC Zona Leste e ex-aluno do IBM P-Tech. Trabalho com Java/Spring Boot e Go, e cuido da infraestrutura dos meus próprios produtos: Docker, Terraform, Ansible e CI até produção.',
        email: 'mande um e-mail',
        sProducts: 'produtos no ar',
        productsIntro: 'Três produtos que construí, coloquei em produção e mantenho sozinho. O Obralerta e a landing do Rackplinth rodam na minha VPS com Docker e deploy automático pelo GitHub Actions; a Licitapi roda na nuvem da Apify.',
        live: 'no ar',
        launched: 'lançado em nov 2026',
        sWriting: 'textos publicados',
        sExperience: 'experiência',
        sProjects: 'outros projetos',
        sSkills: 'habilidades',
        sDevops: 'foco devops',
        sEducation: 'formação',
        sCerts: 'certificações',
        certNow: 'agora',
        certStudying: 'estudando',
        skillLabels: { backend: 'backend', frontend: 'frontend', devops: 'devops', databases: 'bancos de dados' },
        expTotal: '1 ano e 2 meses',
        expLocation: 'são paulo, brasil',
        roles: [
            { title: 'Analista de Desenvolvimento Júnior', period: 'set 2026 → hoje' },
            { title: 'Assistente de Dev. Sênior', period: 'jun 2026 → out 2026' },
            { title: 'Assistente de Dev. Júnior', period: 'nov 2025 → jun 2026' },
            { title: 'Estagiário', period: 'out 2025 → nov 2025' },
        ],
        education: [
            { institution: 'FATEC Zona Leste', degree: 'Tecnólogo — Análise e Desenvolvimento de Sistemas', period: '2025 → 2026' },
            { institution: 'ETEC Zona Leste', degree: 'Técnico — Desenvolvimento de Sistemas', period: '2022 → 2024' },
        ],
        devopsFocus: [
            { area: 'containers', note: 'Imagens Docker, builds multi-stage e stacks locais reproduzíveis.', status: 'ativo' },
            { area: 'orquestração', note: 'Fundamentos de Kubernetes — deployments, services, configmaps.', status: 'aprendendo' },
            { area: 'observabilidade', note: 'Dashboards Grafana e playbooks Ansible para automação operacional.', status: 'ativo' },
        ],
        products: [
            {
                name: 'Obralerta',
                what: 'Alertas de licitações de obras públicas por e-mail',
                description: 'Lê o Portal Nacional de Contratações Públicas (PNCP) todo dia, separa só as obras e manda para cada construtora as licitações do estado, tipo de obra e faixa de valor que ela escolheu. Plano grátis semanal e plano completo de R$ 97/mês.',
                stack: ['Python', 'FastAPI', 'SQLite', 'Stripe', 'Brevo', 'Docker'],
                links: [{ label: 'obralerta.nickolasmaia.com.br', href: 'https://obralerta.nickolasmaia.com.br' }],
            },
            {
                name: 'Licitapi',
                what: 'Dados de licitações de obras em JSON, na Apify Store',
                description: 'Actor que consulta o PNCP na hora, descarta compras que não são obra, classifica cada licitação (pavimentação, saneamento, reforma…) e devolve valor, órgão, cidade e prazo. Cobrança por resultado entregue.',
                stack: ['Python', 'Apify', 'PNCP API'],
                links: [{ label: 'apify.com/nickolss', href: 'https://apify.com/nickolss/brazil-public-works-tenders' }],
            },
            {
                name: 'Rackplinth',
                what: 'Kit Terraform + Ansible para Proxmox',
                description: 'Do Proxmox vazio a VMs endurecidas e um cluster k3s: template Debian 13 verificado, VMs como código, hardening de SSH, Docker e backups criptografados com restic. Testado de ponta a ponta no Proxmox VE 9.2. A parte de template e Terraform é grátis e open source.',
                stack: ['Terraform', 'OpenTofu', 'Ansible', 'Proxmox'],
                links: [
                    { label: 'rackplinth.nickolasmaia.com.br', href: 'https://rackplinth.nickolasmaia.com.br' },
                    { label: 'rackplinth-lite (MIT)', href: 'https://github.com/nickolss/rackplinth-lite' },
                ],
            },
        ],
        sHighlights: 'destaques',
        highlights: [
            {
                name: 'Second Vision',
                context: '2º lugar geral na 16ª FETEPS (Centro Paula Souza, 2025) · TCC na Etec Zona Leste',
                what: 'Dispositivo vestível que ajuda pessoas com deficiência visual',
                description: 'Um Raspberry Pi 5 com câmera detecta objetos perigosos e lê placas em tempo real e manda os avisos para um app mobile. Ficou em 2º lugar geral entre os projetos premiados da 16ª FETEPS, a feira tecnológica das Etecs e Fatecs. Também foi apresentado em inglês no prédio da IBM (2024), em entrevista na TV Alesp e pelo Centro Paula Souza na São Paulo Innovation Week 2026. Feito com Gustavo Ventieri, Pedro Araújo e Tiago Bryan.',
                stack: ['Python', 'OpenCV', 'YOLO', 'Tesseract', 'Raspberry Pi', 'React Native'],
                links: [{ label: 'second-vision/Second-Vision', href: 'https://github.com/second-vision/Second-Vision' }],
            },
            {
                name: 'ScoreLyne',
                context: 'IBM SkillsBuild · Laboratório de Aprendizagem Experiencial em IA · 2026',
                what: 'Score de crédito alternativo a partir de dados de telefonia',
                description: 'Projeto em equipe com Carlos Eduardo Fernandes e Endrigo Gustavo, dentro do programa da IBM. Com a autorização do cliente, o histórico de quem paga a conta do celular em dia vira um score complementar para bancos e fintechs, pensado para autônomos e informais sem histórico bancário. Construído com o apoio do IBM Bob, com atenção à LGPD e à supervisão humana nas decisões de crédito.',
                stack: ['Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'Next.js', 'TypeScript'],
                links: [
                    { label: 'score-lyne.vercel.app', href: 'https://score-lyne.vercel.app' },
                    { label: 'código', href: 'https://github.com/nickolss/ScoreLyne' },
                ],
            },
            {
                name: 'Sistema de HAEs',
                context: 'Fatec Zona Leste · 2025',
                what: 'Gestão das Horas de Atividades Específicas dos professores',
                description: 'Substituiu um fluxo manual e foi usado pelos professores da Fatec ZL por um período. Feito com Endrigo Gustavo e Gustavo Ventieri. Minha parte: integrar o front em React/TypeScript com a API em Java/Spring Boot, cuidar do PostgreSQL e montar o CI/CD no GitHub Actions com Hadolint, Trivy e ESLint, incluindo a migração do back-end de Node.js para Java.',
                stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'GitHub Actions'],
                links: [
                    { label: 'front-hae', href: 'https://github.com/nickolss/front-hae' },
                    { label: 'back-hae', href: 'https://github.com/nickolss/back-hae' },
                ],
            },
        ],
        writing: [
            { title: 'Como obter licitações de obras públicas do PNCP em JSON (com Python)', where: 'TabNews', lang: 'PT', date: 'nov 2026', href: 'https://www.tabnews.com.br/mayaa/como-obter-licitacoes-de-obras-publicas-do-pncp-em-json-com-python' },
            { title: 'From a bare Proxmox host to Debian VMs in one command, with Terraform and cloud-init', where: 'dev.to', lang: 'EN', date: 'nov 2026', href: 'https://dev.to/nickolss/from-a-bare-proxmox-host-to-debian-vms-in-one-command-with-terraform-and-cloud-init-43kj' },
        ],
        projects: [
            { name: 'mirai', subtitle: 'App Android de avaliação TRL', description: 'App em React Native com Expo e Firebase que guia um questionário para medir o Nível de Maturidade Tecnológica (TRL) de um projeto e guarda o histórico das avaliações.', href: 'https://github.com/nickolss/Mirai', lang: 'TypeScript' },
            { name: 'arch-wizard', subtitle: 'Instalador interativo do Arch Linux', description: 'Script em Shell que automatiza a instalação do Arch Linux: escolha do disco, nomes e configuração do sistema em poucos passos.', href: 'https://github.com/nickolss/ArchWizard', lang: 'Shell' },
        ],
        statusBlock: ['$UPTIME = ∞', '$MODE   = building', '$STATUS = working'],
        footer: '$ sair 0',
    },
    en: {
        location: 'são paulo, brazil',
        tagline: 'backend developer · devops',
        bio: 'Junior Development Analyst at Inpower Br, studying Systems Analysis and Development at FATEC Zona Leste, IBM P-Tech alumni. I work with Java/Spring Boot and Go, and I run the infrastructure of my own products: Docker, Terraform, Ansible and CI all the way to production.',
        email: 'send an e-mail',
        sProducts: 'live products',
        productsIntro: 'Three products I built, shipped and run on my own. Obralerta and the Rackplinth landing page run on my VPS with Docker and automatic deploys from GitHub Actions; Licitapi runs on the Apify cloud.',
        live: 'live',
        launched: 'launched nov 2026',
        sWriting: 'writing',
        sExperience: 'experience',
        sProjects: 'other projects',
        sSkills: 'skills',
        sDevops: 'devops focus',
        sEducation: 'education',
        sCerts: 'certifications',
        certNow: 'now',
        certStudying: 'studying',
        skillLabels: { backend: 'backend', frontend: 'frontend', devops: 'devops', databases: 'databases' },
        expTotal: '1 year 2 months',
        expLocation: 'são paulo, brazil',
        roles: [
            { title: 'Junior Development Analyst', period: 'sep 2026 → present' },
            { title: 'Senior Developer Assistant', period: 'jun 2026 → oct 2026' },
            { title: 'Junior Developer Assistant', period: 'nov 2025 → jun 2026' },
            { title: 'Intern', period: 'oct 2025 → nov 2025' },
        ],
        education: [
            { institution: 'FATEC Zona Leste', degree: 'Technologist — Systems Analysis and Development', period: '2025 → 2026' },
            { institution: 'ETEC Zona Leste', degree: 'Technician — Systems Development', period: '2022 → 2024' },
        ],
        devopsFocus: [
            { area: 'containers', note: 'Docker images, multi-stage builds, and reproducible local stacks.', status: 'active' },
            { area: 'orchestration', note: 'Kubernetes fundamentals — deployments, services, configmaps, scaling.', status: 'learning' },
            { area: 'observability', note: 'Grafana dashboards for metrics and Ansible playbooks for automation.', status: 'active' },
        ],
        products: [
            {
                name: 'Obralerta',
                what: 'E-mail alerts for Brazilian public works tenders',
                description: "Reads Brazil's national procurement portal (PNCP) every day, keeps only construction work, and sends each contractor the tenders for the state, type of work and value range they picked. Free weekly plan and a full plan at R$ 97/month.",
                stack: ['Python', 'FastAPI', 'SQLite', 'Stripe', 'Brevo', 'Docker'],
                links: [{ label: 'obralerta.nickolasmaia.com.br', href: 'https://obralerta.nickolasmaia.com.br' }],
            },
            {
                name: 'Licitapi',
                what: 'Public works tender data as JSON, on the Apify Store',
                description: 'An Actor that queries PNCP live, drops purchases that are not construction work, classifies each tender (paving, sanitation, renovation…) and returns value, buyer, city and deadline. Priced per result delivered.',
                stack: ['Python', 'Apify', 'PNCP API'],
                links: [{ label: 'apify.com/nickolss', href: 'https://apify.com/nickolss/brazil-public-works-tenders' }],
            },
            {
                name: 'Rackplinth',
                what: 'Terraform + Ansible starter kit for Proxmox',
                description: 'From a bare Proxmox node to hardened VMs and a k3s cluster: a verified Debian 13 template, VMs as code, SSH hardening, Docker and encrypted restic backups. Tested end to end on Proxmox VE 9.2. The template and Terraform part is free and open source.',
                stack: ['Terraform', 'OpenTofu', 'Ansible', 'Proxmox'],
                links: [
                    { label: 'rackplinth.nickolasmaia.com.br', href: 'https://rackplinth.nickolasmaia.com.br' },
                    { label: 'rackplinth-lite (MIT)', href: 'https://github.com/nickolss/rackplinth-lite' },
                ],
            },
        ],
        sHighlights: 'highlights',
        highlights: [
            {
                name: 'Second Vision',
                context: '2nd place overall at the 16th FETEPS (Centro Paula Souza, 2025) · final project at Etec Zona Leste',
                what: 'A wearable device that helps visually impaired people',
                description: "A Raspberry Pi 5 with a camera detects dangerous objects and reads street signs in real time, then sends alerts to a mobile app. It took 2nd place overall among the award-winning projects at the 16th FETEPS, the technology fair of São Paulo's state technical schools and colleges. It was also presented in English at IBM's office (2024), in an interview on TV Alesp, and by Centro Paula Souza at São Paulo Innovation Week 2026. Built with Gustavo Ventieri, Pedro Araújo and Tiago Bryan.",
                stack: ['Python', 'OpenCV', 'YOLO', 'Tesseract', 'Raspberry Pi', 'React Native'],
                links: [{ label: 'second-vision/Second-Vision', href: 'https://github.com/second-vision/Second-Vision' }],
            },
            {
                name: 'ScoreLyne',
                context: 'IBM SkillsBuild · AI Experiential Learning Lab · 2026',
                what: 'Alternative credit scoring from telecom data',
                description: "A team project with Carlos Eduardo Fernandes and Endrigo Gustavo inside IBM's program. With the customer's consent, a history of paying the phone bill on time becomes a complementary score for banks and fintechs, aimed at self-employed and informal workers with no banking history. Built with the help of IBM Bob, with care for LGPD and human oversight of credit decisions.",
                stack: ['Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'Next.js', 'TypeScript'],
                links: [
                    { label: 'score-lyne.vercel.app', href: 'https://score-lyne.vercel.app' },
                    { label: 'code', href: 'https://github.com/nickolss/ScoreLyne' },
                ],
            },
            {
                name: 'HAE System',
                context: 'Fatec Zona Leste · 2025',
                what: "Managing professors' extra-activity hours (HAE)",
                description: 'Replaced a manual process and was used by Fatec ZL professors for a period. Built with Endrigo Gustavo and Gustavo Ventieri. My part: wiring the React/TypeScript front end to the Java/Spring Boot API, running PostgreSQL, and building CI/CD on GitHub Actions with Hadolint, Trivy and ESLint, including migrating the back end from Node.js to Java.',
                stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'GitHub Actions'],
                links: [
                    { label: 'front-hae', href: 'https://github.com/nickolss/front-hae' },
                    { label: 'back-hae', href: 'https://github.com/nickolss/back-hae' },
                ],
            },
        ],
        writing: [
            { title: 'Como obter licitações de obras públicas do PNCP em JSON (com Python)', where: 'TabNews', lang: 'PT', date: 'nov 2026', href: 'https://www.tabnews.com.br/mayaa/como-obter-licitacoes-de-obras-publicas-do-pncp-em-json-com-python' },
            { title: 'From a bare Proxmox host to Debian VMs in one command, with Terraform and cloud-init', where: 'dev.to', lang: 'EN', date: 'nov 2026', href: 'https://dev.to/nickolss/from-a-bare-proxmox-host-to-debian-vms-in-one-command-with-terraform-and-cloud-init-43kj' },
        ],
        projects: [
            { name: 'mirai', subtitle: 'Android TRL assessment app', description: 'React Native app with Expo and Firebase that walks through a questionnaire to rate a project\'s Technology Readiness Level (TRL) and keeps a history of assessments.', href: 'https://github.com/nickolss/Mirai', lang: 'TypeScript' },
            { name: 'arch-wizard', subtitle: 'Interactive Arch Linux installer', description: 'A Shell script that automates installing Arch Linux: pick the disk, set names and configure the system in a few steps.', href: 'https://github.com/nickolss/ArchWizard', lang: 'Shell' },
        ],
        statusBlock: ['$UPTIME = ∞', '$MODE   = building', '$STATUS = open to work'],
        footer: '$ exit 0',
    },
} satisfies Record<Lang, unknown>;

/* ─── static data ────────────────────────────────────────────────────── */

const skills = {
    backend: ['Java', 'Spring Boot', 'Golang', 'Gin', 'Python', 'FastAPI', 'APIs RESTful'],
    frontend: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    devops: ['Docker', 'Terraform', 'Ansible', 'GitHub Actions', 'Proxmox', 'Kubernetes', 'Grafana', 'Datadog', 'Linux', 'Shell'],
    databases: ['PostgreSQL', 'MySQL', 'SQLite', 'SAP Hana'],
};

const certifications = [
    { name: 'Kubernetes do Básico ao Avançado', institution: 'Udemy', href: 'https://www.udemy.com/course/kubernetes-do-basico-ao-avancado/', date: null, status: 'progress' as const },
    { name: 'Make Agentic AI Work for You', institution: 'IBM', date: { pt: 'set 2026', en: 'sep 2026' }, status: 'done' as const },
    { name: 'Enterprise Design Thinking Practitioner', institution: 'IBM', date: { pt: 'set 2026', en: 'sep 2026' }, status: 'done' as const },
    { name: 'Certificado de Participação — Sistema de HAE', institution: 'Even3', date: { pt: 'set 2026', en: 'sep 2026' }, status: 'done' as const },
    { name: 'Golang do Zero ao Avançado', institution: 'Udemy', date: { pt: 'jun 2026', en: 'jun 2026' }, status: 'done' as const },
    { name: 'DevOps', institution: 'Udemy', date: { pt: 'fev 2026', en: 'feb 2026' }, status: 'done' as const },
    { name: 'Cybersecurity', institution: 'FIAP', date: { pt: 'abr 2025', en: 'apr 2025' }, status: 'done' as const },
    { name: 'Networking Basics', institution: 'Cisco', date: { pt: 'mar 2025', en: 'mar 2025' }, status: 'done' as const },
    { name: 'Certificado de Publicação de Artigo', institution: 'FATEC Zona Leste', date: { pt: 'dez 2024', en: 'dec 2024' }, status: 'done' as const },
    { name: 'Introdução ao Hacking e Pentest 2.0', institution: 'Solyd Offensive Security', date: { pt: 'ago 2024', en: 'aug 2024' }, status: 'done' as const },
    { name: 'Job Application Essentials', institution: 'IBM', date: { pt: 'mar 2024', en: 'mar 2024' }, status: 'done' as const },
    { name: 'Introdução à Ciência da Computação', institution: 'Fundação Estudar', date: { pt: 'fev 2024', en: 'feb 2024' }, status: 'done' as const },
    { name: 'Privacidade e Proteção de Dados (LGPD)', institution: 'Senai São Paulo', date: { pt: 'ago 2022', en: 'aug 2022' }, status: 'done' as const },
];

const langColors: Record<string, string> = {
    TypeScript: '#3178c6',
    Python: '#3572a5',
    Java: '#b07219',
    Shell: '#89e051',
    Golang: '#00add8',
};

const contacts = [
    { label: 'github', href: 'https://github.com/nickolss' },
    { label: 'linkedin', href: 'https://linkedin.com/in/nickolas-maia' },
    { label: 'dev.to', href: 'https://dev.to/nickolss' },
];

/* ─── icons (authored SVG, 1.5px stroke) ─────────────────────────────── */

function ArrowUpRight({ className = '' }: { className?: string }) {
    return (
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`inline-block w-3 h-3 shrink-0 ${className}`}>
            <path d="M5 11 11 5M6 5h5v5" />
        </svg>
    );
}

function Mail({ className = '' }: { className?: string }) {
    return (
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`inline-block w-4 h-4 shrink-0 ${className}`}>
            <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
            <path d="m2.5 4.5 5.5 4.5 5.5-4.5" />
        </svg>
    );
}

/* ─── ASCII computer: the page's one authored moment ─────────────────── */

const IW = 26;
const IH = 7;

const SCRIPT = [
    { cmd: 'whoami', outputs: ['  nickolas'] },
    { cmd: 'cat role.txt', outputs: ['  backend dev', '  devops mindset'] },
    { cmd: 'docker ps', outputs: ['  obralerta    up', '  rackplinth   up'] },
    { cmd: 'git log --oneline', outputs: ['  a3f1b2 feat: ship it', '  9c4e21 fix: prod'] },
];

function buildFrame(rows: string[], cursor: string, blink: boolean): string {
    const pad = (s: string) => s.slice(0, IW).padEnd(IW);
    const hr = '─'.repeat(IW + 2);
    const top = '┌' + hr + '┐';
    const bot = '└' + hr + '┘';
    const blank = '│ ' + ' '.repeat(IW) + ' │';

    const display = [...rows];
    if (cursor !== '' && display.length < IH) {
        display.push(cursor + (blink ? '█' : ' '));
    }
    while (display.length < IH) display.push('');

    const inner = display.map(l => '│ ' + pad(l) + ' │');
    const leg = ' '.repeat(8) + '│' + ' '.repeat(IW - 10) + '│';
    const base = '═'.repeat(IW + 4);

    return [top, blank, ...inner, blank, bot, leg, base].join('\n');
}

const STATIC_ROWS = [
    ' $ whoami',
    '  nickolas',
    ' $ docker ps',
    '  obralerta    up',
    '  rackplinth   up',
];

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
}

function AsciiComputer() {
    // snapshot de servidor `false` mantém a hidratação igual ao HTML do SSR;
    // o frame estático só entra no re-render pós-hidratação
    const reducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
        () => false,
    );
    const [rows, setRows] = useState<string[]>([]);
    const [cursor, setCursor] = useState('');
    const [blink, setBlink] = useState(true);

    useEffect(() => {
        if (reducedMotion) return;
        const t = setInterval(() => setBlink(b => !b), 530);
        return () => clearInterval(t);
    }, [reducedMotion]);

    useEffect(() => {
        if (reducedMotion) return;
        let dead = false;
        const sleep = (ms: number) =>
            new Promise<void>((res, rej) => setTimeout(() => (dead ? rej() : res()), ms));

        async function run() {
            try {
                while (!dead) {
                    let current: string[] = [];
                    for (const { cmd, outputs } of SCRIPT) {
                        let typed = '';
                        setCursor('$ ');
                        for (const ch of cmd) {
                            typed += ch;
                            setCursor('$ ' + typed);
                            await sleep(60);
                        }
                        await sleep(200);
                        current = [...current, ' $ ' + cmd];
                        setRows([...current]);
                        setCursor('');
                        for (const out of outputs) {
                            current = [...current, out];
                            setRows([...current]);
                            await sleep(65);
                        }
                        await sleep(900);
                        current = [];
                        setRows([]);
                        setCursor('$ ');
                    }
                    await sleep(600);
                }
            } catch { /* unmounted */ }
        }

        run();
        return () => { dead = true; };
    }, [reducedMotion]);

    return (
        <pre aria-hidden className="font-mono text-[10.5px] leading-normal select-none text-[#71717a]">
            {reducedMotion ? buildFrame(STATIC_ROWS, '', false) : buildFrame(rows, cursor, blink)}
        </pre>
    );
}

/* ─── building blocks ────────────────────────────────────────────────── */

const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

function SectionTitle({ children }: { children: string }) {
    return (
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#a1a1aa] mb-6">
            <span className="text-[#22d3ee]" aria-hidden>{'// '}</span>
            {children}
        </h2>
    );
}

function Tags({ items }: { items: readonly string[] }) {
    return (
        <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#8a8a93]">
            {items.map(s => <li key={s}>{s}</li>)}
        </ul>
    );
}

function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1 font-mono text-xs text-[#22d3ee] underline decoration-[#22d3ee]/30 underline-offset-4 hover:decoration-[#22d3ee] transition-colors ${className}`}
        >
            {children}
            <ArrowUpRight />
        </a>
    );
}

/* ─── main ───────────────────────────────────────────────────────────── */

export default function PortfolioHome() {
    const [lang, setLang] = useState<Lang>('pt');

    useIsomorphicLayoutEffect(() => {
        const stored = localStorage.getItem('lang');
        if (stored === 'pt' || stored === 'en') setLang(stored);
    }, []);

    useEffect(() => {
        window.localStorage.setItem('lang', lang);
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    }, [lang]);

    const T = copy[lang];

    return (
        <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#0c0c0e] text-[#d4d4d8] font-sans">

            <div className="mx-auto max-w-6xl px-5 sm:px-10 lg:px-14 py-10 sm:py-12">

                {/* ── top bar ─────────────────────────────────────────── */}
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#8a8a93] mb-12 sm:mb-16 pb-5 border-b border-[#1f1f23]">
                    <span>
                        <span className="text-[#22d3ee]">~</span>/{T.location}
                    </span>
                    <div className="flex items-center gap-1 border border-[#27272a] px-2 py-0.5" role="group" aria-label="Idioma / Language">
                        {(['pt', 'en'] as Lang[]).map((l, i) => (
                            <span key={l} className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => setLang(l)}
                                    aria-pressed={lang === l}
                                    aria-label={l === 'pt' ? 'Português' : 'English'}
                                    className={`px-0.5 transition-colors duration-150 ${lang === l ? 'text-[#22d3ee]' : 'text-[#8a8a93] hover:text-[#d4d4d8]'}`}
                                >
                                    {l.toUpperCase()}
                                </button>
                                {i === 0 && <span className="text-[#3f3f46]" aria-hidden>·</span>}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 lg:items-start">

                    {/* ══ SIDEBAR ═══════════════════════════════════════ */}
                    <aside className="lg:w-72 lg:shrink-0 lg:sticky lg:top-12 flex flex-col gap-8">
                        <div>
                            <h1 className="font-mono text-4xl sm:text-5xl font-bold leading-[0.95] tracking-tight text-white">
                                NICKOLAS
                                <br />
                                <span className="text-[#22d3ee]">MAIA</span>
                            </h1>
                            <p className="font-mono text-sm text-[#a1a1aa] mt-3">
                                {T.tagline}
                                <span className="cursor-blink text-[#22d3ee]" aria-hidden> █</span>
                            </p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 0.8, ease: EASE_OUT_QUINT, delay: 0.15 }}
                            className="hidden sm:block"
                        >
                            <AsciiComputer />
                        </motion.div>

                        <p className="text-[15px] leading-relaxed text-[#d4d4d8] max-w-[60ch]">
                            {T.bio}
                        </p>

                        <div className="flex flex-col gap-3">
                            <a
                                href="mailto:nickolasmaraujo@gmail.com"
                                className="inline-flex items-center gap-2 self-start bg-[#22d3ee] text-[#0c0c0e] font-mono text-sm font-medium px-4 py-2.5 hover:bg-[#67e8f9] transition-colors"
                            >
                                <Mail />
                                {T.email}
                            </a>
                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                {contacts.map(c => (
                                    <ExternalLink key={c.label} href={c.href} className="text-[#a1a1aa] decoration-[#a1a1aa]/30 hover:text-[#22d3ee] hover:decoration-[#22d3ee]">
                                        {c.label}
                                    </ExternalLink>
                                ))}
                            </div>
                        </div>

                        <div className="border border-[#1f1f23] p-3 font-mono">
                            {T.statusBlock.map((line) => (
                                <div key={line} className="text-xs leading-relaxed whitespace-pre">
                                    <span className="text-[#8a8a93]">{line.split('=')[0]}=</span>
                                    <span className="text-[#d4d4d8]">{line.split('=')[1]}</span>
                                </div>
                            ))}
                        </div>
                    </aside>

                    {/* ══ MAIN ══════════════════════════════════════════ */}
                    <main className="flex-1 flex flex-col gap-16 min-w-0">

                        {/* products */}
                        <section aria-labelledby="products">
                            <h2 id="products" className="font-mono text-xs uppercase tracking-[0.16em] text-[#a1a1aa] mb-3">
                                <span className="text-[#22d3ee]" aria-hidden>{'// '}</span>
                                {T.sProducts}
                            </h2>
                            <p className="text-[15px] leading-relaxed text-[#a1a1aa] max-w-[65ch] mb-8">
                                {T.productsIntro}
                            </p>
                            <div className="flex flex-col divide-y divide-[#1f1f23] border-y border-[#1f1f23]">
                                {T.products.map(p => (
                                    <article key={p.name} className="py-7 grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-x-8">
                                        <div className="flex sm:flex-col items-baseline sm:items-start gap-x-3 gap-y-2">
                                            <h3 className="text-xl font-semibold text-white tracking-tight">{p.name}</h3>
                                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4ade80]">
                                                <span className="relative flex w-1.5 h-1.5" aria-hidden>
                                                    <span className="absolute inset-0 rounded-full bg-[#4ade80] opacity-60 motion-safe:animate-ping" />
                                                    <span className="relative w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                                                </span>
                                                {T.live}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-3 min-w-0">
                                            <p className="text-[15px] font-medium text-[#e4e4e7]">{p.what}</p>
                                            <p className="text-sm leading-relaxed text-[#a1a1aa] max-w-[65ch]">{p.description}</p>
                                            <Tags items={p.stack} />
                                            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                                                {(p.links as Link[]).map(l => (
                                                    <ExternalLink key={l.href} href={l.href}>{l.label}</ExternalLink>
                                                ))}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                            <p className="font-mono text-[11px] text-[#8a8a93] mt-3">{T.launched}</p>
                        </section>

                        {/* highlights */}
                        <section aria-labelledby="highlights">
                            <h2 id="highlights" className="font-mono text-xs uppercase tracking-[0.16em] text-[#a1a1aa] mb-6">
                                <span className="text-[#22d3ee]" aria-hidden>{'// '}</span>
                                {T.sHighlights}
                            </h2>
                            <div className="flex flex-col divide-y divide-[#1f1f23] border-y border-[#1f1f23]">
                                {T.highlights.map(h => (
                                    <article key={h.name} className="py-7 grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-x-8">
                                        <h3 className="text-xl font-semibold text-white tracking-tight">{h.name}</h3>
                                        <div className="flex flex-col gap-3 min-w-0">
                                            <p className="font-mono text-[11px] text-[#22d3ee]">{h.context}</p>
                                            <p className="text-[15px] font-medium text-[#e4e4e7]">{h.what}</p>
                                            <p className="text-sm leading-relaxed text-[#a1a1aa] max-w-[65ch]">{h.description}</p>
                                            <Tags items={h.stack} />
                                            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                                                {(h.links as Link[]).map(l => (
                                                    <ExternalLink key={l.href} href={l.href}>{l.label}</ExternalLink>
                                                ))}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>

                        {/* writing */}
                        <section aria-labelledby="writing">
                            <h2 id="writing" className="font-mono text-xs uppercase tracking-[0.16em] text-[#a1a1aa] mb-6">
                                <span className="text-[#22d3ee]" aria-hidden>{'// '}</span>
                                {T.sWriting}
                            </h2>
                            <ul className="flex flex-col gap-5">
                                {T.writing.map(w => (
                                    <li key={w.href}>
                                        <a href={w.href} target="_blank" rel="noreferrer" lang={w.lang === 'PT' ? 'pt-BR' : 'en'} className="group flex flex-col gap-1">
                                            <span className="text-[15px] leading-snug text-[#e4e4e7] group-hover:text-[#22d3ee] transition-colors">
                                                {w.title} <ArrowUpRight className="text-[#8a8a93] group-hover:text-[#22d3ee]" />
                                            </span>
                                            <span className="font-mono text-[11px] text-[#8a8a93]">
                                                {w.where} · {w.lang} · {w.date}
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* experience */}
                        <section>
                            <SectionTitle>{T.sExperience}</SectionTitle>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-baseline justify-between gap-4">
                                    <span className="text-white text-base font-semibold">Inpower Br</span>
                                    <span className="font-mono text-[#8a8a93] text-xs shrink-0">{T.expTotal}</span>
                                </div>
                                <p className="font-mono text-[#8a8a93] text-xs -mt-3">{T.expLocation}</p>
                                <div className="flex flex-col gap-2.5 pl-4 border-l border-[#27272a]">
                                    {T.roles.map(({ title, period }) => (
                                        <div key={title} className="flex items-baseline justify-between gap-4">
                                            <span className="text-[#d4d4d8] text-sm">{title}</span>
                                            <span className="font-mono text-[#8a8a93] text-[11px] shrink-0">{period}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* projects */}
                        <section>
                            <SectionTitle>{T.sProjects}</SectionTitle>
                            <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
                                {T.projects.map((p) => (
                                    <a
                                        key={p.name}
                                        href={p.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group flex flex-col gap-1.5"
                                    >
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="font-mono text-white text-sm font-medium group-hover:text-[#22d3ee] transition-colors">
                                                {p.name}
                                            </span>
                                            <ArrowUpRight className="text-[#52525b] group-hover:text-[#22d3ee] transition-colors" />
                                            <span className="ml-auto flex items-center gap-1.5 font-mono text-[#8a8a93] text-[11px] shrink-0">
                                                <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: langColors[p.lang] ?? '#555' }} />
                                                {p.lang}
                                            </span>
                                        </div>
                                        <span className="text-[#a1a1aa] text-xs">{p.subtitle}</span>
                                        <p className="text-sm text-[#a1a1aa] leading-relaxed">{p.description}</p>
                                    </a>
                                ))}
                            </div>
                        </section>

                        {/* skills */}
                        <section>
                            <SectionTitle>{T.sSkills}</SectionTitle>
                            <dl className="flex flex-col gap-3">
                                {(
                                    [
                                        { key: 'backend', items: skills.backend },
                                        { key: 'devops', items: skills.devops },
                                        { key: 'frontend', items: skills.frontend },
                                        { key: 'databases', items: skills.databases },
                                    ] as const
                                ).map(({ key, items }) => (
                                    <div key={key} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4 items-baseline">
                                        <dt className="font-mono text-[#22d3ee] text-[11px] uppercase tracking-wider">{T.skillLabels[key]}</dt>
                                        <dd className="text-sm text-[#d4d4d8] leading-relaxed">{items.join(' · ')}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        {/* devops focus */}
                        <section>
                            <SectionTitle>{T.sDevops}</SectionTitle>
                            <div className="flex flex-col gap-4">
                                {T.devopsFocus.map(({ area, note, status }) => (
                                    <div key={area} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
                                        <span className="text-[#e4e4e7] text-sm font-medium">{area}</span>
                                        <span className={`font-mono text-[10px] uppercase tracking-widest text-right ${status === 'ativo' || status === 'active' ? 'text-[#22d3ee]' : 'text-[#8a8a93]'}`}>
                                            {status}
                                        </span>
                                        <p className="text-[#a1a1aa] text-sm leading-relaxed col-span-2">{note}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* education */}
                        <section>
                            <SectionTitle>{T.sEducation}</SectionTitle>
                            <div className="flex flex-col gap-5">
                                {T.education.map(({ institution, degree, period }) => (
                                    <div key={institution} className="flex flex-col gap-0.5">
                                        <div className="flex items-baseline justify-between gap-4">
                                            <span className="text-white text-sm font-medium">{institution}</span>
                                            <span className="font-mono text-[#8a8a93] text-xs shrink-0">{period}</span>
                                        </div>
                                        <p className="text-[#a1a1aa] text-sm">{degree}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* certifications */}
                        <section>
                            <SectionTitle>{T.sCerts}</SectionTitle>
                            <ul className="flex flex-col gap-3">
                                {certifications.map((cert) => (
                                    <li key={cert.name} className="grid grid-cols-[4.5rem_1fr] gap-4 items-baseline">
                                        <span className={`font-mono text-[11px] text-right ${cert.status === 'progress' ? 'text-[#22d3ee]' : 'text-[#8a8a93]'}`}>
                                            {cert.date ? cert.date[lang] : T.certNow}
                                        </span>
                                        <div className="flex flex-col">
                                            {'href' in cert ? (
                                                <a href={cert.href} target="_blank" rel="noreferrer" className="text-[#d4d4d8] text-sm hover:text-[#22d3ee] transition-colors">
                                                    {cert.name}
                                                </a>
                                            ) : (
                                                <span className="text-[#d4d4d8] text-sm">{cert.name}</span>
                                            )}
                                            <span className="text-[#8a8a93] text-xs">
                                                {cert.institution}
                                                {cert.status === 'progress' && <span className="text-[#22d3ee]"> · {T.certStudying}</span>}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="font-mono text-[#8a8a93] text-xs pt-5 border-t border-[#1f1f23]">
                            {T.footer}
                        </footer>

                    </main>
                </div>
            </div>
        </div>
        </MotionConfig>
    );
}
