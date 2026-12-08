export type Experience = {
    title: string;
    company: string;
    url: string;
    /** "YYYY-MM" */
    start: string;
    /** "YYYY-MM"; omit for a current role */
    end?: string;
    description: string[];
};

export const experiences: Experience[] = [
    {
        title: "Software Consultant",
        company: "Genofax® Life Sciences",
        url: "https://www.genofax.com",
        start: "2026-01",
        description: [
            "Built the Next.js frontend for Wellbeing Hub, a multi-tenant healthcare platform, and develop backend features in its NestJS microservices on PostgreSQL/Prisma, RabbitMQ and Redis",
            "Deployed Wellbeing Hub to AWS with a GitHub Actions pipeline: keyless AWS OIDC authentication, Docker images on ECR, and automated releases that run migrations and promote images only after health checks pass",
            "Building a RAG-based AI chatbot in Python with FastAPI and LangChain, deployed on Cloudflare",
            "Modernise legacy applications by breaking monolithic systems into Kubernetes-based microservices on AWS",
            "Developed a high-performance event-processing platform with Go and Kafka, using message queues and dead-letter queues to stay reliable during traffic spikes",
            "Set up monitoring, logging and alerting with Prometheus, Grafana and Loki, and built AI-powered root-cause analysis tooling that cuts post-incident triage time",
            "Run CI/CD with GitHub Actions, Jenkins and ArgoCD for faster, low-downtime releases, using Tailscale for private-network deployments",
            "Built automated root-cause analysis tooling that cuts post-incident triage time for the diagnostic platforms",
        ],
    },
    {
        title: "Software & Application Lead",
        company: "Genofax® Life Sciences",
        url: "https://www.genofax.com",
        start: "2023-07",
        end: "2025-12",
        description: [
            "Took the core SaaS product from prototype to a production platform, owning the technical roadmap, architecture and delivery",
            "Managed and mentored a team of 10+ engineers; set code review and clean-code standards",
            "Built the Next.js frontend for the core health platform and the Laravel/MySQL APIs behind it",
            "Integrated AI/ML pipelines that analyse raw genetic sequencing data into the platform, generating personalised health reports and food recommendations",
            "Built DogPro end to end, an app that identifies a dog's breed and other details from a photo: Next.js web app, Laravel/MySQL APIs for web and mobile, and production deployment of the AI/ML models on AWS",
            "Built and improved CI/CD pipelines to shorten release cycles, and monitored system performance to find and fix bottlenecks",
            "Reduced MySQL and PostgreSQL query latency, keeping the application fast under high traffic",
            "Architected caching layers and background job queues to offload heavy data-processing tasks and keep user-facing APIs responsive",
            "Worked with product managers, designers and stakeholders to turn requirements into shipped features on schedule",
        ],
    },
    {
        title: "Software & Application Engineer",
        company: "Tenssor Pty Ltd",
        url: "https://www.tenssor.com",
        start: "2018-12",
        end: "2023-06",
        description: [
            "Built a remote monitoring and control system for emergency phones on Australian highways: operators track each phone's battery and status, and change device settings (volume, SIM number) remotely through SMS commands",
            "Led full-stack delivery with Laravel, React and Next.js, improving page performance with server-side rendering and frontend optimisation",
            "Built the backend APIs and device communication for a safety-critical public infrastructure product, from requirements to delivery",
            "Designed caching with Redis, Memcached and Nginx, cutting database load and response times",
            "Optimised MySQL and PostgreSQL schemas for scalability and consistency",
            "Set coding standards, ran code review and mentored engineers; translated product and business requirements into system designs",
        ],
    },
    {
        title: "Sr Software Engineer",
        company: "Mayalogy Private Ltd",
        url: "https://www.linkedin.com/company/mayaiswithyou/",
        start: "2015-06",
        end: "2018-11",
        description: [
            "Designed and built a highly available, scalable backend system supporting 1M monthly active users, maintaining low latency under peak load",
            "Developed server-side applications using Python, PHP (Laravel), Node.js, Vue.js, and MySQL",
            "Provisioned and managed AWS infrastructure (RDS, API Gateway, Lambda, SQS) using CloudFormation, reducing setup and eliminating manual errors",
            "Integrated third-party APIs including Facebook, Google Graph, and Account Kit, increasing social login adoption to 65% of new users",
            "Built real-time systems using Socket.io, reducing response time and improving user retention",
            "Implemented caching strategies using Nginx, Redis to improve system performance and reduce server load",
            "Monitored application and server performance, identifying bottlenecks and applying optimisations",
            "Developed automated browser testing workflows using Selenium, reducing regression testing time",
            "Managed project tasks and coordinated team activities using Asana to ensure smooth and timely delivery",
        ],
    },
    {
        title: "Web Developer",
        company: "Melbweb",
        url: "https://www.linkedin.com/company/melbweb/",
        start: "2014-11",
        end: "2015-05",
        description: [
            "Built and customised WordPress themes and plugins for marketplace clients, improving site functionality, performance and user experience",
            "Customise Wordpress theme and plugin based on system requirements",
            "Manage Server and cPanel",
        ],
    },
];
