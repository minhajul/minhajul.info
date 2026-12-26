export type Project = {
    title: string;
    url: string;
    technologies: string[];
    description: string;
    image?: string;
    featured?: boolean;
};

export const projects: Project[] = [
    {
        "title": "Ayna",
        "url": "https://github.com/devShahriar/ayna",
        "image": "/projects/ayna.svg",
        "featured": true,
        "technologies": ['Node.js', 'Playwright', 'SQLite', 'Claude Code', 'AI Agents'],
        "description": "A visual review tool that lets Claude Code see the UI it writes: it drives real Chrome so you can mark up a running page and have the agent fix exactly what you pointed at."
    },
    {
        "title": "NexScraper",
        "url": "https://github.com/minhajul/nex-scraper",
        "image": "/projects/nex-scraper.svg",
        "featured": true,
        "technologies": ['Next.js', 'Nest.js', 'PostgreSQL', 'Kubernetes', 'Firecrawl', 'Claude API'],
        "description": "A self-hosted scraping platform: scrape a page, crawl a site, or upload documents, then search the clean Markdown and ask Claude about it. Runs on local Kubernetes."
    },
    {
        "title": "Kube Sandbox",
        "url": "https://github.com/minhajul/kube-sandbox",
        "image": "/projects/kube-sandbox.svg",
        "featured": true,
        "technologies": ['Docker', 'Kubernetes', 'ArgoCD', 'Grafana', 'Prometheus', 'Loki', 'CI/CD', 'Nest.js'],
        "description": "A GitOps-driven microservices sandbox for practicing Kubernetes, CI/CD, and GitOps locally: two NestJS backend services and a Next.js frontend, deployed to Kubernetes."
    },
    {
        "title": "Jhotpot",
        "url": "https://github.com/minhajul/jhotpot",
        "image": "/projects/jhotpot.svg",
        "technologies": ['Rust', 'macOS', 'AppKit', 'ScreenCaptureKit', 'Homebrew'],
        "description": "A small Mac menu bar app that captures a whole page in one screenshot: it scrolls the page for you, takes pictures on the way down, and joins them into one tall image."
    },
    {
        "title": "Laravel Grafana",
        "url": "https://github.com/minhajul/laravel-grafana",
        "image": "/projects/laravel-grafana.svg",
        "technologies": ['Laravel', 'Docker', 'Grafana', 'Prometheus'],
        "description": "Monitoring the performance of the Laravel app using Grafana, Prometheus, and Loki. Containerizing the project using Docker."
    },
    {
        "title": "Docker Cleaner",
        "url": "https://github.com/minhajul/docker-cleaner",
        "image": "/projects/docker-cleaner.svg",
        "technologies": ['Golang', 'Docker', 'Bubbletea', 'Lipgloss'],
        "description": "This is a terminal user interface (TUI) application built with Go and BubbleTea for cleaning up Docker images and containers."
    },
    {
        "title": "Kubernetes Microservices",
        "url": "https://github.com/minhajul/kubernetes-microservices",
        "image": "/projects/kubernetes-microservices.svg",
        "technologies": ['Laravel', 'Next.js', 'Docker', 'Grafana', 'Prometheus', 'Loki', 'Promtail'],
        "description": "A cloud-native application stack featuring Laravel (Backend), Next.js (Frontend), and Kubernetes, complete with a full observability suite (Loki, Grafana, Fluent Bit)."
    }
];
