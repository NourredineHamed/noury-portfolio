/**
 * ENGINEERING REPOSITORY DATASET — Nourredine Hamed (NOURY)
 * -----------------------------------------------------------------------------
 * All 13 public GitHub repositories under https://github.com/NourredineHamed/
 * documented strictly from inspected READMEs, source trees, and project files.
 * Private repositories are intentionally excluded.
 */

export type EngineeringCategory =
  | "Full-Stack & Enterprise Applications"
  | "IoT & Embedded Systems"
  | "Cloud & Distributed Systems"
  | "Cybersecurity & Data Integrity"
  | "Data Analytics & Machine Learning";

export const ENGINEERING_CATEGORIES: ReadonlyArray<EngineeringCategory> = [
  "Full-Stack & Enterprise Applications",
  "IoT & Embedded Systems",
  "Cloud & Distributed Systems",
  "Cybersecurity & Data Integrity",
  "Data Analytics & Machine Learning",
];

export interface ArchitectureStage {
  layer: string;
  items: string[];
}

export interface ProjectScreenshot {
  src: string | null;
  caption: string;
}

export interface EngineeringProject {
  slug: string;
  repoName: string;
  indexCode: string;
  title: string;
  shortDescription: string;
  category: EngineeringCategory;
  featured: boolean;
  environmentNote: "Production / Internship" | "Simulated Infrastructure" | "Academic / Prototype" | "Verification Required";
  mainStack: string[];
  year: string;
  githubUrl: string;
  coverImage: string | null;
  architecturePreview: {
    stages: ArchitectureStage[];
    flowSummary: string;
  };
  caseStudy: {
    overview: string;
    problem: string;
    proposedSolution: string;
    systemArchitecture: {
      summary: string;
      stages: ArchitectureStage[];
      dataFlow: string[];
    };
    myContribution: string;
    technologyStack: Array<{ group: string; items: string[] }>;
    technicalChallenges: string[];
    implementation: string[];
    testingAndResults: string[];
    screenshotsAndDemos: ProjectScreenshot[];
  };
}

export const engineeringProjects: EngineeringProject[] = [
  // ===========================================================================
  // 1. FEATURED: Distributed IoT Parking System
  // ===========================================================================
  {
    slug: "distributed-iot-parking-system",
    repoName:
      "Distributed-IoT-Parking-System-Microservices-Event-Sourcing-gRPC-Streaming-MQTT-RabbitMQ-",
    indexCode: "ENG-01",
    title: "Distributed IoT Parking System",
    shortDescription:
      "Simulated microservices smart parking platform built with .NET 8, MQTT over TLS, RabbitMQ event-driven messaging, event sourcing, gRPC streaming, and a JWT-secured API Gateway.",
    category: "Cloud & Distributed Systems",
    featured: true,
    environmentNote: "Simulated Infrastructure",
    mainStack: [".NET 8", "MQTT / TLS", "RabbitMQ", "gRPC", "Event Sourcing", "JWT"],
    year: "2026",
    githubUrl:
      "https://github.com/NourredineHamed/Distributed-IoT-Parking-System-Microservices-Event-Sourcing-gRPC-Streaming-MQTT-RabbitMQ-",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "IoT Simulation", items: ["CapteurSimule", "Mosquitto TLS :8883"] },
        { layer: "Microservices", items: ["ServicePlaces", "ServiceQualite", "RabbitMQ Fanout"] },
        { layer: "Event & Stream", items: ["ServiceHistorique", "ServiceNotifications", "ParkingGrpc :50051"] },
        { layer: "Access", items: ["ApiGateway (JWT + Rate Limit)", "REST / gRPC Clients"] },
      ],
      flowSummary: "CapteurSimule → MQTT TLS → Domain Services → RabbitMQ Fanout → Event Store / Alerts / gRPC",
    },
    caseStudy: {
      overview:
        "A distributed smart parking simulation platform in .NET 8 consolidating 14 practical lab exercises into one integrated microservices architecture. It models continuous occupancy and CO₂ air-quality sensor streams, asynchronous event propagation, event-sourced history reconstruction, and real-time gRPC streaming behind a secured API Gateway.",
      problem:
        "Monolithic IoT backends struggle when sensor telemetry, alerting, historical auditing, and live client streaming are tightly coupled. Smart-city simulations also require clear service boundaries, transport security, and decoupled event propagation when parking occupancy crosses critical thresholds.",
      proposedSolution:
        "Decompose the simulated parking infrastructure into independent .NET 8 services communicating via Mosquitto MQTT (TLS on port 8883) for device ingestion, RabbitMQ fanout exchanges (`parking.alertes`) for decoupled domain events, an event-sourcing store for replayable timelines, gRPC streaming (`ParkingGrpc :50051`), and a centralized JWT + rate-limited API Gateway.",
      systemArchitecture: {
        summary:
          "Event-driven microservices topology separating sensor simulation, MQTT ingestion, RabbitMQ fanout distribution, event persistence, and REST/gRPC client access.",
        stages: [
          {
            layer: "IoT Layer (Simulated)",
            items: ["CapteurSimule", "Mosquitto MQTT Broker (localhost:8883 TLS)"],
          },
          {
            layer: "Core Services (.NET 8)",
            items: ["ServicePlaces", "ServiceQualiteAir (ServiceQualite)", "RabbitMQ (parking.alertes fanout)"],
          },
          {
            layer: "Async Consumers",
            items: ["ServiceNotifications (notifications.parking)", "ServiceHistorique (historique.parking Event Store)"],
          },
          {
            layer: "Gateway & Streaming",
            items: ["ApiGateway (JWT + Rate Limiting)", "ParkingGrpc (:50051 WatchPlaces)", "ClientConsole / ParkingGrpcClient"],
          },
        ],
        dataFlow: [
          "CapteurSimule publishes occupancy (`parking/places/{id}/etat`) and air-quality (`parking/qualite/co2`) telemetry to Mosquitto over TLS.",
          "ServicePlaces and ServiceQualite consume sensor topics and update domain state.",
          "When occupancy reaches 80%+, ServicePlaces emits an `OCCUPATION_CRITIQUE` event to RabbitMQ fanout exchange `parking.alertes`.",
          "ServiceNotifications and ServiceHistorique consume events independently for operational alerts and event-sourced timeline replay.",
          "Clients query REST routes through ApiGateway (JWT + rate limiting) or subscribe to real-time gRPC streams (`WatchPlaces`).",
        ],
      },
      myContribution:
        "Personal / academic integration project consolidating 14 distributed-systems modules, aligned with freelance IoT & Backend work at IT Gate (Jan–Jun 2025) designing event-driven Smart Parking services with ASP.NET Core, MQTT, RabbitMQ, ESP32 sensors, OAuth 2.0/OIDC, RBAC, and Selenium tests.",
      technologyStack: [
        { group: "Runtime & APIs", items: [".NET 8", "ASP.NET Core Web API", "gRPC (Unary, Server & Bidirectional Streaming)"] },
        { group: "Messaging & IoT", items: ["MQTT (Mosquitto TLS :8883)", "RabbitMQ (Fanout Exchange)", "CapteurSimule"] },
        { group: "Security & Infra", items: ["JWT / OAuth 2.0 / OIDC", "RBAC & Rate Limiting", "Docker (Broker Containers)"] },
      ],
      technicalChallenges: [
        "Coordinating startup order and transport configuration across Mosquitto TLS, RabbitMQ, multiple .NET microservices, and the API Gateway.",
        "Separating synchronous REST/gRPC queries from asynchronous fanout alerting without duplicating occupancy state.",
        "Designing `ServiceHistorique` as an append-only event consumer capable of reconstructing parking state transitions.",
      ],
      implementation: [
        "Implemented modular solution (`ParkingIoT.slnx`) organizing `ApiGateway`, `ServicePlaces`, `ServiceQualite`, `ServiceHistorique`, `ServiceNotifications`, `ParkingGrpc`, `ParkingGrpcClient`, `CapteurSimule`, and `ClientConsole`.",
        "Configured RabbitMQ fanout routing (`parking.alertes`) feeding dedicated `notifications.parking` and `historique.parking` queues.",
        "Added gRPC contract (`WatchPlaces`, `UploadSensorData`, `ControlPlaces`) on port 50051 alongside the REST API Gateway.",
      ],
      testingAndResults: [
        "Verified end-to-end simulated telemetry pipeline locally via `CapteurSimule` and `ClientConsole` / `ParkingGrpcClient`.",
        "Related IT Gate freelance Smart Parking testing achieved 95%+ parking availability detection accuracy with Selenium E2E coverage and observed sub-second latency in local MQTT telemetry testing from ESP32 devices to ASP.NET Core services (not a production benchmark).",
        "Important scope note: Uses simulated sensors (`CapteurSimule`) and local/Docker broker infrastructure; not a live production parking deployment.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "No image screenshots included in repository — refer to the source-aligned architecture above and repository `docs/`.",
        },
      ],
    },
  },

  // ===========================================================================
  // 2. FEATURED: Enterprise Workforce Management System (EasyTimeOff)
  // ===========================================================================
  {
    slug: "enterprise-workforce-management-system",
    repoName: "Enterprise-Workforce-Management-System",
    indexCode: "ENG-02",
    title: "Enterprise Workforce Management (EasyTimeOff)",
    shortDescription:
      "Full-stack HR leave, public holiday, and company event management platform built with ASP.NET Core 6, Angular 16, SQL Server, SignalR real-time alerts, audit logs, and Power BI.",
    category: "Full-Stack & Enterprise Applications",
    featured: true,
    environmentNote: "Production / Internship",
    mainStack: ["ASP.NET Core 6", "Angular 16", "SQL Server", "SignalR", "JWT / RBAC", "Power BI"],
    year: "2024",
    githubUrl:
      "https://github.com/NourredineHamed/Enterprise-Workforce-Management-System",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Angular 16 SPA", items: ["Admin Portal", "HR Matrix", "Employee Calendar", "Power BI Embed"] },
        { layer: "ASP.NET Core 6 API", items: ["JWT + Identity RBAC", "Conge Business Rules", "SignalR /notificationHub"] },
        { layer: "Data & Delivery", items: ["EF Core 6", "SQL Server", "SMTP Email Alerts"] },
      ],
      flowSummary: "Angular 16 Portals ↔ JWT/RBAC ASP.NET Core 6 API + SignalR Hub ↔ EF Core 6 / SQL Server + Power BI",
    },
    caseStudy: {
      overview:
        "EasyTimeOff is a full-stack Enterprise Workforce, Leave, Public Holiday, and Event Management System separating an ASP.NET Core 6 REST API (`backend/DemandeConge`) from an Angular 16 SPA (`frontend/`). It replaces error-prone manual leave spreadsheets with automated working-day calculation, role-based portals, SignalR + SMTP notifications, audit logging, and embedded Power BI views.",
      problem:
        "Manual leave management via spreadsheets and email chains causes miscalculations around weekends and public holidays, inconsistent leave-balance updates, lack of visibility across teams, and delayed HR-to-employee feedback.",
      proposedSolution:
        "Centralize leave workflows in a three-role platform (`admin`, `rh`, `employer`) where `Conge.CalculateLeaveDays` automatically excludes configurable weekends (`Policy`) and public holidays, balances update transactionally on approval/rejection, and SignalR (`/notificationHub`) broadcasts real-time updates alongside SMTP emails.",
      systemArchitecture: {
        summary:
          "Client-server architecture pairing an Angular 16 Material/Bootstrap SPA with an ASP.NET Core 6 Web API, Identity + JWT Bearer security, SignalR real-time hub, and SQL Server persistence.",
        stages: [
          {
            layer: "Presentation (Angular 16.2)",
            items: [
              "/admin-interface (User, Policy & Audit Mgmt)",
              "/rh-interface (Annual Matrix & Approvals)",
              "/employer-interface (12-Month Calendar & Requests)",
              "Power BI Embedded Views",
            ],
          },
          {
            layer: "API & Real-Time (.NET 6)",
            items: [
              "AuthController & Identity (ADM-/RH-/EMP- Prefixed IDs)",
              "Leave Calculation & Balance Service",
              "SignalR Hub (/notificationHub: rhGroup & userId groups)",
              "SmtpClient Email Dispatcher",
            ],
          },
          {
            layer: "Persistence (SQL Server)",
            items: ["Entity Framework Core 6.0.29", "LeaveBalance & Policy Tables", "Persistent Notification & Audit Logs"],
          },
        ],
        dataFlow: [
          "Users authenticate via ASP.NET Core Identity + JWT Bearer tokens and route to dedicated Angular role portals.",
          "Employees submit leave requests through an interactive 12-month calendar; net working days are computed excluding public holidays and Policy weekends.",
          "Leave creation triggers persistent SQL Server notifications and SignalR broadcasts to `rhGroup`; HR decisions notify `{userId}` groups and send SMTP emails.",
          "Approvals deduct `LeaveBalance` days while rejections or resets restore balances, with actions tracked in the searchable Audit Log and Power BI reports.",
        ],
      },
      myContribution:
        "Developed and delivered during the Feb–Jun 2024 Full-Stack Developer Internship at Yellow IT Tunisie — building the ASP.NET Core 6 backend, Angular 16 role interfaces, leave-day policy engine, SignalR notification flow, and Power BI dashboards.",
      technologyStack: [
        { group: "Backend", items: [".NET 6.0", "ASP.NET Core Web API", "ASP.NET Core Identity", "JWT Bearer", "EF Core 6", "SignalR", "AutoMapper", "Swagger"] },
        { group: "Frontend", items: ["Angular 16.2", "TypeScript 5.1", "RxJS", "Angular Material", "Bootstrap 5", "Syncfusion Calendars", "@microsoft/signalr"] },
        { group: "Database & BI", items: ["Microsoft SQL Server", "Power BI Embedded Reports", "SMTP Mail"] },
      ],
      technicalChallenges: [
        "Accurately calculating net leave days across multi-day spans that intersect configurable weekend policies and dynamic public holidays.",
        "Keeping `LeaveBalance` records synchronized across all employees when administrators create or edit `LeaveType` quotas.",
        "Enforcing soft-delete user deactivation (`Active = false`) and referential integrity guards so historical leave and audit records remain intact.",
      ],
      implementation: [
        "Built role-prefixed custom user IDs (`ADM-...`, `RH-...`, `EMP-...`) with automatic role seeding (`DemandeContext.SeedRolesAsync`) and 15-minute password-reset email tokens.",
        "Implemented HR annual matrix (`conge-list`) and employee 12-month calendar (`userCalendar`) with `DateRangePickComponent`.",
        "Added persistent SQL Server audit logging (`AuditNotComponent` at `/Audit`) and HR/Admin Power BI report components.",
      ],
      testingAndResults: [
        "Delivered during the Feb–Jun 2024 Yellow IT Tunisie internship, cutting leave request processing time by 50% across employee, HR, and admin portals.",
        "Automated end-to-end tests using Selenium WebDriver and the Page Object Model covering authentication, leave management, and HR workflows.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "No public screenshots included in the repository — portal flows and architecture are verified directly from `backend/` and `frontend/` source code.",
        },
      ],
    },
  },

  // ===========================================================================
  // 3. FEATURED: Smart Marina / BorneSimulator
  // ===========================================================================
  {
    slug: "smart-marina-borne-simulator",
    repoName: "BorneSimulator",
    indexCode: "ENG-03",
    title: "Smart Marina / BorneSimulator",
    shortDescription:
      "Clean Architecture .NET 8 IoT platform simulating marina charging stations with Azure IoT Hub, Event Hubs, Service Bus, Azure Functions, Stream Analytics, MySQL, Blazor Server, and 67 xUnit tests.",
    category: "Cloud & Distributed Systems",
    featured: true,
    environmentNote: "Simulated Infrastructure",
    mainStack: [".NET 8", "Azure IoT Hub", "Event Hubs", "Azure Functions", "Service Bus", "Blazor", "MySQL", "xUnit"],
    year: "2026",
    githubUrl: "https://github.com/NourredineHamed/BorneSimulator",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Simulated Stations", items: ["borne_1 (Mosquitto MQTT v5)", "borne_2 (MQTT/TLS 8883)"] },
        { layer: "Azure Ingestion", items: ["Azure IoT Hub", "Message Routing", "C2D Commands"] },
        { layer: "Cloud Processing", items: ["Event Hubs + Blob Checkpoints", "Service Bus Queues", "Azure Functions (.NET 8)"] },
        { layer: "Analytics & UI", items: ["Stream Analytics + ASA SQL", "MySQL 8.4", "Blazor Server Dashboard"] },
      ],
      flowSummary: "Simulated Stations → MQTT / Azure IoT Hub → Event Hubs / Service Bus / Functions / ASA → MySQL & Blazor",
    },
    caseStudy: {
      overview:
        "Smart Marina (`BorneSimulator`) is a Clean Architecture .NET 8 IoT platform simulating marina energy charging stations (`borne_1`, `borne_2`) and connecting them to Microsoft Azure IoT Hub, Mosquitto MQTT, Event Hubs, Service Bus, isolated Azure Functions, Stream Analytics, MySQL 8.4, and a real-time Blazor Server monitoring dashboard.",
      problem:
        "Designing resilient cloud IoT platforms requires handling dual transport modes (direct MQTT and Azure IoT Hub MQTT/TLS), routing telemetry to heterogeneous downstream consumers (billing, alerting, historical replay, predictive analytics), and guaranteeing idempotent checkpointing.",
      proposedSolution:
        "Structure the solution with Clean Architecture (`Domaine`, `Metier`, `Infrastructure`) supporting both Azure IoT Hub D2C/C2D messaging (`reduire-puissance` commands) and Mosquitto MQTT v5, paired with dedicated EventProcessorClient consumers, Service Bus handlers, isolated .NET 8 Azure Functions, local/ASA window analytics, and a Blazor Server visibility dashboard.",
      systemArchitecture: {
        summary:
          "Clean Architecture .NET 8 modular solution integrating simulated marina stations with Microsoft Azure messaging, serverless processing, and real-time visibility.",
        stages: [
          {
            layer: "Domain & Business",
            items: ["Xyz.Bornes.Domaine (Contracts & Interfaces)", "Xyz.Bornes.Metier (CalculateurConsommation)"],
          },
          {
            layer: "Adapters & Simulators",
            items: ["Xyz.Bornes.Infrastructure.AzureIoTHub (MQTT/TLS 8883)", "Xyz.Bornes.Infrastructure.Mosquitto (MQTT v5)", "Xyz.Bornes.Infrastructure.MySql (MySQL 8.4)", "Xyz.Bornes.Simulateur"],
          },
          {
            layer: "Cloud Routing & Serverless",
            items: ["Xyz.Bornes.Routage.Consommateurs (supervision, facturation, refacturation, sb-*)", "Xyz.Bornes.AzureFunctions (TraiterTelemetrie, CommanderBorne, EtatBorne, RapportQuotidien, VisibiliteApi)"],
          },
          {
            layer: "Analytics, UI & QA",
            items: ["Xyz.Bornes.StreamAnalytics (Windowing & Anomaly Detector)", "Xyz.Bornes.Dashboard (Blazor Server 3s Polling)", "3 xUnit Suites (67 Tests)"],
          },
        ],
        dataFlow: [
          "`Xyz.Bornes.Simulateur` reads station config (`ConfigBorne`) from MySQL and publishes telemetry, overheating alerts (>45 °C), and `fin_recharge` events.",
          "`borne_1` routes via Mosquitto MQTT to Event Hubs while `borne_2` connects via MQTT/TLS (8883) to Azure IoT Hub.",
          "IoT Hub routes messages to Event Hubs (`supervision`, `facturation`, `refacturation` 24h replay), Service Bus (`sb-alertes`, `sb-facturation`, `sb-statistiques`), Azure Storage, Azure Functions, and Azure Stream Analytics.",
          "Azure Functions can issue Cloud-to-Device (`reduire-puissance`) commands back to `borne_2`, while Blazor Server polls live state every 3 seconds.",
        ],
      },
      myContribution:
        "Developed independently by Nourredine Hamed (Nouri) as part of the ISET Mahdia — Azure IoT (DSIoT2) engineering curriculum across all domain, infrastructure, Azure routing, Stream Analytics, Blazor UI, and xUnit test projects.",
      technologyStack: [
        { group: "Core & Architecture", items: [".NET 8", "C#", "Clean Architecture", "Blazor Server"] },
        { group: "Azure Cloud & IoT", items: ["Azure IoT Hub (D2C + C2D)", "Azure Event Hubs", "Azure Service Bus", "Azure Functions (.NET 8 Isolated)", "Azure Stream Analytics", "Azure Blob Storage", "Mosquitto MQTT v5"] },
        { group: "Database & Testing", items: ["MySQL 8.4 (MySqlConnector)", "xUnit (67 Automated Tests)", "Power BI Integration"] },
      ],
      technicalChallenges: [
        "Guaranteeing idempotent Event Hubs consumption (`supervision` and `facturation`) using independent Azure Blob Storage checkpoints and bounded 24-hour `refacturation` replay.",
        "Handling Service Bus manual acknowledgement (`AutoCompleteMessages = false`) cleanly across alert, billing, and statistics queues.",
        "Building deterministic local equivalents for Azure Stream Analytics tumbling/hopping/sliding/session windows so predictive maintenance logic can be tested offline.",
      ],
      implementation: [
        "Implemented 5 isolated .NET 8 Azure Functions (`TraiterTelemetrie`, `CommanderBorne`, `EtatBorne`, `RapportQuotidien`, `VisibiliteApi`).",
        "Authored ASA SQL queries (`STREAM_ANALYTICS_QUERIES.sql`, `PREDICTIVE_MAINTENANCE_QUERY.sql`) joined with reference data (`bornes.csv`).",
        "Built Blazor Server dashboard (`Overview`, `Station Details`, `Alerts`) with deterministic local demo mode alongside live Azure connectivity.",
      ],
      testingAndResults: [
        "67 automated xUnit tests verified across 3 test projects (`Metier.Tests`, `Plateforme.Tests`, `StreamAnalytics.Tests`) via `dotnet test BorneSimulateur.sln`, automating 90%+ of event processing across Event Hubs, Service Bus, Azure Functions, and MySQL.",
        "Important scope note: Marina charging stations (`borne_1`, `borne_2`) are simulated software devices over MQTT v5 (TLS, Mosquitto); Azure cloud components represent sandbox/curriculum integration rather than a live marina hardware rollout.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "No image screenshots included in repository — Clean Architecture layers and Azure routing topology documented above.",
        },
      ],
    },
  },

  // ===========================================================================
  // 4. FEATURED: Secure IoT Blockchain Temperature Monitoring
  // ===========================================================================
  {
    slug: "secure-iot-blockchain-temperature-monitoring",
    repoName: "Secure-IoT-Blockchain-Temperature-Monitoring-System",
    indexCode: "ENG-04",
    title: "Secure IoT Blockchain Temperature Monitoring",
    shortDescription:
      "End-to-end IoT security platform combining ESP32 HMAC-SHA256 signing, MQTT ingestion, FastAPI verification, replay protection, Merkle-tree Proof-of-Work ledger, SQLite storage, and 44 passing pytest tests.",
    category: "Cybersecurity & Data Integrity",
    featured: true,
    environmentNote: "Academic / Prototype",
    mainStack: ["Python", "FastAPI", "MQTT", "ESP32", "SQLite", "HMAC-SHA256", "Merkle Tree", "pytest"],
    year: "2026",
    githubUrl:
      "https://github.com/NourredineHamed/Secure-IoT-Blockchain-Temperature-Monitoring-System",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Edge Firmware", items: ["ESP32 + DHT22 (Wokwi / Hardware)", "mbedtls HMAC-SHA256 + Sequence Counter"] },
        { layer: "Transport & Auth", items: ["MQTT (paho-mqtt)", "iotchain Verifier (HMAC, Replay Guard, Skew)"] },
        { layer: "Immutable Ledger", items: ["SHA-256 Proof-of-Work", "Merkle Tree Proofs", "SQLite / JSON / Memory"] },
        { layer: "API & Live UI", items: ["FastAPI (/api/v1/*)", "WebSockets (/ws)", "Tamper-Protected CSV Export"] },
      ],
      flowSummary: "ESP32 (HMAC-SHA256) → MQTT → Verifier (Replay & Skew Guard) → PoW Blockchain + Merkle Tree → FastAPI / WS",
    },
    caseStudy: {
      overview:
        "A modular, full-stack IoT telemetry integrity platform built around a framework-free installable Python core package (`iotchain`), a FastAPI + WebSocket backend, ESP32/Wokwi firmware (`SecureIoT`), and a live monitoring dashboard. Every reading is signed at the edge with HMAC-SHA256, checked against replay attacks, and anchored in a Proof-of-Work blockchain with Merkle tree verification.",
      problem:
        "Conventional IoT pipelines send unauthenticated sensor readings into mutable databases. If a reading is spoofed, replayed, or silently altered in storage, downstream consumers have no cryptographic way to detect tampering.",
      proposedSolution:
        "Enforce device-level `HMAC-SHA256` payload signing with strictly monotonic sequence counters, validate signatures and timestamp skew at ingestion, mine verified records into a SHA-256 Proof-of-Work blockchain with Merkle roots, and block CSV data recovery (`HTTP 409`) whenever chain validation fails.",
      systemArchitecture: {
        summary:
          "Six-layer verifiable IoT architecture separating the zero-dependency `iotchain` cryptographic library from FastAPI, MQTT transport, ESP32 firmware, and the live WebSocket dashboard.",
        stages: [
          {
            layer: "[1–2] Core & Verification (`iotchain`)",
            items: ["core.py (Blockchain, Block, ValidationReport)", "crypto.py (HMAC-SHA256)", "merkle.py (MerkleTree Proofs)", "verifier.py (Replay & Timestamp Skew)"],
          },
          {
            layer: "[3–4] Transport & API",
            items: ["backend/mqtt_client.py (paho-mqtt)", "backend/app.py (FastAPI /api/v1/*)", "WS /ws Live Stream", "3-Node Consensus Simulator"],
          },
          {
            layer: "[5–6] Firmware & Dashboard",
            items: ["firmware-lib/ (Arduino/PlatformIO SecureIoT)", "wokwi-sensors/ (ESP32 + DHT22)", "frontend/ (HTML5 Canvas Live Dashboard)", "tools/fake_device.py Attack CLI"],
          },
        ],
        dataFlow: [
          "ESP32 (or Wokwi / `fake_device.py`) signs temperature & telemetry JSON using `HMAC-SHA256` (`mbedtls`) and a monotonic sequence counter, then publishes via MQTT.",
          "FastAPI / MQTT subscriber routes payloads to `iotchain.verifier` to verify device identity, HMAC signature, monotonic counter (blocking replays), and timestamp skew.",
          "Valid records pass through `AlertEngine` (`ThresholdRule`, `SuddenJumpRule`) and are mined into blocks persisted in `SQLiteStorage`, `JsonFileStorage`, or `MemoryStorage`.",
          "Live updates stream over `/ws`; `GET /api/v1/export/csv` audits every block and Merkle root before releasing `recovered_sensor_data.csv` (returning HTTP 409 if tampered).",
        ],
      },
      myContribution:
        "Personal engineering project designing and implementing the `iotchain` core Python library, FastAPI/WebSocket backend, ESP32 firmware library, attack simulation CLI, dashboard, and pytest test suite.",
      technologyStack: [
        { group: "Core & Backend", items: ["Python 3.11+", "FastAPI", "Uvicorn", "Pydantic", "Paho-MQTT", "SQLite3", "PyYAML"] },
        { group: "Cryptography & Data", items: ["HMAC-SHA256", "SHA-256 Proof-of-Work", "Merkle Tree Verification", "Monotonic Replay Guard"] },
        { group: "Embedded, UI & QA", items: ["ESP32 / C++ (Arduino / PlatformIO)", "mbedtls", "Wokwi", "HTML5 / JS / WebSockets", "pytest (44 Tests)"] },
      ],
      technicalChallenges: [
        "Decoupling the core `iotchain` package so it installs standalone with zero FastAPI/web framework dependencies while supporting generic JSON telemetry.",
        "Handling European decimal commas and mixed `;`/`,` delimiters cleanly in the CSV importer before mining records into blocks.",
        "Demonstrating realistic cryptographic tamper detection, replay rejection, and re-mining repair costs interactively without masking failed integrity checks.",
      ],
      implementation: [
        "Packaged `iotchain` with `pyproject.toml` containing `Blockchain`, `MerkleTree`, `AlertEngine`, `SQLiteStorage`, `JsonFileStorage`, `MemoryStorage`, and `verifier.py`.",
        "Built REST endpoints (`/api/v1/chain`, `/validate`, `/import-csv`, `/export/csv`, `/tamper/{index}`, `/repair`) plus `/ws` WebSocket live push.",
        "Created `tools/fake_device.py` supporting `--tamper-sig`, `--replay`, and `--unknown-device` flags alongside Wokwi ESP32 + DHT22 simulation.",
      ],
      testingAndResults: [
        "44 passing unit and integration tests reported in README (`pytest tests/ -v`), covering cryptographic signing, replay protection, Merkle proofs, storage backends, and API validation — detecting 99%+ of unauthorized requests.",
        "Note: Repository README leaves screenshot slots as placeholders; security behavior is documented via tests and CLI attack simulator.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Repository README lists screenshot placeholders (`docs/screenshots/dashboard.png` and `tamper_demo.png`) — no rendered screenshots are committed in the public repo.",
        },
      ],
    },
  },

  // ===========================================================================
  // 5. FEATURED: EV Charging Stations Analytics
  // ===========================================================================
  {
    slug: "ev-charging-stations-analytics",
    repoName: "ev-charging-stations-analytics",
    indexCode: "ENG-05",
    title: "EV Charging Stations Analytics",
    shortDescription:
      "End-to-end R data science & predictive maintenance pipeline analyzing ~1,400 EV charging sessions with anomaly detection, K-means + PCA clustering, and Random Forest achieving 94.0% accuracy (F1-macro 0.923).",
    category: "Data Analytics & Machine Learning",
    featured: true,
    environmentNote: "Academic / Prototype",
    mainStack: ["R", "Random Forest", "K-means", "PCA", "caret", "ggplot2"],
    year: "2026",
    githubUrl:
      "https://github.com/NourredineHamed/ev-charging-stations-analytics",
    coverImage: "/images/projects/ev-charging/08_clusters_pca_profils.png",
    architecturePreview: {
      stages: [
        { layer: "Data Ingestion", items: ["iot_bornes_recharge_ve.csv (~1,400 Sessions)", "Physics Cleaning U=(P×1000)/I"] },
        { layer: "Unsupervised", items: ["Mahalanobis + Tukey IQR (7.4% Atypical)", "K-means (k=4) + PCA"] },
        { layer: "Supervised ML", items: ["5-Fold CV (75/25 Split)", "Random Forest (94.0% Acc, F1 0.923)"] },
        { layer: "Outputs", items: ["12 PNG Charts (300 DPI)", "21 CSV Tables", "Automated DOCX Report"] },
      ],
      flowSummary: "1,400 EV Sessions → Physics Imputation → Anomaly & PCA/K-Means → Leak-Free Random Forest → 12 Charts + DOCX",
    },
    caseStudy: {
      overview:
        "An end-to-end R Data Science & Predictive Maintenance pipeline analyzing 1,400 EV charging sessions (`iot_bornes_recharge_ve.csv`) across 4 station sites and 4 charger types (`AC_Lente`, `AC_Rapide`, `DC_Rapide`, `DC_Ultra_Rapide`). Covers physics-informed cleaning, statistical anomaly detection, clustering, site risk analysis, leak-free Random Forest modeling, and automated report generation.",
      problem:
        "EV charging operators face unplanned station downtime, faulty thermal sensor readings (`-15 °C` sentinels and `>70 °C` anomalies), high-power DC connector overheating, and reactive rather than preventive maintenance.",
      proposedSolution:
        "Build a reproducible 7-stage R pipeline (`O1–O7`) applying physical electrical laws for voltage imputation, Mahalanobis + IQR outlier auditing, K-means + PCA segmentation, non-parametric site risk tests, and leak-free Random Forest diagnostics + connector wear estimation.",
      systemArchitecture: {
        summary:
          "Sequential reproducible R workflow (`analyse_bornes_recharge.R` + `generer_rapport_docx.R`) transforming raw session CSVs into statistical models, visual artifacts, and a formatted Word report.",
        stages: [
          {
            layer: "O1–O2 Audit & Anomaly",
            items: ["Sensor Fault Audit (-15 °C / >70 °C)", "Physics Voltage Imputation (0.032 kW Error)", "Mahalanobis χ² & Tukey IQR (7.4% Atypical)"],
          },
          {
            layer: "O3–O5 Drivers & Clustering",
            items: ["Joule Heating Wear Analysis (R²adj = 0.761)", "K-means (k=4) + Silhouette + PCA", "Chi-Square & Kruskal-Wallis Site Risk Tests"],
          },
          {
            layer: "O6–O7 Modeling & Export",
            items: ["5-Fold CV Leak-Free 75/25 Split", "Multinomial Logistic / CART / Random Forest", "21 CSVs + 12 PNGs + Rapport_Analyse_Sujet8.docx"],
          },
        ],
        dataFlow: [
          "Ingests 1,400 raw EV charging sessions (`iot_bornes_recharge_ve.csv`) and imputes missing `tension_v` via $U = (P \\times 1000) / I$.",
          "Flags atypical sessions (7.4%) via Mahalanobis distance and Tukey IQR without blind row deletion.",
          "Clusters standardized session features with K-means ($k=4$) projected onto PCA axes and compares site risk (identifying `Aire_Autoroute` at 34.8% connector overheating).",
          "Trains Random Forest with `set.seed(42)` on a strict 75/25 split and exports 12 high-resolution PNG charts, 21 CSV tables, and a programmatic `.docx` report.",
        ],
      },
      myContribution:
        "Individual academic data-science project (University practical assignment — Sujet 8) with reproducible R scripts, automated reporting pipeline, and English documentation.",
      technologyStack: [
        { group: "Core & Wrangling", items: ["R (>= 4.x)", "tidyverse", "skimr", "naniar"] },
        { group: "Clustering & ML", items: ["randomForest", "caret", "cluster", "factoextra", "rpart", "nnet", "pROC"] },
        { group: "Visualization & Reporting", items: ["ggplot2", "corrplot", "officer", "flextable"] },
      ],
      technicalChallenges: [
        "Preventing data leakage during preprocessing, imputation, and model evaluation across the 75/25 stratified split.",
        "Distinguishing genuine physical Joule heating drivers ($P = R \\cdot I^2$) from statistical correlation artifacts.",
        "Handling sentinel sensor faults (`-15 °C`) without distorting thermal distribution baselines.",
      ],
      implementation: [
        "Structured `analyse_bornes_recharge.R` sequentially across objectives O1 through O7 with fixed random seeds (`set.seed(42)`).",
        "Created `generer_rapport_docx.R` using `officer` and `flextable` to compile verified CSV metrics and PNG plots into `Rapport_Analyse_Sujet8.docx`.",
      ],
      testingAndResults: [
        "Session diagnostics (`etat_session`, held-out 75/25 split): 94.0% classification accuracy and macro F1 = 0.923 using Random Forest.",
        "Connector wear regression (`indice_usure_connecteur`): R² = 0.861 and RMSE = 5.59.",
        "Site risk findings: Chi-square ($p = 3.45 \\times 10^{-115}$) and Kruskal-Wallis ($p = 5.04 \\times 10^{-70}$), identifying `Aire_Autoroute` with 34.8% connector overheating across the ~1,400 analyzed sessions.",
      ],
      screenshotsAndDemos: [
        {
          src: "/images/projects/ev-charging/08_clusters_pca_profils.png",
          caption: "Charging session profiles segmented via K-means (k=4) and projected onto PCA axes.",
        },
        {
          src: "/images/projects/ev-charging/11_matrice_confusion_rf.png",
          caption: "Random Forest held-out confusion matrix achieving 94.0% classification accuracy (F1-macro = 0.923).",
        },
        {
          src: "/images/projects/ev-charging/02_anomalies_temperature_etat.png",
          caption: "Thermal sensor anomaly auditing across session operational states.",
        },
        {
          src: "/images/projects/ev-charging/09_exposition_dysfonctionnements_site.png",
          caption: "Site-level fault exposure comparison across all 4 charging locations.",
        },
      ],
    },
  },

  // ===========================================================================
  // 6. E-Learning Platform
  // ===========================================================================
  {
    slug: "elearning-platform",
    repoName: "Elearning-Platform",
    indexCode: "ENG-06",
    title: "E-Learning Platform",
    shortDescription:
      "Spring Boot 2.7.9 (Java 17) REST API backend featuring HttpOnly cookie JWT authentication, three-role RBAC (Student, Teacher, Admin), course/lesson scheduling, and 50 MB multipart document storage in MySQL.",
    category: "Full-Stack & Enterprise Applications",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: ["Spring Boot", "Java 17", "Spring Security", "JWT", "MySQL", "Maven"],
    year: "2023",
    githubUrl: "https://github.com/NourredineHamed/Elearning-Platform",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Security Filter", items: ["CorsFilter", "AuthTokenFilter (Cookie JWT HS512)", "BCryptPasswordEncoder"] },
        { layer: "REST Controllers", items: ["/api/auth", "Course & Category API", "Lesson & Document Upload (50 MB)"] },
        { layer: "Service & JPA", items: ["@Transactional Services", "Spring Data JPA", "MySQL (users, courses, documents)"] },
      ],
      flowSummary: "API Client → Cookie JWT Filter → REST Controllers → @Transactional Services → MySQL JPA",
    },
    caseStudy: {
      overview:
        "A Java 17 / Spring Boot 2.7.9 backend API powering an online learning portal (`E-learning backend/`). Supports student, teacher, and administrator roles, category/course hierarchies, lessons with video-conference links, and multipart document uploads up to 50 MB stored in MySQL.",
      problem:
        "Online learning portals require strict role separation between students, teachers, and admins, secure stateless authentication, and reliable binary document persistence tied cleanly to course lessons.",
      proposedSolution:
        "Implement a layered Spring Boot REST architecture using `OncePerRequestFilter` cookie-based HS512 JWT authentication, BCrypt password hashing, JPA orphan-removal cascading from courses to lessons, and `CommonsMultipartResolver` binary uploads.",
      systemArchitecture: {
        summary:
          "Classic Spring Boot layered backend separating security filters, REST controllers, transactional business services, and Spring Data JPA repositories backed by MySQL.",
        stages: [
          { layer: "Security Chain", items: ["WebSecurityConfig", "AuthTokenFilter (HttpOnly Cookie JWT)", "AuthEntryPointJwt", "BCrypt"] },
          { layer: "Controllers", items: ["AuthController", "CourseController & CategoryController", "LessonController, DocumentController, VideoController"] },
          { layer: "Services & Data", items: ["@Service / @Transactional", "JpaRepository + Custom JPQL", "MySQL Schema (users, roles, course, lesson, document, video)"] },
        ],
        dataFlow: [
          "Clients authenticate via `/api/auth` and receive an HS512 JWT stored in an `HttpOnly` cookie scoped to `/api`.",
          "`AuthTokenFilter` extracts and validates the cookie JWT on each request and populates `SecurityContextHolder`.",
          "Teachers publish courses and upload lessons (`POST /api/addLesson/{courseId}`) combining metadata with multipart files stored as `@Lob byte[]` in MySQL.",
          "Students download course materials via `GET /api/download/{documentId}` with `Content-Disposition: attachment` and inferred MIME types.",
        ],
      },
      myContribution:
        "Repository documentation does not specify individual vs. team task breakdown; verified technical scope reflects the `E-learning backend/` Spring Boot codebase.",
      technologyStack: [
        { group: "Backend & Security", items: ["Java 17", "Spring Boot 2.7.9", "Spring Security", "jjwt 0.9.1 (HS512 Cookie JWT)", "BCrypt"] },
        { group: "Data & Files", items: ["Spring Data JPA", "MySQL (mysql-connector-j)", "CommonsMultipartResolver (50 MB)", "Lombok", "Maven Wrapper"] },
      ],
      technicalChallenges: [
        "Handling multipart upload requests that combine structured lesson metadata with binary attachments up to 50 MB.",
        "Managing relational cascading (`CascadeType.ALL, orphanRemoval = true`) cleanly between courses, lessons, and documents.",
      ],
      implementation: [
        "Built role enum `ERole` (`ROLE_STUDENT`, `ROLE_TEACHER`, `ROLE_ADMIN`) and publisher-scoped course retrieval (`/api/getCoursebypublisher`).",
        "Configured `WebConfig` with `CommonsMultipartResolver` (52,428,800-byte limit) and MIME-type detection on document download.",
      ],
      testingAndResults: [
        "Includes `spring-boot-starter-test` (JUnit 5) dependency via Maven; no specific test pass count is published in the README.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Backend-only repository (`E-learning backend/`); no UI screenshots are included in the repository.",
        },
      ],
    },
  },

  // ===========================================================================
  // 7. Smart Greenhouse IoT Analytics & Predictive Modeling
  // ===========================================================================
  {
    slug: "smart-greenhouse-iot-analytics",
    repoName: "Smart-Greenhouse-IoT-Analytics-Predictive-Modeling-in-R",
    indexCode: "ENG-07",
    title: "Smart Greenhouse IoT Analytics",
    shortDescription:
      "End-to-end R analytics pipeline on connected greenhouse telemetry featuring PCA, Correspondence Analysis, K-Means & HCPC clustering, and Random Forest fault classification (81.4% accuracy).",
    category: "Data Analytics & Machine Learning",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: ["R", "Random Forest", "PCA", "FactoMineR", "K-means", "ggplot2"],
    year: "2026",
    githubUrl:
      "https://github.com/NourredineHamed/Smart-Greenhouse-IoT-Analytics-Predictive-Modeling-in-R",
    coverImage: "/images/projects/smart-greenhouse/09_pca_correlation_circle.png",
    architecturePreview: {
      stages: [
        { layer: "Data Audit", items: ["iot_serre_agricole.csv (180 Rows)", "Complete Cases (172 Obs)"] },
        { layer: "Multivariate", items: ["PCA (4 Axes, 66.86% Var)", "CA (98.35% Inertia)"] },
        { layer: "Clustering & ML", items: ["K-means (k=4), Ward.D2, HCPC", "Random Forest (81.4% Acc)"] },
        { layer: "Artifacts", items: ["17 PNG Figures", "HTML + A4 PDF Report"] },
      ],
      flowSummary: "180 Greenhouse Rows → Audit (172) → PCA / CA / Clustering → Random Forest (81.4%) → 17 Plots + PDF",
    },
    caseStudy: {
      overview:
        "An end-to-end R data science and predictive modeling pipeline analyzing connected agricultural greenhouse sensor streams (`iot_serre_agricole.csv`: air temperature, air/soil humidity, lux luminosity, CO₂ ppm, soil pH, and kWh energy consumption) to classify fault conditions and predict plant stress.",
      problem:
        "Greenhouse telemetry mixes subtle microclimatic variations with critical faults (`Surchauffe_Serre`, `Stress_Hydrique`, `Defaut_Capteur`, `Sur_Irrigation`), making manual threshold monitoring unreliable across zones.",
      proposedSolution:
        "Audit and clean incomplete observations, map latent environmental axes using PCA and Correspondence Analysis, discover operational regimes via K-Means and Ward.D2/HCPC clustering, and train Random Forest classification (`etat_panne`) and regression (`score_stress`) models.",
      systemArchitecture: {
        summary:
          "Single-command reproducible R pipeline (`generate_all_plots.R`) outputting 17 PNG figures, a self-contained HTML report (`compte_rendu.html`), and a compiled A4 PDF.",
        stages: [
          { layer: "1. Audit & EDA", items: ["180 Raw Records (15 Variables)", "8 Missing Values Removed (172 Complete)", "corrplot & psych::pairs.panels"] },
          { layer: "2. Factor & Cluster Analysis", items: ["FactoMineR::PCA (66.86% Variance)", "FactoMineR::CA (98.35% Inertia)", "K-Means (k=4), Ward.D2, HCPC"] },
          { layer: "3. Predictive Modeling", items: ["75/25 Split (set.seed(2026))", "Random Forest Classification & Regression", "17 PNG Plots + HTML/PDF Report"] },
        ],
        dataFlow: [
          "Loads `iot_serre_agricole.csv` (180 rows, 15 columns) and filters to 172 complete cases via `na.omit()` to preserve empirical variance.",
          "Runs correlation analysis, 5 `ggplot2` diagnostics, PCA (4 axes), and Correspondence Analysis (`zone_serre` × `etat_panne`).",
          "Applies Z-score scaling, K-Means (`k=4`), Ward.D2 hierarchical clustering, and HCPC.",
          "Evaluates Random Forest classification (`etat_panne`) and regression (`score_stress`) on a held-out test split (`N_test = 43`).",
        ],
      },
      myContribution:
        "Personal R data-science project implementing the complete statistical auditing, multivariate visualization, modeling, and automated HTML/PDF reporting workflow.",
      technologyStack: [
        { group: "Language & Modeling", items: ["R 4.6.1", "randomForest", "FactoMineR", "factoextra"] },
        { group: "Visualization & Reporting", items: ["ggplot2", "corrplot", "psych", "scales", "HTML5/CSS3 PDF Export"] },
      ],
      technicalChallenges: [
        "Addressing class imbalance across greenhouse fault categories (`Surchauffe_Serre`, `Stress_Hydrique`, `Sur_Irrigation`) on a compact 172-observation dataset.",
        "Separating thermal/energy stress signals from sensor fault anomalies across multivariate PCA dimensions.",
      ],
      implementation: [
        "Implemented `generate_all_plots.R` to deterministically regenerate all 17 PNG figures in `plots/`.",
        "Built `compte_rendu.html` and compiled `Compte_Rendu_TP_Serre_Agricole.pdf` without external API keys.",
      ],
      testingAndResults: [
        "Random Forest Classification (`etat_panne`, N_test = 43): 81.4% overall accuracy (35/43) with a false-negative rate under 10% — per-class recall: `Surchauffe_Serre` (100%), `Defaut_Capteur` (88.9%), `Normal` (88.9%), `Stress_Hydrique` (50.0%), and `Sur_Irrigation` (50.0%).",
        "Random Forest Regression (`score_stress`, N_test = 43): RMSE = 11.85, MAE = 9.42, R² = 0.395.",
      ],
      screenshotsAndDemos: [
        {
          src: "/images/projects/smart-greenhouse/09_pca_correlation_circle.png",
          caption: "PCA correlation circle separating thermal/energy stress from sensor and luminosity axes.",
        },
        {
          src: "/images/projects/smart-greenhouse/16_randomforest_confusion_matrix.png",
          caption: "Random Forest confusion matrix on `etat_panne` achieving 81.4% overall accuracy (35/43).",
        },
        {
          src: "/images/projects/smart-greenhouse/01_correlations_corrplot.png",
          caption: "Multivariate sensor correlation matrix across greenhouse telemetry features.",
        },
      ],
    },
  },

  // ===========================================================================
  // 8. RFID Factory Traceability System
  // ===========================================================================
  {
    slug: "rfid-factory-traceability-system",
    repoName: "tracking-system-IOT",
    indexCode: "ENG-08",
    title: "RFID Factory Traceability System",
    shortDescription:
      "Industry 4.0 embedded prototype using dual ESP32 microcontrollers, PN532 RFID modules, Firebase Realtime Database, and a live web dashboard for GOOD/BAD production tracking and UID lookup.",
    category: "IoT & Embedded Systems",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: ["ESP32", "PN532 RFID", "C++", "Firebase Realtime DB", "HTML / JS"],
    year: "2026",
    githubUrl: "https://github.com/NourredineHamed/tracking-system-IOT",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Hardware Nodes", items: ["Good_Station (ESP32 + PN532)", "Bad_Station (ESP32 + PN532)"] },
        { layer: "Cloud Sync", items: ["WiFi", "Firebase Realtime Database (/products/{UID})"] },
        { layer: "Monitoring", items: ["index.html Live Dashboard", "GOOD / BAD Counters & UID Search"] },
      ],
      flowSummary: "RFID Tag → PN532 → ESP32 (Good/Bad Stations) → WiFi → Firebase Realtime DB → Web Dashboard",
    },
    caseStudy: {
      overview:
        "An Industry 4.0 IoT embedded prototype for production-line traceability. Two ESP32 microcontrollers paired with PN532 RFID readers (`Good_Station/` and `Bad_Station/`) scan product tags, classify items as `GOOD` or `BAD`, and push live records over WiFi to Firebase Realtime Database for instant dashboard monitoring.",
      problem:
        "Manual quality classification and inventory logging on small production lines introduce delayed visibility, missed serial tracking, and human recording errors.",
      proposedSolution:
        "Deploy dedicated hardware inspection stations (`Good_Station` and `Bad_Station`) with PN532 RFID modules wired to ESP32 boards that synchronize UID scans directly to Firebase Realtime Database and a real-time web dashboard.",
      systemArchitecture: {
        summary:
          "Dual-node edge hardware architecture connected via WiFi to Firebase Realtime Database and a browser monitoring interface.",
        stages: [
          { layer: "Edge Inspection Nodes", items: ["Node A: Good_Station (ESP32 + PN532)", "Node B: Bad_Station (ESP32 + PN532)"] },
          { layer: "Cloud Storage", items: ["Firebase Realtime Database", "JSON Records (/products/{UID}: status, station, timestamp)"] },
          { layer: "Web Dashboard", items: ["index.html (HTML/CSS/JS)", "Live GOOD/BAD Counters", "RFID UID Search & History"] },
        ],
        dataFlow: [
          "Product RFID card/tag is scanned at Station A (`Good_Station`) or Station B (`Bad_Station`) via PN532 (I2C/SPI/UART).",
          "ESP32 firmware reads the tag UID and pushes status (`GOOD` or `BAD`), station ID, and timestamp over WiFi to Firebase Realtime Database.",
          "The web dashboard subscribes to Firebase updates to refresh live GOOD/BAD counters, traceability logs, and UID search results.",
        ],
      },
      myContribution:
        "Academic IoT hardware/software prototype (`rapport_projet_iot_final .docx`); repository documentation does not distinguish individual vs. teammate split.",
      technologyStack: [
        { group: "Embedded & Hardware", items: ["ESP32", "PN532 RFID Module", "Arduino C++", "Adafruit PN532", "WiFi"] },
        { group: "Cloud & Frontend", items: ["Firebase Realtime Database", "Firebase ESP Client", "HTML5", "CSS3", "JavaScript"] },
      ],
      technicalChallenges: [
        "Coordinating reliable PN532 tag detection across two separate ESP32 stations without duplicate rapid-scan flooding.",
        "Structuring Firebase Realtime Database keys by RFID UID for instant lookup and live counter updates.",
      ],
      implementation: [
        "Separated station firmware sketches into `Good_Station/` and `Bad_Station/` directories.",
        "Built `index.html` web dashboard supporting real-time GOOD/BAD production totals and UID traceability lookup.",
      ],
      testingAndResults: [
        "Verified via ESP32 Serial Monitor output and live Firebase database synchronization against the web dashboard (no automated test suite in repo).",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Repository README provides screenshot path suggestions only; no image screenshots are committed.",
        },
      ],
    },
  },

  // ===========================================================================
  // 9. IoT Consumption Monitoring Simulation
  // ===========================================================================
  {
    slug: "iot-consumption-monitoring-system",
    repoName: "iot-consumption-system",
    indexCode: "ENG-09",
    title: "IoT Consumption Monitoring System",
    shortDescription:
      "Simulated water and electricity telemetry system built with ESP32 Arduino/Wokwi firmware, Node.js + Express backend, JavaScript dashboard, Jest unit tests, and Selenium Edge system testing.",
    category: "IoT & Embedded Systems",
    featured: false,
    environmentNote: "Simulated Infrastructure",
    mainStack: ["ESP32 / C++", "Node.js", "Express", "Jest", "Selenium", "Wokwi"],
    year: "2026",
    githubUrl: "https://github.com/NourredineHamed/iot-consumption-system",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Edge Simulation", items: ["ESP32 (smart_consumption_monitor.ino)", "Wokwi Simulator"] },
        { layer: "Backend API", items: ["Node.js + Express", "GereConsommation Service", "ICapteur Abstraction"] },
        { layer: "UI & Testing", items: ["frontend/index.html (Fetch API)", "Jest + ESP32 Unit Tests", "Selenium (Edge) E2E"] },
      ],
      flowSummary: "ESP32 / Wokwi (HTTP POST) → Node.js + Express API → Fetch Frontend (Verified by Jest & Selenium)",
    },
    caseStudy: {
      overview:
        "A clean IoT simulation project modeling water (`eau`) and electricity (`electricite`) utility monitoring across an ESP32 firmware sketch (`smart_consumption_monitor.ino/` + `wokwi/`), a Node.js/Express API (`backend/`), an HTML/CSS/JS frontend (`frontend/`), and multi-layer testing from embedded unit tests to Selenium browser automation.",
      problem:
        "Demonstrating full-stack IoT communication and test pyramid coverage (embedded logic, backend services, and UI integration) without requiring physical utility meters.",
      proposedSolution:
        "Simulate water and electricity readings on ESP32/Wokwi, post JSON payloads over WiFi/HTTP to an Express backend structured around `ICapteur` and `GereConsommation`, expose `/consommation/latest` and `/consommation/:type`, and test every layer independently.",
      systemArchitecture: {
        summary:
          "Three-tier IoT simulation pipeline paired with unit and end-to-end Selenium testing.",
        stages: [
          { layer: "Device Simulation", items: ["smart_consumption_monitor.ino", "esp32-simulator/", "wokwi/"] },
          { layer: "Node.js / Express Backend", items: ["controller/getConsommation", "service/GereConsommation", "ICapteur (CapteurEau, CapteurElectricite)"] },
          { layer: "Client & QA", items: ["frontend/ (Fetch API)", "Jest Backend Tests", "Selenium WebDriver (Edge)"] },
        ],
        dataFlow: [
          "ESP32 connects to WiFi and sends simulated `{ eau, electricite }` JSON payloads via HTTP POST.",
          "Express backend validates and stores the latest sensor state through `GereConsommation`.",
          "Frontend displays empty inputs initially, shows `Loading...` when **Get Consommation** is clicked, and renders fetched telemetry.",
        ],
      },
      myContribution:
        "Personal/academic IoT system design & testing project (README explicitly notes values are simulated rather than read from physical sensors).",
      technologyStack: [
        { group: "Embedded & Simulation", items: ["ESP32", "Arduino C++", "Wokwi", "WiFi / HTTP POST"] },
        { group: "Web & Testing", items: ["Node.js", "Express.js", "HTML / CSS / JavaScript", "Jest", "Selenium WebDriver (Microsoft Edge)"] },
      ],
      technicalChallenges: [
        "Guarding backend business logic against null payloads, empty objects, and invalid sensor types.",
        "Synchronizing asynchronous UI loading states during Selenium end-to-end browser tests.",
      ],
      implementation: [
        "Implemented `calculerConsommationTest(debut, fin)` embedded unit checks covering normal, boundary (`(20, 20) => 0`), and invalid reverse intervals (`(30, 10) => 0`).",
        "Built `selenium-test/testSystem.js` using Microsoft Edge WebDriver to automate frontend-to-backend verification.",
      ],
      testingAndResults: [
        "Three test layers implemented: Jest backend unit tests, C++ embedded calculation unit tests (5 boundary scenarios), and Selenium WebDriver system test.",
        "Note: Sensor values are explicitly simulated (no physical meter hardware or MQTT broker in current scope).",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "No image screenshots included in repository.",
        },
      ],
    },
  },

  // ===========================================================================
  // 10. Semantic Web Medical Diagnosis Expert System
  // ===========================================================================
  {
    slug: "semantic-web-medical-diagnosis",
    repoName: "Semantic-Web-Medical-Diagnosis-Report-And-Files",
    indexCode: "ENG-10",
    title: "Semantic Web Medical Diagnosis Expert System",
    shortDescription:
      "Educational OWL 2 DL ontology (`diagnostic_digestif.ttl`) with HermiT reasoning, disjointness axioms, browser-based `.ttl` clinical case tester, and zero-dependency Node.js unit tests.",
    category: "Data Analytics & Machine Learning",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: ["OWL 2 DL", "Turtle (.ttl)", "HermiT / Protégé", "JavaScript", "Tailwind CSS", "node:test"],
    year: "2026",
    githubUrl:
      "https://github.com/NourredineHamed/Semantic-Web-Medical-Diagnosis-Report-And-Files",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Ontology Layer", items: ["sujet1_digestif_depart.ttl", "diagnostic_digestif.ttl (OWL 2 DL)", "XSD & Disjointness Axioms"] },
        { layer: "Inference Engine", items: ["HermiT Reasoner (Protégé)", "src/ontologyEngine.js (UMD)"] },
        { layer: "Tester & QA", items: ["testeur_digestif.html (Zero-Build UI)", "tests/ontologyEngine.test.js (node:test)"] },
      ],
      flowSummary: "Turtle (.ttl) Ontologies → UMD Ontology Engine / HermiT Reasoner → Browser Case Tester & node:test",
    },
    caseStudy: {
      overview:
        "An educational Semantic Web expert system prototype modeling digestive clinical cases (`D1`, `D2`, `D3`) in an OWL 2 DL Turtle ontology (`diagnostic_digestif.ttl`), verified with the HermiT reasoner in Protégé and paired with a zero-build client-side `.ttl`/`.owl` web tester (`testeur_digestif.html`). Includes an explicit educational disclaimer that all clinical rules are fictional.",
      problem:
        "Hardcoding classification rules inside imperative application code makes domain logic opaque, hard to audit, and difficult to check for logical contradictions.",
      proposedSolution:
        "Formalize clinical manifestations, exams, results, and pathologies in OWL 2 DL using `owl:equivalentClass`, `owl:disjointWith`, functional/inverse properties, and XSD numeric restrictions (`>= 50.0` mg/L CRP), and expose a browser parser to evaluate starter vs. completed ontologies interactively.",
      systemArchitecture: {
        summary:
          "Shared UMD JavaScript ontology engine (`src/ontologyEngine.js`) running identically in a zero-backend browser tester (`testeur_digestif.html`) and Node.js built-in test runner.",
        stages: [
          { layer: "OWL 2 DL Artifacts", items: ["diagnostic_digestif.ttl", "sujet1_digestif_depart.ttl", "Cases :D1, :D2, :D3"] },
          { layer: "Reasoning & Engine", items: ["Protégé + HermiT Reasoner", "src/ontologyEngine.js (Turtle Parser & Disjoint Detector)"] },
          { layer: "UI & Tests", items: ["testeur_digestif.html (Tailwind CDN + Vanilla JS)", "tests/ontologyEngine.test.js (`node:test`)"] },
        ],
        dataFlow: [
          "Browser loads `.ttl`/`.owl`/`.rdf` ontology files locally with zero backend.",
          "`ontologyEngine.js` splits Turtle statements, extracts equivalence rules and disjointness axioms, and evaluates preset or custom clinical cases.",
          "UI displays rule satisfaction (`Confirmé / Déduit`, `Partiel`, `Non concordant`, `Règle absente`) and flags `owl:disjointWith` conflicts.",
        ],
      },
      myContribution:
        "Academic Semantic Web & Knowledge Engineering project authoring the OWL 2 DL ontology, UMD Turtle evaluation engine, interactive web tester, and unit test suite.",
      technologyStack: [
        { group: "Semantic Web", items: ["OWL 2 DL", "RDF / RDFS", "Turtle (.ttl)", "XSD Restrictions", "Protégé", "HermiT Reasoner", "SPARQL / DL Query"] },
        { group: "Web & Testing", items: ["HTML5", "Tailwind CSS (CDN)", "Vanilla JavaScript (UMD)", "Node.js (`node:test`)"] },
      ],
      technicalChallenges: [
        "Authoring strict `owl:disjointWith` axioms and functional property constraints so contradictory clinical observations are surfaced cleanly.",
        "Building a zero-dependency UMD parser that operates directly over `file://` in the browser as well as CommonJS in Node.js tests.",
      ],
      implementation: [
        "Modeled defined classes (`DiagnosticAppendicite`, `DiagnosticGastroEnterite`, `DiagnosticGastrite`, `CasDigestifUrgent`) using `owl:equivalentClass`.",
        "Implemented `tests/ontologyEngine.test.js` covering Turtle parsing, rule extraction, clinical presets, disjoint conflict detection, and HTML escaping.",
      ],
      testingAndResults: [
        "Verified via HermiT ontology consistency checking in Protégé and automated `node:test` unit suite (`tests/ontologyEngine.test.js`).",
        "Disclaimer: Fictional educational clinical rules only — not a real medical device or clinical protocol.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Repository README lists screenshot placeholders (`docs/screenshots/web-tester-d1.png` and `protege-inferred-hierarchy.png`) — no image files are committed.",
        },
      ],
    },
  },

  // ===========================================================================
  // 11. ProjectCloud
  // ===========================================================================
  {
    slug: "project-cloud-azure-webapp",
    repoName: "ProjectCloud",
    indexCode: "ENG-11",
    title: "ProjectCloud (.NET 8 Azure CI/CD)",
    shortDescription:
      "ASP.NET Core 8.0 Razor Pages & Entity Framework Core web application configured with GitHub Actions automated build and deployment to Microsoft Azure Web Apps (`CloudProject`).",
    category: "Cloud & Distributed Systems",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: [".NET 8", "ASP.NET Core", "EF Core", "SQLite / SQL Server", "GitHub Actions", "Azure Web App"],
    year: "2025",
    githubUrl: "https://github.com/NourredineHamed/ProjectCloud",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "Web App (.NET 8)", items: ["Program.cs", "Pages/Products.cshtml", "Swashbuckle / OpenAPI"] },
        { layer: "Data Layer", items: ["Entity Framework Core 7.0.8", "Migrations/", "SQLite / SQL Server"] },
        { layer: "CI/CD Pipeline", items: ["GitHub Actions (main_cloudproject.yml)", "Azure Federated OIDC Login", "Azure Web App (CloudProject)"] },
      ],
      flowSummary: "Push to main → GitHub Actions (.NET 8 Release Publish) → Azure OIDC Login → Azure Web App Production",
    },
    caseStudy: {
      overview:
        "An ASP.NET Core 8.0 web application (`WebAppTest.csproj`) featuring Razor Pages (`Pages/Products.cshtml`), Entity Framework Core migrations (supporting SQLite and SQL Server), Swashbuckle OpenAPI, and an automated GitHub Actions CI/CD deployment pipeline targeting Microsoft Azure Web Apps (`CloudProject`).",
      problem:
        "Manual build and FTP/zip uploads to cloud app services are error-prone and lack repeatable release artifacts or secure federated authentication.",
      proposedSolution:
        "Automate build, publish, artifact staging, and zero-secret Azure OIDC authentication (`azure/login@v2` + `azure/webapps-deploy@v3`) inside `.github/workflows/main_cloudproject.yml`.",
      systemArchitecture: {
        summary:
          "Two-job GitHub Actions CI/CD pipeline (`build` -> `deploy`) shipping an ASP.NET Core 8 Razor Pages + EF Core application to Azure Web App.",
        stages: [
          { layer: "Application", items: ["ASP.NET Core 8.0 (net8.0)", "Razor Pages (Products)", "Swashbuckle.AspNetCore"] },
          { layer: "Persistence", items: ["EF Core 7.0.8", "Data/ & Migrations/", "localdb.db (SQLite) & SQL Server Provider"] },
          { layer: "CI/CD & Cloud", items: ["GitHub Actions (windows-latest)", "azure/login@v2 (OIDC id-token)", "azure/webapps-deploy@v3 (CloudProject)"] },
        ],
        dataFlow: [
          "Commits pushed to `main` trigger the `build` job to compile and publish `.NET 8` Release binaries.",
          "Artifacts are passed to the `deploy` job, which authenticates to Microsoft Azure using OIDC (`id-token: write`).",
          "`azure/webapps-deploy@v3` deploys the published package to the `Production` slot of Azure Web App `CloudProject`.",
        ],
      },
      myContribution:
        "Repository README contains only `# ProjectCloud`; all technical details documented here are verified directly from `WebAppTest.csproj`, `Pages/`, and `.github/workflows/main_cloudproject.yml`.",
      technologyStack: [
        { group: "Framework & Data", items: [".NET 8.0", "ASP.NET Core Razor Pages", "Entity Framework Core 7.0.8", "SQLite", "SQL Server", "Swashbuckle"] },
        { group: "DevOps & Cloud", items: ["GitHub Actions", "Azure Login (OIDC)", "Azure Web Apps"] },
      ],
      technicalChallenges: [
        "Configuring passwordless OIDC federated identity between GitHub Actions and Microsoft Azure App Service.",
        "Packaging EF Core providers and compiled .NET 8 assets cleanly for repeatable `Release` slot deployment.",
      ],
      implementation: [
        "Implemented `Products.cshtml` / `Products.cshtml.cs` backed by `Data/`, `Models/`, and EF Core `Migrations/`.",
        "Configured multi-job CI/CD workflow in `.github/workflows/main_cloudproject.yml`.",
      ],
      testingAndResults: [
        "Verified build/deploy automation definition in `.github/workflows/main_cloudproject.yml`; no automated test suite or live production URL is documented in the repository.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Minimal README repository; no screenshots are committed.",
        },
      ],
    },
  },

  // ===========================================================================
  // 12. Fruits & Vegetables Sale App
  // ===========================================================================
  {
    slug: "fruits-and-veg-sale-app",
    repoName: "FruitsAndVeg-SaleApp",
    indexCode: "ENG-12",
    title: "Fruits & Vegetables Sale App",
    shortDescription:
      "Full-stack produce e-commerce & producer dashboard pairing a NestJS 9 + TypeORM + PostgreSQL REST API (products, categories, users, orders, regions/cities, ads) with a React 18 + Tailwind CSS frontend.",
    category: "Full-Stack & Enterprise Applications",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: ["NestJS 9", "TypeORM", "PostgreSQL", "React 18", "Tailwind CSS", "TypeScript"],
    year: "2023",
    githubUrl: "https://github.com/NourredineHamed/FruitsAndVeg-SaleApp",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "React 18 Frontend", items: ["Storefront & Cart", "LogIn / Signup", "ProducerInterface Dashboard"] },
        { layer: "NestJS 9 API (/api)", items: ["Products & Categories", "Auth (/api/users)", "Order, Region, City & Ads"] },
        { layer: "PostgreSQL (TypeORM)", items: ["Product & Categorie", "Order & OrderProduct", "User, City & Region"] },
      ],
      flowSummary: "React 18 Storefront & Producer Dashboard ↔ Axios / Fetch ↔ NestJS 9 (/api) ↔ PostgreSQL (TypeORM)",
    },
    caseStudy: {
      overview:
        "A full-stack fruits and vegetables e-commerce and producer management application (`Backend/` + `frontend/`). The NestJS 9 backend exposes modular REST endpoints under `/api` (products with pagination/sorting, categories, user auth, regional orders, and advertisements) backed by PostgreSQL via TypeORM, while the React 18 + Tailwind CSS frontend provides storefront browsing, checkout forms, role-based login redirects, and an inline-editable producer dashboard.",
      problem:
        "Agricultural produce sellers need a unified system to organize produce categories, maintain stock quantities and pricing, and route regional customer orders without relying on disconnected spreadsheets.",
      proposedSolution:
        "Combine a modular NestJS 9 REST API (`ProductsModule`, `OrderModule`, `AuthModule`, `AdvertisementModule`) with a React Router 6 client featuring both customer storefront views and a `ProducerInterface` management console.",
      systemArchitecture: {
        summary:
          "Client-server architecture verified directly across `Backend/src/` and `frontend/src/` modules.",
        stages: [
          { layer: "Frontend (`frontend/src/`)", items: ["Home, Products, ShoppingCart & OrderPage", "LogIn & Signup (admin -> /productinterface)", "ProducerInterface (Product, Category, User, Order, Stock)"] },
          { layer: "Backend (`Backend/src/`)", items: ["NestJS 9 (port 4000, global /api prefix)", "ProductsModule (/api/product, /api/categorie)", "OrderModule (/api/order, /api/region, /api/city)", "AuthModule & AdvertisementModule"] },
          { layer: "Database (PostgreSQL)", items: ["TypeORM 0.3.17 (synchronize: true)", "ProductPostEntity & CategoriePostEntity", "OrderEntity, OrderProductEntity, Region & City"] },
        ],
        dataFlow: [
          "Storefront and dashboard components call `/api/product`, `/api/categorie`, and `/api/users` endpoints via Axios and Fetch.",
          "`ProductService` paginates in-stock products (`remainingQuantity > 0`), calculates line totals (`qte * price`), and supports category filtering.",
          "`OrderService` validates `cityId` before saving orders with cascaded `OrderProductEntity` items in PostgreSQL.",
        ],
      },
      myContribution:
        "Full-stack NestJS + React repository on GitHub; contributor split is not itemized in commit history, while all implemented modules and endpoints are verified directly from source code.",
      technologyStack: [
        { group: "Backend (`Backend/`)", items: ["NestJS 9", "TypeScript", "TypeORM 0.3", "PostgreSQL (`pg`)", "class-validator", "nestjs-typeorm-paginate", "Jest"] },
        { group: "Frontend (`frontend/`)", items: ["React 18", "React Router 6", "Axios", "Tailwind CSS 3", "react-icons"] },
      ],
      technicalChallenges: [
        "Structuring multi-entity TypeORM relations across categories, products, regions, cities, and cascaded order items.",
        "Supporting inline row creation, editing, and deletion across Product and Category management tables in the producer dashboard.",
      ],
      implementation: [
        "Implemented `ProductManagement` and `CategoryManagement` live CRUD against `/api/product/*` and `/api/categorie/*`, plus `UserManagment` listing `/api/users/allusers`.",
        "Configured global `/api` prefix, CORS, `ValidationPipe`, and custom `HttpExceptionFilter` in `Backend/src/main.ts`.",
      ],
      testingAndResults: [
        "Includes Jest unit/e2e test configuration (`Backend/`) and React Testing Library (`frontend/`); `OrderManagement`, `StockManagement`, `ShoppingCart`, and `OrderPage` currently use prototype local state pending full endpoint wiring.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Updated repository README published directly from source-code inspection (`https://github.com/NourredineHamed/FruitsAndVeg-SaleApp`); no UI screenshots are committed.",
        },
      ],
    },
  },

  // ===========================================================================
  // 13. ZKC Media Social & Real-Time Chat Platform (NetflixCloning Repo)
  // ===========================================================================
  {
    slug: "netflix-cloning",
    repoName: "NetflixCloning",
    indexCode: "ENG-13",
    title: "ZKC Media — Social & Chat Platform (NetflixCloning)",
    shortDescription:
      "MERN-stack social media and real-time messaging platform pairing an Express + Mongoose REST API (JWT, bcrypt, MongoDB $lookup timelines) with a React + Redux + Socket.io Client frontend.",
    category: "Full-Stack & Enterprise Applications",
    featured: false,
    environmentNote: "Academic / Prototype",
    mainStack: ["MongoDB", "Express", "React", "Redux", "Socket.io", "JWT / bcrypt"],
    year: "2023",
    githubUrl: "https://github.com/NourredineHamed/NetflixCloning",
    coverImage: null,
    architecturePreview: {
      stages: [
        { layer: "React 17 + Redux", items: ["/auth & /home Feed", "/profile/:id Bio", "/chat Real-Time UI"] },
        { layer: "Express API (api/)", items: ["/auth (JWT + bcrypt)", "/user (Follow Graph)", "/post ($lookup Timeline)"] },
        { layer: "MongoDB & Socket", items: ["Users, Posts, Chat, Message", "Mongoose 7 ODM", "socket.io-client (:8800)"] },
      ],
      flowSummary: "React 17 + Redux SPA ↔ Axios + JWT / Socket.io ↔ Express + Mongoose API ↔ MongoDB",
    },
    caseStudy: {
      overview:
        "Hosted under the repository name `NetflixCloning` (initialized as `projectStage`), the codebase implements **ZKC Media** — a full-stack MERN social media and messaging application separating an Express + Mongoose REST API (`api/`) from a React 17 + Redux + Mantine + Socket.io Client SPA (`app/`).",
      problem:
        "Building a responsive social networking application requires aggregating posts across a dynamic follow graph, securing credentials and profile mutations, and keeping chat threads synchronized in real time.",
      proposedSolution:
        "Pair an Express REST API backed by MongoDB (`UserModel`, `PostModel`, `ChatModel`, `MessageModel`) using `bcrypt` hashing, 1-hour JWT authentication, and MongoDB `$lookup` timeline aggregation with a Redux-persisted React client and `socket.io-client` chat room integration.",
      systemArchitecture: {
        summary:
          "Decoupled MERN client-server architecture verified directly across `api/` and `app/src/` source trees.",
        stages: [
          {
            layer: "Frontend (`app/src/`)",
            items: ["React 17.0.2 & React Router 6", "Redux + redux-thunk + redux-persist", "Mantine UI, react-input-emoji & timeago.js", "Axios Bearer Interceptors & socket.io-client"],
          },
          {
            layer: "Express REST API (`api/`)",
            items: ["AuthRoute (/auth/register, /auth/login)", "UserRoute (Profile CRUD, /follow, /unfollow)", "PostRoute (CRUD, /like, /:id/timeline)", "ChatRoute & MessageRoute (/chat, /messages)"],
          },
          {
            layer: "Database & Real-Time",
            items: ["MongoDB + Mongoose 7.4", "Users, Posts, Chat & Message Collections", "External Socket.io Server (ws://localhost:8800)"],
          },
        ],
        dataFlow: [
          "Users register or sign in via `/auth/register` and `/auth/login`; `AuthController` hashes passwords with `bcrypt` and returns a signed 1-hour JWT stored in Redux + `localStorage`.",
          "Axios interceptors attach `Authorization: Bearer <token>` on user and post API requests.",
          "`PostController.getTimelinePosts` runs a MongoDB `$lookup` aggregation across the user's `following` list, merges own posts, and sorts chronologically.",
          "The `/chat` view fetches persistent chat threads via REST and connects via `socket.io-client` (`new-user-add`, `get-users`, `send-message`, `recieve-message`) for live presence and message delivery.",
        ],
      },
      myContribution:
        "Full-stack MERN repository inspected directly from `api/` and `app/`; commit history (`a201a7a`) does not itemize individual vs. team task splits.",
      technologyStack: [
        { group: "Backend (`api/`)", items: ["Node.js", "Express 4.18", "MongoDB", "Mongoose 7.4", "bcrypt", "jsonwebtoken", "cors"] },
        { group: "Frontend (`app/`)", items: ["React 17", "Redux + Redux Persist", "React Router 6", "Axios", "Mantine UI", "socket.io-client"] },
      ],
      technicalChallenges: [
        "Aggregating followed users' posts efficiently on the server via Mongoose `$lookup` pipelines.",
        "Coordinating persistent MongoDB chat/message history with live Socket.io presence and message events.",
      ],
      implementation: [
        "Implemented `AuthController`, `UserController` (bidirectional follow/unfollow and owner/admin profile checks), `PostController`, `ChatController`, and `MessageController`.",
        "Built `Auth`, `Home` (ProfileSide + PostSide + RightSide), `Profile`, and `Chat` pages with Redux store persistence.",
      ],
      testingAndResults: [
        "Verified source modules across `api/` and `app/`; `Chat.jsx` connects to an external Socket.io server on `ws://localhost:8800` (not bundled inside the repo), and `MessageRequests.js` uses `/message/:id` while `api/index.js` mounts `/messages`.",
      ],
      screenshotsAndDemos: [
        {
          src: null,
          caption: "Repository README authored and pushed to `https://github.com/NourredineHamed/NetflixCloning`; no application screenshots are committed.",
        },
      ],
    },
  },
];

export function getEngineeringProjectBySlug(
  slug: string
): EngineeringProject | undefined {
  return engineeringProjects.find((p) => p.slug === slug);
}
