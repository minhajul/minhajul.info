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
        "image": "/projects/ayna.png",
        "featured": true,
        "technologies": ['Node.js', 'Playwright', 'SQLite', 'Claude Code', 'AI Agents'],
        "description": "A visual review tool that lets Claude Code see the UI it writes: it drives real Chrome so you can mark up a running page and have the agent fix exactly what you pointed at."
    },
    {
        "title": "NexScraper",
        "url": "https://github.com/minhajul/nex-scraper",
        "featured": true,
        "technologies": ['Next.js', 'Nest.js', 'PostgreSQL', 'Kubernetes', 'Firecrawl', 'Claude API'],
        "description": "A self-hosted scraping platform: scrape a page, crawl a site, or upload documents and get clean Markdown you can search and ask Claude about. A NestJS API queues jobs in Postgres for a Firecrawl worker, all on local Kubernetes."
    },
    {
        "title": "Kube Sandbox",
        "url": "https://github.com/minhajul/kube-sandbox",
        "featured": true,
        "technologies": ['Docker', 'Kubernetes', 'ArgoCD', 'Grafana', 'Prometheus', 'Loki', 'CI/CD', 'Nest.js'],
        "description": "A GitOps-driven microservices sandbox built for practicing Kubernetes, CI/CD, and GitOps locally. It contains two NestJS backend services and a Next.js frontend, deployed to Kubernetes."
    },
    {
        "title": "Laravel Grafana",
        "url": "https://github.com/minhajul/laravel-grafana",
        "image": "/projects/laravel-grafana.png",
        "technologies": ['Laravel', 'Docker', 'Grafana', 'Prometheus'],
        "description": "Monitoring the performance of the Laravel app using Grafana, Prometheus, and Loki. Containerizing the project using Docker."
    },
    {
        "title": "Docker Cleaner",
        "url": "https://github.com/minhajul/docker-cleaner",
        "image": "/projects/docker-cleaner.png",
        "technologies": ['Golang', 'Docker', 'Bubbletea', 'Lipgloss'],
        "description": "This is a terminal user interface (TUI) application built with Go and BubbleTea for cleaning up Docker images and containers."
    },
    {
        "title": "Go - Thundering Herd",
        "url": "https://github.com/minhajul/go-thundering-herd",
        "technologies": ['Golang', 'Docker', 'Kafka', 'System Design', 'PostgreSQL'],
        "description": "A distributed system designed to send millions of emails to users across 100+ different time zones at exactly midnight their local time."
    },
    {
        "title": "Go - Sentinel",
        "url": "https://github.com/minhajul/sentinel",
        "technologies": ['Golang', 'Docker', 'Kafka', 'System Design', 'PostgreSQL', 'Grafana', 'Prometheus', 'Loki'],
        "description": "Sentinel is a high-throughput, append-only event sourcing system designed to provide compliance, traceability, and \"time-travel\" debugging capabilities for enterprise microservices."
    },
    {
        "title": "Kubernetes Microservices",
        "url": "https://github.com/minhajul/kubernetes-microservices",
        "technologies": ['Laravel', 'Next.js', 'Docker', 'Grafana', 'Prometheus', 'Loki', 'Promtail'],
        "description": "A cloud-native application stack featuring Laravel (Backend), Next.js (Frontend), and Kubernetes, complete with a full observability suite (Loki, Grafana, Fluent Bit)."
    }
];
