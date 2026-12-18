const cv={
  "name": "Phuc Ho",
  "role": "Software Engineer",
  "intro": "I build backend systems for live data, AI workflows, and collaborative tools.",
  "education": {
    "school": "Knox College",
    "location": "Galesburg, IL",
    "degree": "Bachelor of Science in Computer Science",
    "graduation": "May 2028",
    "gpa": "3.93/4.0",
    "courses": [
      "Database Systems",
      "Data Structures",
      "Algorithm Design and Analysis",
      "Statistics",
      "Cloud Computing",
      "Networking"
    ]
  },
  "contact": {
    "email": "751920hotanphuc@gmail.com",
    "linkedin": null,
    "github": null,
    "resumePdf": null
  },
  "experience": [
    {
      "id": "observable",
      "name": "Observable Space",
      "shop": "Tiệm Ảnh Thiên Văn",
      "role": "Software Engineer Intern",
      "date": "May 2026 – Sep 2026",
      "place": "Los Angeles, CA",
      "metric": "<5 ms",
      "label": "Live sky-view data delivery",
      "summary": "I helped astronomers decide when the sky was clear enough to use a telescope.",
      "details": [
        "Replaced REST/JSON ingestion with per-device Go and gRPC streams and added a read-path index. Live sky data arrived in under 5 ms, down from hundreds of milliseconds.",
        "Moved a MongoDB collection to DynamoDB, stored large blobs in S3 to stay below the 400 KB item limit, and kept operator sessions in Redis.",
        "Deployed a PyTorch U-Net trained on 9,000+ labeled frames through Celery with OpenTelemetry. The workflow removed 4+ hours of daily manual sky checks across 200+ observatory sites.",
        "Added staging integration tests and an Argo CD sync gate on EKS, replacing six manual promotion steps with a deployment taking under 10 minutes."
      ],
      "stack": [
        "Go",
        "gRPC",
        "DynamoDB",
        "S3",
        "Redis",
        "PyTorch",
        "Celery",
        "OpenTelemetry",
        "GitHub Actions",
        "Argo CD",
        "EKS"
      ]
    },
    {
      "id": "katch",
      "name": "Katch Data",
      "shop": "Cà Phê & Sạp Báo",
      "role": "Software Engineer Intern",
      "date": "May 2025 – Aug 2025",
      "place": "Woodside, CA",
      "metric": "<15 s",
      "label": "Creator vetting that used to take hours",
      "summary": "I helped brands check creator risk and fit before signing a deal.",
      "details": [
        "Ran retrieval, risk, and brand-fit agents in parallel with LangGraph, cutting screening time from hours to under 15 seconds.",
        "Normalized creator data with Python and evaluated a hybrid RAG service in CI. Citation validation and structured output improved answer accuracy by 30%. Three internal services use the API.",
        "Reduced p95 latency by 45% at 200+ concurrent requests through NGINX load balancing, caching, and asynchronous RabbitMQ ingestion.",
        "Replaced polling with server-sent events, cutting update time from 3 seconds to under 100 ms and removing 700+ client requests per hour."
      ],
      "stack": [
        "Python",
        "Apify",
        "RAG",
        "LangGraph",
        "NGINX",
        "RabbitMQ",
        "SSE"
      ]
    },
    {
      "id": "fpt",
      "name": "FPT Smart Cloud",
      "division": "FPT.AI Product Division",
      "shop": "Tiệm In Chứng Từ",
      "role": "Software Engineer Intern, Banking & Financial Services",
      "date": "Jan 2025 – Mar 2025",
      "place": "Remote",
      "metric": "65% → 95%",
      "label": "Successful agent tool calls across 200 evaluation tasks",
      "summary": "I built document services and made agent calls more reliable for financial workflows.",
      "details": [
        "Validated tool arguments with Pydantic before execution in a LangChain and Azure OpenAI agent. Tool-call success rose from 65% to 95% on a 200-task evaluation.",
        "Shipped FastAPI services on AWS handling 5,000+ files daily with LLM processing, cancellation, and safe retries.",
        "Eliminated lost updates with 20+ concurrent writers by switching to an append-only insert log in ClickHouse.",
        "Reduced support tickets by 40% with retries, timeouts, and error logging across agent runs and six backend integrations."
      ],
      "stack": [
        "FastAPI",
        "AWS",
        "ClickHouse",
        "Pydantic",
        "LangChain",
        "Azure OpenAI"
      ]
    },
    {
      "id": "robotics",
      "name": "Robotics HCMUS",
      "shop": "Sửa Máy & Điện Tử",
      "role": "Software Engineer Intern",
      "date": "May 2024 – Aug 2024",
      "place": "Ho Chi Minh City, Vietnam",
      "metric": "40% lower",
      "label": "End-to-end dashboard update latency",
      "summary": "I built live tools for engineers monitoring and debugging robots in the lab.",
      "details": [
        "Streamed 100 Hz sensor readings and YOLOv8 detections to a robot dashboard over Node.js WebSockets, reducing end-to-end update latency by 40%.",
        "Separated camera capture and C++ inference on a dedicated thread pool, eliminating camera I/O stalls and sustaining 48+ hours of continuous operation.",
        "Sped up regression triage by 60% with unit and hardware-in-the-loop integration tests running in Docker on each commit."
      ],
      "stack": [
        "C++",
        "Node.js",
        "WebSocket",
        "YOLOv8",
        "Docker"
      ]
    }
  ],
  "projects": [
    {
      "id": "audio-writer",
      "name": "Audio Writer",
      "metric": "1,000+ users",
      "label": "Collaborative writing for Vietnamese fiction",
      "summary": "Writers can co-edit a story, branch into another version, and queue narration.",
      "details": [
        "Built the React and TypeScript frontend and PostgreSQL data model with Git-style story forks and commits, OAuth 2.0 PKCE login, and Stripe billing across three tiers.",
        "Synced eight concurrent writers in under 40 ms using Yjs CRDTs.",
        "Queued narration and AI generation with BullMQ workers, retries, and provider concurrency limits. Enqueue latency stayed under 140 ms."
      ],
      "stack": [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "Yjs",
        "Stripe"
      ],
      "github": null,
      "live": null
    },
    {
      "id": "animal-go",
      "name": "Animal GO",
      "event": "HackPrinceton",
      "metric": "68% → 83%",
      "label": "Top-3 species retrieval accuracy",
      "summary": "Players submit wildlife photos and get species suggestions checked against biodiversity sources.",
      "details": [
        "Combined pgvector semantic search, BM25, and cross-encoder reranking. Top-3 retrieval accuracy rose from 68% to 83% on a curated set of 200 questions.",
        "Connected Gemini vision to an MCP server calling three biodiversity APIs, including GBIF and IUCN, to cross-check predictions and return schema-validated data.",
        "Handled 100+ concurrent submissions in load tests with rate-limited Kafka workers. Streaming partial tokens brought time to first token below one second."
      ],
      "stack": [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Kafka",
        "Redis",
        "Gemini",
        "MCP"
      ],
      "github": null,
      "live": null
    }
  ],
  "skills": {
    "Languages": [
      "Python",
      "SQL",
      "TypeScript",
      "JavaScript",
      "Go",
      "C++",
      "Java"
    ],
    "Data & Backend": [
      "PostgreSQL",
      "Relational Data Modeling",
      "REST APIs",
      "FastAPI",
      "Django",
      "Node.js",
      "Kafka",
      "RabbitMQ",
      "Celery",
      "Redis",
      "DynamoDB",
      "MongoDB",
      "ClickHouse",
      "S3"
    ],
    "Frontend & AI": [
      "React",
      "Next.js",
      "LangGraph",
      "LangChain",
      "RAG",
      "MCP",
      "Gemini API",
      "Azure OpenAI",
      "PyTorch"
    ],
    "Quality & Operations": [
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "AWS",
      "OpenTelemetry",
      "Monitoring",
      "Integration Testing"
    ]
  }
}