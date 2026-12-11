import type { Project } from "./types";

export const flagshipProjects: Project[] = [
  {
    slug: "mednexus",
    name: "MEDNEXUS",
    tagline: "Local-first 3D human anatomy & hybrid clinical intelligence workspace",
    summary:
      "Full-stack clinical research and 3D anatomy workspace pairing a 1,065-part dual-sex WebGL anatomy catalog with a three-layer FastAPI triage, OCR, and evidence-retrieval backend.",
    description:
      "MEDNEXUS separates deterministic clinical protocols from local LLM reasoning so safety-critical red flags lock to audited rules while optional local Ollama models only synthesize traceable explanations. Built across Next.js, Three.js / React Three Fiber, FastAPI, PyMuPDF, RapidOCR, and SQLite (synthetic/educational prototype — not clinically cleared).",
    problemSolved:
      "Clinical AI assistants routinely hallucinate dosages, fabricate missing lab intervals, or override emergency red flags — while anatomical 3D viewers remain disconnected from patient/doctor symptom workflows.",
    contribution:
      "Architected the 3-layer deterministic-vs-LLM boundary, audited the 1,065-part dual-sex 3D anatomy catalog across 11 systems (19 GLBs), engineered PyMuPDF + RapidOCR lab parsers with prompt-injection quarantine, and built the Next.js + FastAPI RBAC consent vault.",
    tier: "flagship",
    primaryCategory: "Healthcare",
    categories: ["Healthcare", "AI/ML", "Full Stack"],
    domainLabel: "HEALTHCARE TECH · 3D ANATOMY · HYBRID AI",
    role: "System Architect & Full-Stack Engineer",
    accentTone: "lime",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Zustand",
      "Python",
      "FastAPI",
      "SQLite",
      "RapidOCR",
      "PyMuPDF",
      "Ollama",
    ],
    highlights: [
      "1,065-part dual-sex 3D human anatomy catalog across 11 systems mapped 1:1 to 19 GLB mesh files with deep linking (/anatomy?part=<id>).",
      "3-layer architecture: authoritative 4-tier triage & red-flag locks, grounded PubMed / ClinicalTrials.gov / UniProt / 28-drug FDA formulary retrieval, and post-LLM safety guardrails.",
      "Lab & document intelligence using PyMuPDF and rapidocr-onnxruntime with prompt-injection quarantine and strict NO_RANGE_PROVIDED handling.",
      "Synthetic Patient/Clinician RBAC consent vault (/health) with immutable audit logs and HL7 FHIR R4 bundle preview.",
    ],
    architecture: {
      pipeline: [
        "Next.js App Router (/ai, /anatomy, /pain, /imaging, /health)",
        "Next API Proxy (/api/ai/*, /api/health-proxy/*)",
        "FastAPI Orchestrator (clinical_triage.py + clinical_parsers.py)",
        "Deterministic Safety Lock + 28-Drug FDA Formulary + PubMed Grounding",
        "Optional Ollama (qwen2.5:1.5b) -> Post-LLM Guardrail Audit",
      ],
      layers: [
        {
          layer: "01 // Safety Authority",
          component: "clinical_triage.py & clinical_guardrails.py",
          detail:
            "Locks emergency red flags (ACS, stroke FAST, anaphylaxis, sepsis) to rules_only_emergency_locked and blocks false LLM reassurance.",
        },
        {
          layer: "02 // Grounding & 3D",
          component: "anatomy_audit.py & evidence_intelligence.py",
          detail:
            "Maps 1,065 anatomical entries to 19 GLB assets and attaches dated WHO/CDC/PubMed provenance to every response.",
        },
        {
          layer: "03 // Document & Vault",
          component: "clinical_parsers.py & health_routes.py",
          detail:
            "Extracts lab metrics via PyMuPDF/RapidOCR, quarantines prompt injections, and enforces SQLite consent before SOAP copilot drafts.",
        },
      ],
      decisions: [
        "Never permit local or external LLMs to override deterministic emergency triage or invent missing lab reference intervals.",
        "Degrade cleanly to rules-only output whenever Ollama (127.0.0.1:11434) is offline or times out.",
        "Benchmark local models explicitly on multi-turn clinical retention rather than token throughput alone.",
      ],
      verification:
        "44/44 backend unit, security & OCR tests passing; 26/26 synthetic clinical safety cases and 1,065/1,065 3D mesh mappings audited (educational prototype; pending independent clinician review).",
    },
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/MEDNEXUS", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 400,
    featured: true,
  },
  {
    slug: "aura",
    name: "AURA",
    tagline: "Native Android real-time AI vision, offline face ID & spatial HUD assistant",
    summary:
      "Multi-module Kotlin and Jetpack Compose AR vision companion uniting CameraX frame streaming, EfficientDet-Lite2 / ML Kit object detection, monocular depth estimation, MobileFaceNet offline face recognition, MediaPipe hand gestures, voice TTS, and tap-gated Gemini Vision.",
    description:
      "AURA (aura+face recognition) is engineered around Clean Architecture + MVVM Kotlin modules with Hilt DI, Room FaceDao/ScanDao persistence, CameraX frame pipelines, EfficientDet-Lite2 (~25–30 FPS GPU) + ML Kit 400+ labeling, MobileFaceNet 192D cosine-similarity face recognition, MediaPipe hand gestures, Android TTS readout, and quota-safe tap-only Gemini Vision.",
    problemSolved:
      "Continuous cloud vision pipelines drain mobile batteries, stall on poor networks, and leak API quotas — while raw object boxes lack depth distance, offline identity memory, or hands-free voice guidance.",
    contribution:
      "Engineered the Kotlin Clean Architecture multi-module graph, wired CameraX into EfficientDet-Lite2, ML Kit, MobileFaceNet (112×112 -> 192D Room embeddings), MediaPipe GestureAnalyzer, DepthEstimator, and AuraSpeaker TTS, and built the Jetpack Compose HUD overlay + tap-gated GeminiVisionService.",
    tier: "flagship",
    primaryCategory: "Android",
    categories: ["Android", "AI/ML", "Experimental"],
    domainLabel: "ANDROID · COMPUTER VISION · EDGE AI",
    role: "Mobile & Edge-AI Architect",
    accentTone: "violet",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "CameraX",
      "MediaPipe",
      "TensorFlow Lite",
      "ML Kit",
      "MobileFaceNet",
      "Room",
      "Hilt DI",
      "ARCore",
      "OpenCV",
      "Gemini API",
    ],
    highlights: [
      "On-device TFLite EfficientDet-Lite2 (~25–30 FPS GPU) with EfficientDet-Lite0 fallback + ML Kit Image Labeling (400+ classes) & tracking-ID label cache.",
      "Offline face recognition via mobile_facenet.tflite (112×112 RGB normalized [-1, 1] -> 192D cosine similarity) stored in Room FaceDao.",
      "Monocular DepthEstimator, MediaPipe hand-gesture controls, Jetpack Compose HUD viewfinder overlay, and Android TTS readout (AuraSpeaker).",
      "Quota-protected tap-only GeminiVisionService with automatic model discovery and SharedPreferences key persistence via SettingsStore.",
    ],
    architecture: {
      pipeline: [
        "CameraX ImageAnalysis Frame Stream",
        "EfficientDet-Lite2 + ML Kit Labeling + MobileFaceNet (192D)",
        "MediaPipe GestureAnalyzer + Monocular DepthEstimator",
        "AuraViewModel StateFlow -> Compose HudFrame / AuraOverlay",
        "AuraSpeaker TTS + Room FaceDao/ScanDao + Tap-Only GeminiVisionService",
      ],
      layers: [
        {
          layer: "01 // Core & Storage",
          component: "core:domain, Room AuraDatabase (FaceDao / ScanDao)",
          detail:
            "Multi-module Gradle separation with Hilt DI, Room SQLite 192D face embedding storage, and SettingsStore config persistence.",
        },
        {
          layer: "02 // On-Device Vision",
          component: "FaceRecognizer, DepthEstimator, GestureAnalyzer & ML Kit",
          detail:
            "Runs 100% offline detection, 400+ class labeling, OCR, MediaPipe hand gestures, and MobileFaceNet face recognition at 4-thread TFLite.",
        },
        {
          layer: "03 // HUD & Multimodal I/O",
          component: "AuraScreen HUD, AuraSpeaker & GeminiVisionService",
          detail:
            "Renders tracking corner reticles and TARGET IDENTIFIED data cards in Compose Canvas, speaks alerts via TTS, and gates cloud Gemini calls to tap.",
        },
      ],
      decisions: [
        "Gated cloud Gemini Vision strictly behind user tap gestures to eliminate idle API burn while keeping local HUD tracking fluid.",
        "Normalized face crops to 112×112 [-1, 1] tensors and compared 192D MobileFaceNet embeddings via cosine similarity completely offline in Room.",
        "Cached labels per ML Kit tracking ID and paired EfficientDet-Lite2 with Lite0 fallback across GPU/CPU device tiers.",
      ],
      verification:
        "Verified Hilt DI graph, Room persistence, offline ML Kit detection/labeling, MobileFaceNet 192D inference, depth heuristics, and SettingsStore in VERIFICATION_CHECKLIST.md.",
    },
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/AURA-Vision-Assistant", icon: "github" },
    ],
    status: "prototype",
    period: "2026",
    weight: 390,
    featured: true,
  },
  {
    slug: "trucklogic",
    name: "TRUCKLOGIC",
    tagline: "FMCSA Hours-of-Service compliant truck router & 24-hour ELD log generator",
    summary:
      "Full-stack logistics compliance engine decoupling GraphHopper spatial routing from a deterministic 70-hour/8-day FMCSA state machine to inject mandatory rests, breaks, and fuel stops onto live route polylines.",
    description:
      "TRUCKLOGIC computes legal heavy-vehicle schedules by walking spatial route edges against five synchronized regulatory clocks in Django, simplifying GeoJSON geometry with Shapely Douglas-Peucker, and rendering interactive Leaflet route maps plus HTML5 Canvas 24-hour FMCSA ELD driver logs.",
    problemSolved:
      "Standard routing engines ignore commercial trucking Hours-of-Service laws — failing to project mandatory 30-minute breaks, 10-hour resets, 70-hour/8-day restarts, and fuel stops onto real coordinates and multi-day ELD sheets.",
    contribution:
      "Designed the spatial-vs-temporal decoupling architecture, wrote the pure-Python 5-clock FMCSA state machine (`hos_engine.py`, `simulator.py`), implemented Shapely polyline projection (`RouteTrack.point_at`) + Django backend tests, and built the React + Leaflet + HTML5 Canvas ELD sheet renderer.",
    images: [
      {
        src: "/projects/trucklogic/banner.png",
        alt: "TruckLogic — Route and ELD Log Planner dark banner",
        caption: "TruckLogic brand header & planner identity (from repository)",
      },
    ],
    tier: "flagship",
    primaryCategory: "Full Stack",
    categories: ["Full Stack", "Automation"],
    domainLabel: "LOGISTICS TECH · COMPLIANCE STATE MACHINE",
    role: "Full-Stack & Systems Engineer",
    accentTone: "blue",
    stack: [
      "Python",
      "Django",
      "Django REST Framework",
      "Shapely",
      "React",
      "TypeScript",
      "Vite",
      "MUI",
      "Leaflet",
      "Zustand",
      "HTML5 Canvas",
      "Docker",
    ],
    highlights: [
      "Deterministic FMCSA 70h/8-day HOS finite state machine tracking 11h driving, 14h on-duty window, 8h break limit, 70h cycle, and 1,000-mile fuel intervals.",
      "Handles multi-constraint priority preemption: 34-hour cycle restart -> 10-hour daily reset -> 30-minute break -> fuel stop.",
      "Linear coordinate interpolation (RouteTrack.point_at(meters)) projecting every injected stop onto exact [lon, lat] map coordinates.",
      "Custom HTML5 Canvas 24-hour ELD log grid generator with midnight splitting, stepped duty-status graphs, remarks, and recap tables.",
    ],
    architecture: {
      pipeline: [
        "React TripForm Input (Origin, Pickup, Dropoff, Cycle Used)",
        "GraphHopper Geocode & 2-Leg Route Polylines (+ Offline Mock Fallback)",
        "HOSSimulator State Machine (5 Regulatory Accumulators)",
        "geometry.py Linear Polyline Projection + Douglas-Peucker Simplification",
        "Leaflet Route Map + Per-Day HTML5 Canvas ELD Log Sheets",
      ],
      layers: [
        {
          layer: "01 // Spatial Layer",
          component: "graphhopper_client.py & geometry.py",
          detail:
            "Caches geocoding/routing responses, simplifies polylines via Shapely, and resolves exact [lon, lat] at any meter offset.",
        },
        {
          layer: "02 // Temporal State Machine",
          component: "hos_engine.py & simulator.py",
          detail:
            "Framework-free accumulator engine computing min(binding limits) per step and emitting chronological timeline_events[].",
        },
        {
          layer: "03 // ELD Renderer",
          component: "TripMap.tsx, EldCanvas.tsx & eldLogic.ts",
          detail:
            "Browser renders zero HOS math itself; splits backend timeline events across midnight into crisp 24h Canvas grid sheets.",
        },
      ],
      decisions: [
        "Kept all HOS compliance math strictly in framework-free Python backend modules so UI remains a pure, deterministic projection.",
        "Implemented automatic offline straight-line mock fallback when no GraphHopper API key is supplied.",
        "Applied Douglas-Peucker polyline simplification server-side to keep GeoJSON responses lightweight over long cross-country routes.",
      ],
      verification:
        "9 automated Django backend tests covering 11h/14h/8h limits, 70h/34h restart edge cases, fuel stops, and timeline contiguity.",
    },
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/Truck-Logic", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 380,
    featured: true,
  },
  {
    slug: "atlas-ai",
    name: "ATLAS AI",
    tagline: "Software architecture MRI, AST dependency grapher, ML defect predictor & codebase RAG",
    summary:
      "Multi-language codebase intelligence platform combining Tree-sitter AST resolution, Neo4j/local blast-radius graphs, XGBoost + SHAP defect risk scoring, CodeBERT semantic search, and git churn forensics.",
    description:
      "Atlas AI clones any local or GitHub repository and builds a four-view architectural graph alongside file-level software defect risk predictions trained on NASA PROMISE JM1 metrics, semantic Qdrant embeddings, static secret scanning, and PyDriller commit evolution timelines.",
    problemSolved:
      "Engineering teams lack a single transparent lens showing how modules couple, where cyclic dependencies create blast radius, and why statistical software metrics flag specific files as defect-prone.",
    contribution:
      "Built the multi-language AST/Tree-sitter extractor and Tarjan SCC cycle analyzer (`py_ast_extractor.py`, `graph_resolver.py`), trained and benchmarked Dummy/LogReg/RandomForest/XGBoost models with leak-free SMOTE + SHAP explainability on NASA PROMISE JM1 (`evaluation.json`), and integrated CodeBERT + Qdrant RAG and React Flow MRI views.",
    tier: "flagship",
    primaryCategory: "AI/ML",
    categories: ["AI/ML", "Developer Tools", "Full Stack"],
    domainLabel: "AI SYSTEMS · STATIC ANALYSIS · ML EXPLAINABILITY",
    role: "AI & Architecture Lead",
    accentTone: "lime",
    stack: [
      "Python",
      "FastAPI",
      "Tree-sitter",
      "XGBoost",
      "SHAP",
      "scikit-learn",
      "PyTorch",
      "Qdrant",
      "Neo4j",
      "React",
      "TypeScript",
      "React Flow",
      "Docker",
    ],
    highlights: [
      "Multi-language AST & symbol extraction (.py, .js, .jsx, .ts, .tsx, .java) resolving CONTAINS, DEPENDS_ON, INHERITS, and CALLS edges.",
      "Interactive React Flow + Dagre visualizer with Architecture, Data Flow, Classes, and Calls views, neighbour dimming, Tarjan SCC cycle detection, and 1–3 hop blast-radius queries.",
      "NASA PROMISE JM1 defect model (13,204 modules, train-only StandardScaler + SMOTE) selecting XGBoost (78.57% accuracy, 86.80% specificity on 2,641 holdout modules) with per-file SHAP TreeExplainer risk drivers.",
      "Hybrid CodeBERT (microsoft/codebert-base) Qdrant vector + graph RAG assistant, PyDriller commit churn forensics, and deterministic secret/pattern scanner.",
    ],
    architecture: {
      pipeline: [
        "GitService Clone (URL / Local Repo)",
        "Python ast + Tree-sitter Multi-Language Symbol & Metric Extraction",
        "GraphResolver (Neo4j / LocalGraphStore) + XGBoost/SHAP + CodeBERT/Qdrant",
        "FastAPI Async Job & Analysis Endpoints (/api/repositories/{id}/*)",
        "React 19 + React Flow + Dagre + D3 Architectural MRI Dashboard",
      ],
      layers: [
        {
          layer: "01 // AST & Graph Core",
          component: "py_ast_extractor.py, graph_resolver.py, local_graph.py",
          detail:
            "Extracts McCabe/Halstead complexity metrics and builds Tarjan SCC cycle & blast-radius graphs with zero-Docker local fallback.",
        },
        {
          layer: "02 // ML Risk Engine",
          component: "ml_pipeline.py & defect_predictor.py",
          detail:
            "Evaluates Logistic Regression, Random Forest, and XGBoost on untouched JM1 holdout data and serves per-file SHAP attributions.",
        },
        {
          layer: "03 // RAG & Forensics",
          component: "semantic_indexer.py, security.py, historical.py",
          detail:
            "Pairs 768-dim CodeBERT vectors with structural IMPORTS context, static credential scans, and PyDriller churn history.",
        },
      ],
      decisions: [
        "Selected XGBoost over higher-recall alternatives to minimize false-positive risk alerts (86.80% specificity) while retaining native TreeExplainer SHAP speed.",
        "Built disk-backed LocalGraphStore and local Qdrant fallbacks so full analysis runs without external Docker services.",
        "Isolated StandardScaler and SMOTE strictly inside the training split to avoid leakage on the 2,641-module holdout test set.",
      ],
      verification:
        "Automated GitHub Actions CI + pytest backend suite, offline graph verification harness (verify_graph.py), and recorded holdout evaluation metrics in models/defect_predictor/evaluation.json.",
    },
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/Atlas-AI", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 370,
    featured: true,
  },
];
