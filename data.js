window.PORTFOLIO_DATA = {
  about:
    'Cloud & DevOps Engineer operating at the intersection of production infrastructure, MLOps, SRE observability, and Applied AI. Experienced across AWS, Azure, and Oracle Cloud, architecting scalable Kubernetes clusters (EKS, AKS, K3s, k3d), automated GitOps delivery pipelines, and Infrastructure as Code via Terraform. As an AI Platform & Systems Engineer, I engineer high-performance inference pipelines across specialized hardware accelerators—including Google Cloud TPU v5e systolic arrays via PyTorch-XLA and bare-metal NVIDIA CUDA offload—solving kernel graph compilation bottlenecks, memory hierarchy constraints, and isolated container networking. As a Forward Deployment Engineer (FDE), I bridge GenAI pipelines (FastAPI, ChromaDB, vector search, evaluation harnesses) directly into live enterprise applications with zero upstream codebase modification, enforcing strict DevSecOps, observability, and zero-downtime deployment strategies.',

  timeline: [
    {
      title: "DevOps & Cloud Engineer",
      meta: "",
      text: "Architecting and operating AWS/Azure cloud infrastructure, Kubernetes clusters (EKS, AKS), Terraform IaC modules, open-source CI/CD & GitOps pipelines (Jenkins, GitHub Actions, ArgoCD), and production observability stacks."
    },
    {
      title: "MSc Engineering Management",
      meta: "Brunel University London",
      text: "Graduate degree focused on systems engineering, operations management, and technical leadership across complex engineering lifecycles."
    }
  ],

  skills: [
    {
      title: "AI Infrastructure & Acceleration",
      summary: "Hardware Compute & Graph Optimization",
      tags: [
        { label: "Google Cloud TPU v5e", highlight: true },
        { label: "NVIDIA CUDA 13.0", highlight: true },
        { label: "PyTorch-XLA" },
        { label: "OpenXLA" },
        { label: "vLLM" },
        { label: "Ollama" },
        { label: "bfloat16 Execution" }
      ]
    },
    {
      title: "Cloud & Orchestration",
      summary: "Distributed Multi-Cluster Workloads",
      tags: [
        { label: "AWS (EKS, EC2, S3, VPC)", highlight: true },
        { label: "Azure (AKS)", highlight: true },
        { label: "Oracle Cloud" },
        { label: "Kubernetes (K3s / k3d)" },
        { label: "Helm" },
        { label: "Docker & Compose" },
        { label: "Linux Kernel & Storage" }
      ]
    },
    {
      title: "DevOps, IaC & GitOps",
      summary: "Automated Delivery & Security Gates",
      tags: [
        { label: "Terraform (IaC)", highlight: true },
        { label: "GitHub Actions", highlight: true },
        { label: "Jenkins" },
        { label: "ArgoCD (GitOps)" },
        { label: "Blue-Green / Canary" },
        { label: "SonarQube & Trivy" }
      ]
    },
    {
      title: "Applied GenAI, SRE & Observability",
      summary: "RAG Systems & Full-Stack Telemetry",
      tags: [
        { label: "FastAPI & ChromaDB", highlight: true },
        { label: "Prometheus & Grafana", highlight: true },
        { label: "Loki, Tempo & Alloy" },
        { label: "OpenTelemetry" },
        { label: "Datadog" },
        { label: "CloudWatch" },
        { label: "MCP (Model Context Protocol)" },
        { label: "Nginx & Bash" }
      ]
    }
  ],

  categories: [
    { id: "all", label: "All" },
    { id: "ai-infra", label: "AI / ML Infra" },
    { id: "cloud-sre", label: "Cloud & SRE" },
    { id: "fullstack-mobile", label: "Full-Stack & Mobile" }
  ],

  projects: [
    {
      category: "ai-infra",
      title: "Cloud TPU v5e LLM Serving Pipeline",
      badges: [
        { text: "Google Cloud TPU v5e", orange: true },
        { text: "OpenXLA & PyTorch" }
      ],
      subtitle: "Hardware-Accelerated Systolic Array Inference, XLA Graph Compilation & Web UI Serving",
      desc: 'An end-to-end cloud-native serving pipeline executing Qwen2.5-Coder-1.5B-Instruct on Google Cloud TPU v5e-1 accelerators with native PyTorch (<code>torch.device("tpu")</code>) and OpenXLA. Resolved XLA graph recompilation bottlenecks, eliminated causal decoder attention masking bugs via strict left-padding, and scaled batched throughput by 6x while exposing an interactive Gradio web serving interface.',
      features: [
        "<strong>Systolic Array Optimization:</strong> Deployed 1.5B parameter models in native bfloat16 onto TPU High Bandwidth Memory (HBM), driving warm inference from 26.84s down to 6.38s via cached computation graphs.",
        "<strong>Causal Attention &amp; Graph Stabilization:</strong> Diagnosed and resolved right-padding token corruption artifacts in autoregressive decoding by implementing left-side causal alignment (<code>padding_side='left'</code>), scaling batched throughput to 38.1 tok/s.",
        "<strong>Interactive Serving &amp; UI Integration:</strong> Built an integrated Gradio chat interface connected directly to the TPU execution context with dynamic token controls and public HTTPS reverse-tunnel ingress."
      ],
      tags: ["Google Cloud TPU v5e", "PyTorch-XLA", "OpenXLA", "Hugging Face Transformers", "Gradio", "bfloat16", "Python"],
      arch: "tpu",
      links: [
        { label: "Repository", href: "https://github.com/KishanGollamudi/AirLink", type: "github" },
        { label: "Discuss Architecture", href: "mailto:gnmskishan@gmail.com?subject=Inquiry:%20Cloud%20TPU%20v5e%20Serving%20Pipeline", type: "mail" }
      ]
    },
    {
      category: "ai-infra",
      title: "Cloud-Native GPU Inference & Edge LLM Serving",
      badges: [
        { text: "CUDA 13.0", orange: true },
        { text: "K3s & Systems" }
      ],
      subtitle: "Bare-Metal CUDA Offload, Storage Decoupling & Bridge Networking",
      desc: "An end-to-end containerized LLM serving stack with full GPU offload on Linux. Decoupled runtime storage across physical block devices to prevent root filesystem exhaustion, bridged multi-namespace container-to-host networking via systemd overrides, and verified real-time CUDA compute allocation.",
      features: [
        "<strong>Storage Decoupling &amp; Block Provisioning:</strong> Re-routed container daemon runtime (<code>data-root</code>) to a dedicated block partition with host-path volume binds, ensuring 0% root partition utilization during multi-GB image pulls and weight caching.",
        "<strong>CUDA Acceleration &amp; VRAM Optimization:</strong> Integrated NVIDIA driver stack (580.x, CUDA 13.0) with 100% parameter layer offload for Qwen2.5-Coder, maintaining compute occupancy at ~1.18 GiB / 4 GiB VRAM with zero host memory thrashing.",
        "<strong>Multi-Interface Bridge Discovery:</strong> Implemented systemd service overrides (<code>OLLAMA_HOST=0.0.0.0</code>) with <code>host-gateway</code> DNS mapping, resolving bridge isolation constraints for seamless UI-to-daemon API proxying."
      ],
      tags: ["Kubernetes (K3s)", "NVIDIA CUDA", "Docker", "vLLM / Ollama", "Open WebUI", "Linux Systems"],
      links: [
        { label: "Discuss Architecture", href: "mailto:gnmskishan@gmail.com?subject=Inquiry:%20Cloud-Native%20GPU%20Inference%20&%20LLM%20Serving", type: "mail" }
      ]
    },
    {
      category: "cloud-sre",
      title: "K3d_SRE_Lab (Observability & AIOps Sandbox)",
      badges: [
        { text: "Kubernetes (k3d)", orange: true },
        { text: "LGTM + OTel" }
      ],
      subtitle: "Full-Stack Telemetry Pipeline with Simulated Incident Streams",
      desc: "A local Kubernetes observability and AIOps sandbox designed to correlate metrics, logs, and distributed traces in real time. Pairs the Grafana LGTM stack with OpenTelemetry ingestion and a Python error-injection stream to simulate production incidents and validate alerting workflows.",
      features: [
        "<strong>Unified LGTM Telemetry Stack:</strong> Deployed Prometheus, Grafana, Loki, Tempo, and Grafana Alloy inside a multi-node k3d cluster for single-pane-of-glass troubleshooting.",
        "<strong>OpenTelemetry Instrumentation:</strong> Routed application telemetry through the OpenTelemetry Collector to standardize trace-to-log correlation across microservices.",
        "<strong>Incident Simulation:</strong> Built <code>api_error_stream.py</code> to generate controllable API latency spikes and HTTP error bursts for testing dashboards and AIOps triage logic."
      ],
      tags: ["Kubernetes (k3d)", "Prometheus", "Grafana", "Loki & Tempo", "Alloy", "OpenTelemetry", "Python"],
      arch: "sre",
      links: [
        { label: "Discuss Architecture", href: "mailto:gnmskishan@gmail.com?subject=Inquiry:%20K3d_SRE_Lab%20Observability%20Sandbox", type: "mail" }
      ]
    },
    {
      category: "ai-infra",
      title: "eval_harness (DevGear Studio RAG Evaluation)",
      badges: [
        { text: "50-Case Harness", orange: true },
        { text: "RAG & Docker" }
      ],
      subtitle: "Automated LLM Regression & Groundedness Evaluation Suite",
      desc: "A reproducible AI evaluation repository pairing the DevGear Studio storefront and a RAG backend with a 50-case automated evaluation harness, orchestrated end-to-end via Docker Compose to benchmark retrieval accuracy and response quality.",
      features: [
        "<strong>50-Case Test Suite:</strong> Structured evaluation cases measuring factual grounding, retrieval relevance, and edge-case failure modes across catalog queries.",
        "<strong>Full-Stack Storefront + RAG Backend:</strong> Coupled a live DevGear Studio frontend with a containerized retrieval backend to test realistic user prompts.",
        "<strong>Reproducible Orchestration:</strong> Packaged services with Docker Compose for deterministic local and CI evaluation runs."
      ],
      tags: ["Python", "RAG Evaluation", "Docker Compose", "FastAPI", "LLM Benchmarking"],
      links: [
        { label: "View Repository", href: "https://github.com/KishanGollamudi/eval_harness", type: "github" }
      ]
    },
    {
      category: "cloud-sre",
      title: "Forward Deployment Project (AI / RAG & Hybrid Ingress)",
      badges: [
        { text: "Zero-Codebase Injection", orange: true },
        { text: "AWS EC2 & Colab T4" }
      ],
      subtitle: "Dual-Mode Deployment: Production EC2 Stack + Hybrid Cloud Edge GPU Branch",
      desc: "An enterprise-grade Forward Deployment Engineering (FDE) pipeline embedding a RAG-grounded AI assistant directly into OWASP Juice Shop without modifying upstream application code. Supports both a self-contained AWS EC2 deployment (OpenAI <code>gpt-4o-mini</code>) and a hybrid-cloud edge inference branch bridging GitHub Codespaces to a remote Google Colab T4 GPU running <code>Qwen2.5-1.5B-Instruct</code>.",
      features: [
        "<strong>Zero-Codebase DOM Injection:</strong> Leveraged Nginx <code>sub_filter</code> to inject <code>ai-widget.js</code> into <code>&lt;head&gt;</code> with deferred execution, bypassing Angular SPA hydration and DOM sanitization with zero upstream edits.",
        "<strong>Targeted RAG Architecture:</strong> Engineered vector similarity search via ChromaDB (<code>all-MiniLM-L6-v2</code>) inside FastAPI to ground model responses strictly in catalog inventory and pricing data.",
        "<strong>AWS EC2 Production Mode (<code>main</code>):</strong> Multi-container Docker Compose deployment on Ubuntu 24.04 EC2 with health checks and automated vector ingestion.",
        "<strong>Hybrid Edge GPU Mode (<code>feature/tpu-automation-pipeline</code>):</strong> Authenticated ngrok tunnel linking local Codespaces stacks to remote Colab T4 GPU inference, resolving ephemeral tunnel resets (<code>ERR_NGROK_3200</code>), 504 timeouts, and container DNS IP caching (502 Bad Gateway)."
      ],
      tags: ["FastAPI (Python)", "ChromaDB", "Nginx Reverse Proxy", "Docker Compose", "AWS EC2", "Google Colab T4", "Qwen2.5-1.5B", "ngrok Tunnel"],
      arch: "fde",
      links: [
        { label: "Main (EC2)", href: "https://github.com/KishanGollamudi/Forward-Deployment-Project", type: "github" },
        { label: "Hybrid Branch", href: "https://github.com/KishanGollamudi/Forward-Deployment-Project/tree/feature/tpu-automation-pipeline", type: "github" }
      ]
    },
    {
      category: "fullstack-mobile",
      title: "Naada Audio Ecosystem (formerly Mehfil)",
      badges: [
        { text: "MIT Licensed", orange: true },
        { text: "Web & Android" }
      ],
      subtitle: "Cross-Platform Music Streaming, Song-Adaptive UI & Automated APK CI/CD",
      desc: "A personal cross-platform music streaming platform pairing a Node.js web catalog with a native Kotlin/Jetpack Compose Android client. Rebranded from Mehfil to Naada with direct JioSaavn audio streams, on-device NewPipeExtractor playback into Media3 ExoPlayer, Room persistent playlists, and LRCLib synced lyrics.",
      features: [
        "<strong>Dynamic Song-Adaptive UI:</strong> Interface accents automatically shift to match the active track's artwork palette while keeping persistent liked songs and Room-backed playlists across reboots.",
        "<strong>Playback &amp; Ranking Resilience:</strong> Prioritized native JioSaavn track resolution (<code>rankScore</code> weighting) with on-device NewPipeExtractor fallback inside Media3/ExoPlayer and search caching.",
        "<strong>Headless CI/CD &amp; Security Gates:</strong> Automated GitHub Actions workflow running CLI tests, Trivy/SonarQube security checks, and incremental release APK versioning (<code>v0.0.2</code> → <code>v0.1.0</code>)."
      ],
      tags: ["Kotlin", "Jetpack Compose", "Media3 / ExoPlayer", "Room DB", "NewPipeExtractor", "GitHub Actions CI/CD", "Trivy & SonarQube"],
      links: [
        { label: "Repository", href: "https://github.com/KishanGollamudi/mehfil-android", type: "github" },
        { label: "Releases", href: "https://github.com/KishanGollamudi/mehfil-android/releases", type: "download" }
      ]
    },
    {
      category: "fullstack-mobile",
      title: "OmniGPT & Arthur AI (Web & Android)",
      badges: [
        { text: "v1.1.4 Release", orange: true },
        { text: "FastAPI & Kotlin" }
      ],
      subtitle: "Multi-Provider LLM Router, Multi-Theme Web UI & Voice-Enabled Android App",
      desc: "An end-to-end AI chat platform pairing a FastAPI SSE-streaming backend on Render with a multi-theme web interface and the Arthur AI Android client featuring a restored animated Orb voice interface, British neural speech synthesis, and headless GitHub Actions APK releases.",
      features: [
        "<strong>Multi-Theme Web Experience:</strong> Built pastel and cyberpunk theme switching—Iris (default), Mint, Cloud, and Cyberpunk Lavender—with an animated Orb UI for hands-free voice turn-taking.",
        "<strong>API Contract &amp; Multimodal Alignment:</strong> Resolved routing and streaming mismatches between Android and FastAPI (<code>/api/auth/login</code>, <code>POST /api/chat</code>) while formatting image attachments into <code>image_url</code> payloads.",
        "<strong>British Neural Voice &amp; CI Hardening:</strong> Added <code>edge-tts</code> (<code>en-GB-RyanNeural</code>) streaming speech synthesis and automated lint, Robolectric unit tests, APK builds, and GitHub Releases in CI."
      ],
      tags: ["FastAPI (Python)", "Kotlin", "Jetpack Compose", "Render", "edge-tts (en-GB)", "GitHub Actions CI/CD", "Robolectric", "pytest & ruff"],
      links: [
        { label: "Repository", href: "https://github.com/KishanGollamudi/OmniGPT", type: "github" },
        { label: "Download v1.1.4 APK", href: "https://github.com/KishanGollamudi/OmniGPT/releases/tag/v1.1.4", type: "download" }
      ]
    }
  ],

  achievements: [
    "<strong>AWS Certified Solutions Architect – Associate (SAA-C03):</strong> Validated cloud architecture expertise across resilient, high-performing, secure, and cost-optimized AWS workloads.",
    "<strong>6x TPU Throughput Acceleration:</strong> Optimized PyTorch-XLA autoregressive generation on Google Cloud TPU v5e systolic arrays, scaling batched matrix throughput from 6.4 tok/s to 38.1 tok/s while mitigating dynamic graph recompilation cycles.",
    "<strong>Causal Mask Stabilization:</strong> Diagnosed and resolved decoder token degradation artifacts on Cloud TPU architectures by enforcing strict causal left-padding (<code>padding_side='left'</code>) across attention masks.",
    "<strong>0% Root Disk Exhaustion:</strong> Decoupled container runtime data storage to secondary block devices (<code>/dev/sdb2</code>) during multi-gigabyte LLM image pulls and weight caching.",
    "<strong>100% CUDA Hardware Offload:</strong> Configured native NVIDIA driver and CUDA 13.0 integration for Qwen2.5-Coder inference, maintaining steady compute occupancy at ~1.18 GiB / 4 GiB VRAM with zero host memory thrashing.",
    "<strong>Zero-Codebase AI Injection &amp; Hybrid Ingress:</strong> Engineered an enterprise RAG assistant (FastAPI + ChromaDB) injected via Nginx <code>sub_filter</code> into OWASP Juice Shop with zero upstream edits—running both on AWS EC2 and via a hybrid Codespaces-to-Colab T4 ngrok tunnel.",
    "<strong>Headless Cloud Packaging:</strong> Automated Android APK builds, Trivy/SonarQube scans, and incremental release delivery via GitHub Actions CI/CD pipelines, bypassing local workstation SDK dependencies.",
    "<strong>40% Deployment Acceleration:</strong> Optimized production CI/CD delivery pipelines for automated testing, container image scanning, and zero-downtime canary rollouts to Kubernetes (Amazon EKS)."
  ],

  diagrams: {
    tpu: {
      title: "Cloud TPU v5e LLM Serving Pipeline",
      subtitle: "PyTorch-XLA + OpenXLA Systolic Array Execution Flow",
      note: "Strict left-padding (padding_side='left') aligns causal decoder attention masks across batched prompts, while cached XLA graphs eliminate recompilation overhead to scale throughput from 6.4 to 38.1 tok/s.",
      svg: `
        <svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <defs><marker id="arrow-tpu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#f79a32"/></marker></defs>
          <rect x="12" y="55" width="130" height="72" rx="10" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="77" y="86" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">Gradio Web UI</text>
          <text x="77" y="106" fill="#d3af86" font-size="11" text-anchor="middle">HTTPS Tunnel</text>
          <line x1="142" y1="91" x2="188" y2="91" stroke="#f79a32" stroke-width="2" marker-end="url(#arrow-tpu)"/>
          <rect x="192" y="45" width="160" height="92" rx="10" fill="#2e2315" stroke="#f79a32" stroke-width="1.6"/>
          <text x="272" y="76" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">Tokenizer &amp; Batcher</text>
          <text x="272" y="96" fill="#f79a32" font-size="11" text-anchor="middle">padding_side='left'</text>
          <text x="272" y="116" fill="#d3af86" font-size="11" text-anchor="middle">Static Shape Buckets</text>
          <line x1="352" y1="91" x2="398" y2="91" stroke="#f79a32" stroke-width="2" marker-end="url(#arrow-tpu)"/>
          <rect x="402" y="45" width="155" height="92" rx="10" fill="#2e2315" stroke="#dc3958" stroke-width="1.6"/>
          <text x="479" y="76" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">PyTorch-XLA</text>
          <text x="479" y="96" fill="#dc3958" font-size="11" text-anchor="middle">OpenXLA Compiler</text>
          <text x="479" y="116" fill="#d3af86" font-size="11" text-anchor="middle">Cached HLO Graph</text>
          <line x1="557" y1="91" x2="603" y2="91" stroke="#f79a32" stroke-width="2" marker-end="url(#arrow-tpu)"/>
          <rect x="607" y="45" width="140" height="92" rx="10" fill="#2e2315" stroke="#f79a32" stroke-width="1.6"/>
          <text x="677" y="76" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">TPU v5e-1 HBM</text>
          <text x="677" y="96" fill="#f79a32" font-size="11" text-anchor="middle">Qwen2.5-Coder 1.5B</text>
          <text x="677" y="116" fill="#d3af86" font-size="11" text-anchor="middle">bfloat16 · 38.1 tok/s</text>
        </svg>`
    },
    sre: {
      title: "K3d_SRE_Lab Observability & AIOps Architecture",
      subtitle: "Unified LGTM Stack + OpenTelemetry Collector in k3d",
      note: "Simulated latency spikes and HTTP errors flow through OpenTelemetry Collector and Grafana Alloy so metrics, logs, and distributed traces share trace IDs inside Grafana.",
      svg: `
        <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <defs><marker id="arrow-sre" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#f79a32"/></marker></defs>
          <rect x="14" y="72" width="150" height="76" rx="10" fill="#2e2315" stroke="#dc3958" stroke-width="1.6"/>
          <text x="89" y="103" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">api_error_stream.py</text>
          <text x="89" y="123" fill="#d3af86" font-size="11" text-anchor="middle">Synthetic Errors &amp; Load</text>
          <line x1="164" y1="110" x2="210" y2="110" stroke="#f79a32" stroke-width="2" marker-end="url(#arrow-sre)"/>
          <rect x="214" y="64" width="150" height="92" rx="10" fill="#2e2315" stroke="#f79a32" stroke-width="1.6"/>
          <text x="289" y="98" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">OTel Collector</text>
          <text x="289" y="118" fill="#f79a32" font-size="11" text-anchor="middle">&amp; Grafana Alloy</text>
          <text x="289" y="138" fill="#d3af86" font-size="10.5" text-anchor="middle">OTLP Ingest Pipeline</text>
          <line x1="364" y1="90" x2="420" y2="42" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-sre)"/>
          <line x1="364" y1="110" x2="420" y2="110" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-sre)"/>
          <line x1="364" y1="130" x2="420" y2="178" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-sre)"/>
          <rect x="424" y="16" width="140" height="52" rx="8" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="494" y="40" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">Prometheus</text>
          <text x="494" y="56" fill="#d3af86" font-size="10.5" text-anchor="middle">Metrics &amp; Alerts</text>
          <rect x="424" y="84" width="140" height="52" rx="8" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="494" y="108" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">Loki</text>
          <text x="494" y="124" fill="#d3af86" font-size="10.5" text-anchor="middle">Structured Logs</text>
          <rect x="424" y="152" width="140" height="52" rx="8" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="494" y="176" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">Tempo</text>
          <text x="494" y="192" fill="#d3af86" font-size="10.5" text-anchor="middle">Distributed Traces</text>
          <line x1="564" y1="42" x2="612" y2="92" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-sre)"/>
          <line x1="564" y1="110" x2="612" y2="110" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-sre)"/>
          <line x1="564" y1="178" x2="612" y2="128" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-sre)"/>
          <rect x="616" y="72" width="130" height="76" rx="10" fill="#2e2315" stroke="#f79a32" stroke-width="1.8"/>
          <text x="681" y="103" fill="#ffffff" font-size="13.5" font-weight="600" text-anchor="middle">Grafana UI</text>
          <text x="681" y="123" fill="#f79a32" font-size="11" text-anchor="middle">Correlation &amp; Triage</text>
        </svg>`
    },
    fde: {
      title: "Forward Deployment Project (Dual-Mode AI / RAG)",
      subtitle: "Zero-Codebase Nginx sub_filter Injection + EC2 / Hybrid Edge Inference",
      note: "Nginx injects ai-widget.js at runtime into OWASP Juice Shop without touching upstream code. Chat requests hit FastAPI + ChromaDB and route to either OpenAI gpt-4o-mini (main) or a Colab T4 GPU over ngrok (hybrid branch).",
      svg: `
        <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <defs><marker id="arrow-fde" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#f79a32"/></marker></defs>
          <rect x="12" y="72" width="110" height="76" rx="10" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="67" y="104" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">Browser</text>
          <text x="67" y="124" fill="#d3af86" font-size="10.5" text-anchor="middle">ai-widget.js</text>
          <line x1="122" y1="110" x2="162" y2="110" stroke="#f79a32" stroke-width="2" marker-end="url(#arrow-fde)"/>
          <rect x="166" y="64" width="144" height="92" rx="10" fill="#2e2315" stroke="#f79a32" stroke-width="1.6"/>
          <text x="238" y="96" fill="#ffffff" font-size="13" font-weight="600" text-anchor="middle">Nginx Proxy</text>
          <text x="238" y="116" fill="#f79a32" font-size="11" text-anchor="middle">sub_filter Injection</text>
          <text x="238" y="136" fill="#d3af86" font-size="10.5" text-anchor="middle">Zero Upstream Edits</text>
          <line x1="310" y1="88" x2="358" y2="54" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-fde)"/>
          <line x1="310" y1="132" x2="358" y2="162" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-fde)"/>
          <rect x="362" y="24" width="170" height="60" rx="8" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="447" y="50" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">OWASP Juice Shop</text>
          <text x="447" y="68" fill="#d3af86" font-size="10.5" text-anchor="middle">Legacy Angular SPA</text>
          <rect x="362" y="124" width="170" height="72" rx="8" fill="#2e2315" stroke="#dc3958" stroke-width="1.6"/>
          <text x="447" y="152" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">FastAPI + ChromaDB</text>
          <text x="447" y="170" fill="#dc3958" font-size="10.5" text-anchor="middle">all-MiniLM-L6-v2 RAG</text>
          <text x="447" y="185" fill="#d3af86" font-size="10" text-anchor="middle">Catalog Grounding</text>
          <line x1="532" y1="145" x2="568" y2="82" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-fde)"/>
          <line x1="532" y1="160" x2="568" y2="174" stroke="#f79a32" stroke-width="1.8" marker-end="url(#arrow-fde)"/>
          <rect x="572" y="42" width="176" height="72" rx="8" fill="#2e2315" stroke="#d3af86" stroke-width="1.4"/>
          <text x="660" y="70" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">AWS EC2</text>
          <text x="660" y="90" fill="#d3af86" font-size="10.5" text-anchor="middle">OpenAI gpt-4o-mini</text>
          <rect x="572" y="138" width="176" height="72" rx="8" fill="#2e2315" stroke="#dc3958" stroke-width="1.4"/>
          <text x="660" y="166" fill="#ffffff" font-size="12.5" font-weight="600" text-anchor="middle">Colab T4 GPU</text>
          <text x="660" y="186" fill="#dc3958" font-size="10.5" text-anchor="middle">Hybrid ngrok Ingress</text>
        </svg>`
    }
  }
};
