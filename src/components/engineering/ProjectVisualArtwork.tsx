import type { EngineeringProject } from "@/data/engineeringProjects";

interface ProjectVisualArtworkProps {
  project: EngineeringProject;
  size?: "card" | "hero";
}

/**
 * Custom dark-studio conceptual artwork for each of the 13 public repositories.
 * Grounded directly in each project's real source code and architecture while
 * clearly functioning as art-directed conceptual visuals (never pretending to be
 * live production screenshots).
 */
export function ProjectVisualArtwork({
  project,
  size = "card",
}: ProjectVisualArtworkProps) {
  const isHero = size === "hero";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#07080B] select-none">
      {/* Unified dark-studio grid & atmospheric radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-lab-grid-fine opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 opacity-85 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 72% 62% at 52% 48%, rgba(59, 130, 246, 0.14), rgba(15, 23, 42, 0.25) 55%, transparent 82%)",
        }}
      />

      {/* Bespoke Per-Repository Composition */}
      <div className="relative z-[1] h-full w-full">
        {renderProjectScene(project.slug)}
      </div>

      {/* Subtle corner reticle & bottom conceptual label */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-white/25"
      />

      <div
        className={`pointer-events-none absolute bottom-2.5 right-3 font-mono uppercase tracking-[0.16em] text-zinc-500 ${
          isHero ? "text-[10px]" : "text-[9px]"
        }`}
      >
        CONCEPT VISUAL // {project.indexCode}
      </div>
    </div>
  );
}

function renderProjectScene(slug: string) {
  switch (slug) {
    // 1. Distributed IoT Parking System
    case "distributed-iot-parking-system":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pk-beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Isometric Parking Deck */}
          <g transform="translate(55, 58)">
            <polygon
              points="140,20 340,75 210,185 10,130"
              fill="#0D1119"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
            />
            {/* Parking Bays */}
            {[
              { x: 56, y: 98, occupied: true },
              { x: 96, y: 74, occupied: true },
              { x: 136, y: 50, occupied: false },
              { x: 136, y: 122, occupied: true },
              { x: 176, y: 98, occupied: true },
              { x: 216, y: 74, occupied: false },
            ].map((bay, i) => (
              <g key={i} transform={`translate(${bay.x}, ${bay.y})`}>
                <polygon
                  points="0,14 34,-6 62,2 28,22"
                  fill={bay.occupied ? "rgba(59,130,246,0.22)" : "rgba(255,255,255,0.03)"}
                  stroke={bay.occupied ? "#60A5FA" : "rgba(255,255,255,0.2)"}
                  strokeWidth="1"
                />
                <circle
                  cx="31"
                  cy="8"
                  r="3"
                  fill={bay.occupied ? "#60A5FA" : "#3F3F46"}
                />
              </g>
            ))}
          </g>

          {/* MQTT TLS -> RabbitMQ -> gRPC Pipeline */}
          <path
            d="M 325 148 C 365 148, 375 110, 415 110"
            fill="none"
            stroke="url(#pk-beam)"
            strokeWidth="1.6"
          />
          <path
            d="M 325 162 C 365 162, 375 198, 415 198"
            fill="none"
            stroke="url(#pk-beam)"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />

          {/* Gateway & Microservices Panel */}
          <g transform="translate(415, 68)">
            <rect
              x="0"
              y="0"
              width="175"
              height="218"
              rx="2"
              fill="#0B0E14"
              stroke="rgba(255,255,255,0.14)"
            />
            <text x="14" y="24" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              MQTT TLS :8883 // RMQ
            </text>
            <line x1="14" y1="34" x2="161" y2="34" stroke="rgba(255,255,255,0.08)" />
            {/* Threshold gauge */}
            <rect x="14" y="48" width="147" height="36" fill="#09090B" stroke="rgba(59,130,246,0.35)" />
            <text x="22" y="63" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
              OCCUPANCY THRESHOLD
            </text>
            <rect x="22" y="70" width="104" height="5" fill="#3B82F6" />
            <rect x="126" y="70" width="26" height="5" fill="#27272A" />
            {/* Service Nodes */}
            {["ServicePlaces", "ServiceHistorique", "ParkingGrpc :50051", "ApiGateway (JWT)"].map(
              (svc, idx) => (
                <g key={svc} transform={`translate(14, ${98 + idx * 27})`}>
                  <rect
                    x="0"
                    y="0"
                    width="147"
                    height="20"
                    fill="#10131C"
                    stroke="rgba(255,255,255,0.09)"
                  />
                  <circle cx="10" cy="10" r="2.2" fill="#60A5FA" />
                  <text x="20" y="13" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
                    {svc}
                  </text>
                </g>
              )
            )}
          </g>
        </svg>
      );

    // 2. Enterprise Workforce Management (EasyTimeOff)
    case "enterprise-workforce-management-system":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* Executive App Window */}
          <g transform="translate(46, 36)">
            <rect
              x="0"
              y="0"
              width="548"
              height="284"
              rx="3"
              fill="#0B0D13"
              stroke="rgba(255,255,255,0.14)"
            />
            {/* Top Bar */}
            <rect x="0" y="0" width="548" height="32" fill="#11141D" />
            <line x1="0" y1="32" x2="548" y2="32" stroke="rgba(255,255,255,0.08)" />
            <circle cx="18" cy="16" r="3" fill="#3B82F6" />
            <text x="30" y="19" fill="#E4E4E7" fontSize="9.5" fontFamily="monospace">
              EASYTIMEOFF // ANGULAR 16 + .NET 6
            </text>
            <rect x="434" y="9" width="98" height="14" fill="rgba(59,130,246,0.16)" stroke="rgba(96,165,250,0.45)" />
            <text x="444" y="19" fill="#60A5FA" fontSize="8" fontFamily="monospace">
              SIGNALR LIVE
            </text>

            {/* Left Role Sidebar */}
            <rect x="14" y="46" width="112" height="222" fill="#09090C" stroke="rgba(255,255,255,0.07)" />
            {["ADM // POLICY", "RH // MATRIX", "EMP // CALENDAR", "AUDIT LOGS", "POWER BI"].map(
              (item, idx) => (
                <g key={item} transform={`translate(22, ${60 + idx * 34})`}>
                  <rect
                    x="0"
                    y="0"
                    width="96"
                    height="22"
                    fill={idx === 1 ? "rgba(59,130,246,0.18)" : "#11131A"}
                    stroke={idx === 1 ? "#3B82F6" : "rgba(255,255,255,0.06)"}
                  />
                  <text
                    x="8"
                    y="14"
                    fill={idx === 1 ? "#93C5FD" : "#A1A1AA"}
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {item}
                  </text>
                </g>
              )
            )}

            {/* Center 12-Month / HR Matrix */}
            <g transform="translate(140, 46)">
              <rect x="0" y="0" width="256" height="146" fill="#09090C" stroke="rgba(255,255,255,0.08)" />
              <text x="12" y="20" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
                ANNUAL LEAVE MATRIX &amp; HOLIDAY POLICY
              </text>
              {/* Calendar Cells */}
              {Array.from({ length: 28 }).map((_, idx) => {
                const col = idx % 7;
                const row = Math.floor(idx / 7);
                const active = [2, 3, 4, 11, 12, 18, 22, 23].includes(idx);
                const holiday = [6, 13, 20, 27].includes(idx);
                return (
                  <rect
                    key={idx}
                    x={12 + col * 33}
                    y={32 + row * 25}
                    width="27"
                    height="18"
                    fill={
                      active
                        ? "rgba(59,130,246,0.38)"
                        : holiday
                        ? "rgba(255,255,255,0.08)"
                        : "#12151E"
                    }
                    stroke={active ? "#60A5FA" : "rgba(255,255,255,0.06)"}
                  />
                );
              })}
            </g>

            {/* Bottom Power BI Trend Bar */}
            <g transform="translate(140, 204)">
              <rect x="0" y="0" width="392" height="64" fill="#09090C" stroke="rgba(255,255,255,0.08)" />
              <text x="12" y="18" fill="#71717A" fontSize="8" fontFamily="monospace">
                LEAVE BALANCE &amp; TRENDS (SQL SERVER → POWER BI)
              </text>
              <polyline
                points="14,50 64,40 114,45 164,28 214,34 264,22 314,30 374,18"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="1.8"
              />
            </g>

            {/* Right Approval Card */}
            <g transform="translate(408, 46)">
              <rect x="0" y="0" width="124" height="146" fill="#09090C" stroke="rgba(59,130,246,0.3)" />
              <text x="10" y="20" fill="#60A5FA" fontSize="8" fontFamily="monospace">
                WORKFLOW
              </text>
              <rect x="10" y="34" width="104" height="28" fill="#111622" />
              <text x="18" y="51" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
                EMP-042 · PAID
              </text>
              <rect x="10" y="72" width="104" height="22" fill="rgba(59,130,246,0.22)" stroke="#3B82F6" />
              <text x="32" y="86" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
                APPROVED
              </text>
              <rect x="10" y="104" width="104" height="28" fill="#11131A" />
              <text x="18" y="121" fill="#71717A" fontSize="8" fontFamily="monospace">
                SMTP + HUB SENT
              </text>
            </g>
          </g>
        </svg>
      );

    // 3. Smart Marina / BorneSimulator
    case "smart-marina-borne-simulator":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* Cloud Layer (Azure IoT Hub + Event Hubs + ASA) */}
          <g transform="translate(155, 28)">
            <rect
              x="0"
              y="0"
              width="330"
              height="68"
              rx="2"
              fill="#0C111B"
              stroke="rgba(59,130,246,0.45)"
            />
            <text x="16" y="22" fill="#60A5FA" fontSize="9.5" fontFamily="monospace">
              AZURE IOT HUB · EVENT HUBS · SERVICE BUS · ASA
            </text>
            {["Functions .NET 8", "Stream Analytics", "MySQL 8.4", "Blazor"].map(
              (chip, idx) => (
                <g key={chip} transform={`translate(${14 + idx * 77}, 34)`}>
                  <rect x="0" y="0" width="71" height="22" fill="#090B10" stroke="rgba(255,255,255,0.1)" />
                  <text x="6" y="14" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">
                    {chip}
                  </text>
                </g>
              )
            )}
          </g>

          {/* Bidirectional D2C / C2D Telemetry Arcs */}
          <path
            d="M 190 210 C 190 140, 240 128, 275 98"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.5"
          />
          <path
            d="M 450 210 C 450 140, 400 128, 365 98"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="366" y="150" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
            C2D: reduire-puissance
          </text>

          {/* Marina Water Horizon */}
          <line x1="40" y1="286" x2="600" y2="286" stroke="rgba(96,165,250,0.35)" strokeWidth="1" />
          <line x1="90" y1="302" x2="550" y2="302" stroke="rgba(59,130,246,0.16)" strokeWidth="1" />
          <line x1="145" y1="316" x2="495" y2="316" stroke="rgba(59,130,246,0.09)" strokeWidth="1" />

          {/* Station Pedestals: borne_1 & borne_2 */}
          {[
            { x: 145, name: "borne_1 // MOSQUITTO v5", sub: "Direct → Event Hubs" },
            { x: 405, name: "borne_2 // MQTT/TLS 8883", sub: "IoT Hub D2C + C2D" },
          ].map((b) => (
            <g key={b.name} transform={`translate(${b.x}, 198)`}>
              <rect
                x="28"
                y="0"
                width="34"
                height="88"
                rx="2"
                fill="#0F141F"
                stroke="#60A5FA"
                strokeWidth="1.2"
              />
              <rect x="35" y="12" width="20" height="14" fill="#3B82F6" fillOpacity="0.35" />
              <circle cx="45" cy="42" r="4" fill="#60A5FA" />
              <text x="-18" y="-12" fill="#E4E4E7" fontSize="9" fontFamily="monospace">
                {b.name}
              </text>
              <text x="-10" y="106" fill="#71717A" fontSize="8" fontFamily="monospace">
                {b.sub}
              </text>
            </g>
          ))}
        </svg>
      );

    // 4. Secure IoT Blockchain Temperature Monitoring
    case "secure-iot-blockchain-temperature-monitoring":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* Merkle Root Crown */}
          <g transform="translate(360, 42)">
            <circle cx="105" cy="14" r="10" fill="#0B1120" stroke="#60A5FA" strokeWidth="1.4" />
            <text x="124" y="18" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              MERKLE ROOT
            </text>
            <line x1="105" y1="24" x2="60" y2="62" stroke="rgba(96,165,250,0.45)" />
            <line x1="105" y1="24" x2="150" y2="62" stroke="rgba(96,165,250,0.45)" />
            <circle cx="60" cy="66" r="6" fill="#090D16" stroke="#3B82F6" />
            <circle cx="150" cy="66" r="6" fill="#090D16" stroke="#3B82F6" />
          </g>

          {/* ESP32 Sensor + Temperature Waveform */}
          <g transform="translate(46, 86)">
            <rect
              x="0"
              y="0"
              width="148"
              height="168"
              rx="2"
              fill="#0C0F17"
              stroke="rgba(255,255,255,0.14)"
            />
            <text x="12" y="22" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              ESP32 + DHT22
            </text>
            <text x="12" y="48" fill="#F4F4F5" fontSize="22" fontFamily="monospace">
              24.6°C
            </text>
            <polyline
              points="12,96 34,88 56,92 78,76 100,82 122,70 136,74"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.7"
            />
            <rect x="12" y="114" width="124" height="38" fill="#09090C" stroke="rgba(59,130,246,0.35)" />
            <text x="18" y="130" fill="#93C5FD" fontSize="8" fontFamily="monospace">
              HMAC-SHA256
            </text>
            <text x="18" y="143" fill="#71717A" fontSize="7.5" fontFamily="monospace">
              SEQ MONOTONIC GUARD
            </text>
          </g>

          {/* Stream Bridge */}
          <line x1="194" y1="170" x2="256" y2="170" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Chained Proof-of-Work Blocks */}
          {[0, 1, 2].map((b) => (
            <g key={b} transform={`translate(${258 + b * 114}, 136)`}>
              <rect
                x="0"
                y="0"
                width="94"
                height="94"
                rx="2"
                fill="#0D121D"
                stroke={b === 2 ? "#60A5FA" : "rgba(255,255,255,0.16)"}
                strokeWidth="1.2"
              />
              <text x="10" y="20" fill="#60A5FA" fontSize="9" fontFamily="monospace">
                BLK #{b + 1}
              </text>
              <text x="10" y="40" fill="#D4D4D8" fontSize="8" fontFamily="monospace">
                000a8f{b}c...
              </text>
              <text x="10" y="56" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                PoW + SQLite
              </text>
              <rect x="10" y="68" width="74" height="14" fill="rgba(59,130,246,0.16)" />
              <text x="16" y="78" fill="#93C5FD" fontSize="7.5" fontFamily="monospace">
                VERIFIED
              </text>
              {b < 2 && (
                <line x1="94" y1="47" x2="114" y2="47" stroke="#60A5FA" strokeWidth="1.4" />
              )}
            </g>
          ))}
        </svg>
      );

    // 5. EV Charging Stations Analytics
    case "ev-charging-stations-analytics":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* PCA / K-Means Cluster Constellation */}
          <g transform="translate(46, 42)">
            <rect x="0" y="0" width="310" height="268" fill="#0A0D13" stroke="rgba(255,255,255,0.12)" />
            <text x="14" y="22" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              PCA + K-MEANS (k=4) // 1,400 SESSIONS
            </text>
            <line x1="20" y1="145" x2="290" y2="145" stroke="rgba(255,255,255,0.08)" />
            <line x1="155" y1="36" x2="155" y2="252" stroke="rgba(255,255,255,0.08)" />
            {/* 4 Cluster Clouds */}
            {[
              { cx: 88, cy: 96, r: 34, c: "#60A5FA" },
              { cx: 220, cy: 92, r: 30, c: "#3B82F6" },
              { cx: 105, cy: 198, r: 28, c: "#93C5FD" },
              { cx: 228, cy: 196, r: 36, c: "#E4E4E7" },
            ].map((cl, idx) => (
              <g key={idx}>
                <circle
                  cx={cl.cx}
                  cy={cl.cy}
                  r={cl.r}
                  fill={cl.c}
                  fillOpacity="0.08"
                  stroke={cl.c}
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                />
                <circle cx={cl.cx - 8} cy={cl.cy - 6} r="3" fill={cl.c} />
                <circle cx={cl.cx + 10} cy={cl.cy + 4} r="2.5" fill={cl.c} />
                <circle cx={cl.cx - 2} cy={cl.cy + 12} r="2.5" fill={cl.c} />
                <circle cx={cl.cx + 6} cy={cl.cy - 10} r="2" fill={cl.c} />
              </g>
            ))}
          </g>

          {/* Right ML Metrics & Physics Cleaning Card */}
          <g transform="translate(376, 42)">
            <rect x="0" y="0" width="218" height="126" fill="#0B0F18" stroke="rgba(59,130,246,0.4)" />
            <text x="14" y="22" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              RANDOM FOREST DIAGNOSTICS
            </text>
            <text x="14" y="62" fill="#F4F4F5" fontSize="30" fontFamily="monospace">
              94.0%
            </text>
            <text x="14" y="84" fill="#93C5FD" fontSize="9.5" fontFamily="monospace">
              HELD-OUT ACCURACY · F1 0.923
            </text>
            <text x="14" y="108" fill="#71717A" fontSize="8" fontFamily="monospace">
              WEAR REGRESSION R² = 0.861
            </text>
          </g>

          <g transform="translate(376, 184)">
            <rect x="0" y="0" width="218" height="126" fill="#0A0D13" stroke="rgba(255,255,255,0.12)" />
            <text x="14" y="22" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
              SITE EXPOSURE &amp; JOULE HEATING
            </text>
            {[
              { label: "DC_Ultra", w: 148 },
              { label: "DC_Rapide", w: 112 },
              { label: "AC_Rapide", w: 72 },
              { label: "AC_Lente", w: 46 },
            ].map((bar, i) => (
              <g key={bar.label} transform={`translate(14, ${38 + i * 20})`}>
                <text x="0" y="10" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                  {bar.label}
                </text>
                <rect x="58" y="3" width={bar.w * 0.85} height="8" fill="#3B82F6" fillOpacity={1 - i * 0.18} />
              </g>
            ))}
          </g>
        </svg>
      );

    // 6. E-Learning Platform
    case "elearning-platform":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <g transform="translate(56, 44)">
            <rect x="0" y="0" width="528" height="270" rx="2" fill="#0B0D13" stroke="rgba(255,255,255,0.14)" />
            <rect x="0" y="0" width="528" height="30" fill="#121622" />
            <text x="16" y="19" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              SPRING BOOT 2.7 · JAVA 17 · HTTPONLY JWT
            </text>
            <text x="412" y="19" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
              MYSQL // 50MB UPLOAD
            </text>

            {/* 3 Role Cards */}
            {["ROLE_STUDENT", "ROLE_TEACHER", "ROLE_ADMIN"].map((role, idx) => (
              <g key={role} transform={`translate(${18 + idx * 170}, 48)`}>
                <rect x="0" y="0" width="154" height="72" fill="#090A0F" stroke="rgba(59,130,246,0.32)" />
                <text x="12" y="22" fill="#60A5FA" fontSize="8.5" fontFamily="monospace">
                  {role}
                </text>
                <rect x="12" y="34" width="96" height="6" fill="rgba(255,255,255,0.15)" />
                <rect x="12" y="46" width="124" height="6" fill="rgba(255,255,255,0.08)" />
              </g>
            ))}

            {/* Course -> Lesson -> Document Pipeline */}
            <g transform="translate(18, 138)">
              <rect x="0" y="0" width="492" height="112" fill="#090A0F" stroke="rgba(255,255,255,0.08)" />
              <text x="14" y="22" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
                COURSE → LESSON SCHEDULING → MULTIPART DOCUMENT BLOB
              </text>
              {[
                { label: "Categories", x: 18 },
                { label: "Courses", x: 140 },
                { label: "Video Lessons", x: 262 },
                { label: "Documents (@Lob)", x: 384 },
              ].map((step, i) => (
                <g key={step.label} transform={`translate(${step.x}, 42)`}>
                  <rect x="0" y="0" width="94" height="48" fill="#111521" stroke="#3B82F6" strokeOpacity="0.45" />
                  <text x="8" y="27" fill="#E4E4E7" fontSize="8" fontFamily="monospace">
                    {step.label}
                  </text>
                  {i < 3 && (
                    <line x1="94" y1="24" x2="122" y2="24" stroke="#60A5FA" strokeWidth="1.3" />
                  )}
                </g>
              ))}
            </g>
          </g>
        </svg>
      );

    // 7. Smart Greenhouse IoT Analytics
    case "smart-greenhouse-iot-analytics":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* Isometric Greenhouse Wireframe */}
          <g transform="translate(60, 56)">
            <polygon
              points="130,10 250,65 250,185 130,240 10,185 10,65"
              fill="#0A1019"
              stroke="rgba(96,165,250,0.45)"
              strokeWidth="1.3"
            />
            <polyline points="10,65 130,120 250,65" fill="none" stroke="rgba(255,255,255,0.18)" />
            <line x1="130" y1="120" x2="130" y2="240" stroke="rgba(255,255,255,0.16)" />
            <line x1="130" y1="10" x2="130" y2="120" stroke="rgba(59,130,246,0.35)" strokeDasharray="3 3" />
            {/* Sensor Nodes */}
            {[
              { x: 75, y: 125, t: "TEMP" },
              { x: 185, y: 125, t: "CO₂" },
              { x: 75, y: 175, t: "LUX" },
              { x: 185, y: 175, t: "SOIL pH" },
            ].map((n) => (
              <g key={n.t} transform={`translate(${n.x}, ${n.y})`}>
                <circle cx="0" cy="0" r="4" fill="#60A5FA" />
                <text x="8" y="3" fill="#D4D4D8" fontSize="8" fontFamily="monospace">
                  {n.t}
                </text>
              </g>
            ))}
          </g>

          {/* PCA Correlation Circle + Random Forest Panel */}
          <g transform="translate(360, 52)">
            <rect x="0" y="0" width="228" height="254" fill="#0B0E15" stroke="rgba(255,255,255,0.13)" />
            <text x="14" y="22" fill="#60A5FA" fontSize="8.5" fontFamily="monospace">
              PCA + RANDOM FOREST (R)
            </text>
            <circle cx="114" cy="110" r="56" fill="none" stroke="rgba(255,255,255,0.18)" />
            <line x1="58" y1="110" x2="170" y2="110" stroke="rgba(255,255,255,0.1)" />
            <line x1="114" y1="54" x2="114" y2="166" stroke="rgba(255,255,255,0.1)" />
            <line x1="114" y1="110" x2="156" y2="76" stroke="#60A5FA" strokeWidth="1.5" />
            <line x1="114" y1="110" x2="72" y2="88" stroke="#3B82F6" strokeWidth="1.5" />
            <line x1="114" y1="110" x2="146" y2="142" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="16" y="206" fill="#F4F4F5" fontSize="22" fontFamily="monospace">
              81.4%
            </text>
            <text x="16" y="226" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
              FAULT CLASSIFICATION (35/43)
            </text>
          </g>
        </svg>
      );

    // 8. RFID Factory Traceability System
    case "rfid-factory-traceability-system":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* Conveyor & Dual Stations */}
          <line x1="50" y1="180" x2="400" y2="180" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          {[
            { y: 74, title: "GOOD_STATION", sub: "ESP32 + PN532", accent: "#60A5FA" },
            { y: 204, title: "BAD_STATION", sub: "ESP32 + PN532", accent: "#94A3B8" },
          ].map((st) => (
            <g key={st.title} transform={`translate(76, ${st.y})`}>
              <rect x="0" y="0" width="190" height="82" fill="#0B0F17" stroke={st.accent} strokeOpacity="0.45" />
              <text x="14" y="24" fill={st.accent} fontSize="9.5" fontFamily="monospace">
                {st.title}
              </text>
              <text x="14" y="42" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
                {st.sub}
              </text>
              <text x="14" y="64" fill="#D4D4D8" fontSize="8" fontFamily="monospace">
                UID_04A1B2C3 → WIFI
              </text>
              {/* RF Arcs */}
              <path d="M 156 30 A 16 16 0 0 1 156 54" fill="none" stroke={st.accent} strokeWidth="1.4" />
              <path d="M 164 24 A 24 24 0 0 1 164 60" fill="none" stroke={st.accent} strokeOpacity="0.5" strokeWidth="1.2" />
            </g>
          ))}

          {/* Firebase Realtime DB Node */}
          <path d="M 266 115 L 368 168" stroke="#60A5FA" strokeWidth="1.4" />
          <path d="M 266 245 L 368 192" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 4" />

          <g transform="translate(368, 92)">
            <rect x="0" y="0" width="218" height="176" fill="#0B0E15" stroke="rgba(59,130,246,0.45)" />
            <text x="14" y="24" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              FIREBASE REALTIME DB
            </text>
            <rect x="14" y="44" width="190" height="44" fill="#090B10" stroke="rgba(96,165,250,0.3)" />
            <text x="22" y="63" fill="#E4E4E7" fontSize="9" fontFamily="monospace">
              STATUS: GOOD / BAD
            </text>
            <text x="22" y="78" fill="#71717A" fontSize="8" fontFamily="monospace">
              LIVE PRODUCTION COUNTERS
            </text>
            <rect x="14" y="102" width="190" height="54" fill="#090B10" stroke="rgba(255,255,255,0.08)" />
            <text x="22" y="122" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
              UID TRACEABILITY LOOKUP
            </text>
            <text x="22" y="139" fill="#71717A" fontSize="8" fontFamily="monospace">
              HTML / CSS / JS DASHBOARD
            </text>
          </g>
        </svg>
      );

    // 9. IoT Consumption Monitoring System
    case "iot-consumption-monitoring-system":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <g transform="translate(56, 62)">
            <rect x="0" y="0" width="160" height="236" fill="#0B0E15" stroke="rgba(255,255,255,0.14)" />
            <text x="14" y="26" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              ESP32 / WOKWI
            </text>
            <rect x="14" y="46" width="132" height="68" fill="#090B10" stroke="rgba(59,130,246,0.35)" />
            <text x="22" y="68" fill="#93C5FD" fontSize="9" fontFamily="monospace">
              EAU (SIMULATED)
            </text>
            <path d="M 22 96 Q 50 78, 78 96 T 134 96" fill="none" stroke="#60A5FA" strokeWidth="1.6" />
            <rect x="14" y="128" width="132" height="68" fill="#090B10" stroke="rgba(255,255,255,0.1)" />
            <text x="22" y="150" fill="#E4E4E7" fontSize="9" fontFamily="monospace">
              ELECTRICITE
            </text>
            <polyline points="22,178 44,162 66,182 88,160 110,180 134,168" fill="none" stroke="#3B82F6" strokeWidth="1.6" />
            <text x="14" y="218" fill="#71717A" fontSize="8" fontFamily="monospace">
              HTTP POST OVER WIFI
            </text>
          </g>

          <line x1="216" y1="180" x2="270" y2="180" stroke="#60A5FA" strokeWidth="1.5" />

          <g transform="translate(270, 62)">
            <rect x="0" y="0" width="314" height="236" fill="#0B0E15" stroke="rgba(255,255,255,0.14)" />
            <text x="16" y="26" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              NODE.JS + EXPRESS // ICAPTEUR
            </text>
            <rect x="16" y="46" width="282" height="52" fill="#090B10" stroke="rgba(255,255,255,0.08)" />
            <text x="26" y="68" fill="#E4E4E7" fontSize="9" fontFamily="monospace">
              GET /consommation/latest
            </text>
            <text x="26" y="84" fill="#71717A" fontSize="8" fontFamily="monospace">
              GereConsommation · CapteurEau · CapteurElectricite
            </text>
            <rect x="16" y="114" width="282" height="102" fill="#090B10" stroke="rgba(59,130,246,0.3)" />
            <text x="26" y="136" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
              VERIFICATION PYRAMID
            </text>
            <text x="26" y="158" fill="#D4D4D8" fontSize="8.5" fontFamily="monospace">
              ✓ Jest Backend Unit Tests
            </text>
            <text x="26" y="178" fill="#D4D4D8" fontSize="8.5" fontFamily="monospace">
              ✓ ESP32 Embedded Logic (5 cases)
            </text>
            <text x="26" y="198" fill="#D4D4D8" fontSize="8.5" fontFamily="monospace">
              ✓ Selenium WebDriver (Edge E2E)
            </text>
          </g>
        </svg>
      );

    // 10. Semantic Web Medical Diagnosis Expert System
    case "semantic-web-medical-diagnosis":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          {/* Ontology Graph */}
          <line x1="170" y1="180" x2="310" y2="95" stroke="rgba(96,165,250,0.5)" strokeWidth="1.3" />
          <line x1="170" y1="180" x2="310" y2="180" stroke="rgba(255,255,255,0.2)" strokeWidth="1.3" />
          <line x1="170" y1="180" x2="310" y2="265" stroke="rgba(96,165,250,0.5)" strokeWidth="1.3" />
          <line x1="310" y1="95" x2="480" y2="180" stroke="#3B82F6" strokeWidth="1.4" />
          <line x1="310" y1="180" x2="480" y2="180" stroke="#60A5FA" strokeWidth="1.4" />
          <line x1="310" y1="265" x2="480" y2="180" stroke="#3B82F6" strokeWidth="1.4" />

          {[
            { x: 170, y: 180, label: "CasClinique", sub: ":D1 :D2 :D3" },
            { x: 310, y: 95, label: "Symptome", sub: "owl:disjointWith" },
            { x: 310, y: 180, label: "ExamenMedical", sub: "CRP ≥ 50.0 mg/L" },
            { x: 310, y: 265, label: "ResultatExamen", sub: "Functional Prop" },
            { x: 480, y: 180, label: "Diagnostic", sub: "HermiT Inferred" },
          ].map((node, idx) => (
            <g key={node.label} transform={`translate(${node.x}, ${node.y})`}>
              <rect
                x="-64"
                y="-26"
                width="128"
                height="52"
                rx="2"
                fill="#0B0F18"
                stroke={idx === 4 ? "#60A5FA" : "rgba(255,255,255,0.18)"}
                strokeWidth="1.2"
              />
              <text x="0" y="-4" textAnchor="middle" fill="#F4F4F5" fontSize="9.5" fontFamily="monospace">
                {node.label}
              </text>
              <text x="0" y="13" textAnchor="middle" fill="#60A5FA" fontSize="8" fontFamily="monospace">
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      );

    // 11. ProjectCloud (.NET 8 Azure CI/CD)
    case "project-cloud-azure-webapp":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <g transform="translate(46, 98)">
            {[
              { title: ".NET 8 APP", sub: "Razor Pages + EF Core", x: 0 },
              { title: "GITHUB ACTIONS", sub: "Build & OIDC Token", x: 192 },
              { title: "AZURE WEB APP", sub: "CloudProject // Prod", x: 384 },
            ].map((stage, i) => (
              <g key={stage.title} transform={`translate(${stage.x}, 0)`}>
                <rect
                  x="0"
                  y="0"
                  width="164"
                  height="154"
                  rx="2"
                  fill="#0B0E15"
                  stroke={i === 2 ? "#60A5FA" : "rgba(255,255,255,0.14)"}
                />
                <text x="14" y="28" fill="#60A5FA" fontSize="9" fontFamily="monospace">
                  {`0${i + 1} // PIPELINE`}
                </text>
                <text x="14" y="56" fill="#F4F4F5" fontSize="13" fontFamily="monospace">
                  {stage.title}
                </text>
                <text x="14" y="78" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace">
                  {stage.sub}
                </text>
                <rect x="14" y="114" width="136" height="22" fill="#090B10" stroke="rgba(59,130,246,0.3)" />
                <text x="22" y="128" fill="#93C5FD" fontSize="8" fontFamily="monospace">
                  {i === 0 ? "Products.cshtml" : i === 1 ? "azure/login@v2" : "webapps-deploy@v3"}
                </text>
                {i < 2 && (
                  <line x1="164" y1="77" x2="192" y2="77" stroke="#60A5FA" strokeWidth="1.5" />
                )}
              </g>
            ))}
          </g>
        </svg>
      );

    // 12. Fruits & Vegetables Sale App
    case "fruits-and-veg-sale-app":
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <g transform="translate(46, 40)">
            <rect x="0" y="0" width="548" height="278" fill="#0B0D13" stroke="rgba(255,255,255,0.14)" />
            <rect x="0" y="0" width="548" height="30" fill="#121622" />
            <text x="16" y="19" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              FRUITS &amp; VEG MARKETPLACE // REACT 18 + NESTJS 9 + POSTGRESQL
            </text>

            {/* Storefront Produce Catalog */}
            {[
              { name: "CAT // FRUITS", sub: "In-Stock > 0", x: 16 },
              { name: "CAT // LEGUMES", sub: "TypeORM Paginate", x: 146 },
              { name: "PRODUCER ADMIN", sub: "Inline CRUD", x: 276 },
            ].map((card, c) => (
              <g key={card.name} transform={`translate(${card.x}, 46)`}>
                <rect
                  x="0"
                  y="0"
                  width="118"
                  height="146"
                  fill="#090A0F"
                  stroke={c === 2 ? "#3B82F6" : "rgba(255,255,255,0.1)"}
                />
                <circle cx="59" cy="48" r="22" fill="rgba(59,130,246,0.14)" stroke="#60A5FA" strokeOpacity="0.55" />
                <text x="12" y="96" fill="#E4E4E7" fontSize="8" fontFamily="monospace">
                  {card.name}
                </text>
                <text x="12" y="114" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                  {card.sub}
                </text>
                <rect x="12" y="126" width="94" height="8" fill="rgba(59,130,246,0.22)" />
              </g>
            ))}

            {/* Right Regional Order Pipeline */}
            <g transform="translate(408, 46)">
              <rect x="0" y="0" width="124" height="146" fill="#090A0F" stroke="rgba(59,130,246,0.35)" />
              <text x="10" y="20" fill="#60A5FA" fontSize="8" fontFamily="monospace">
                NESTJS :4000 /api
              </text>
              {["/api/product", "/api/categorie", "/api/order", "/api/region / city"].map(
                (ep, i) => (
                  <g key={ep} transform={`translate(10, ${32 + i * 26})`}>
                    <rect x="0" y="0" width="104" height="19" fill="#111521" />
                    <text x="7" y="13" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">
                      {ep}
                    </text>
                  </g>
                )
              )}
            </g>

            {/* Bottom Architecture Bar */}
            <rect x="16" y="208" width="516" height="52" fill="#090A0F" stroke="rgba(255,255,255,0.08)" />
            <text x="28" y="229" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">
              POSTGRESQL (TYPEORM 0.3) · PRODUCT · CATEGORIE · ORDER · REGION · CITY · ADS
            </text>
            <text x="28" y="246" fill="#71717A" fontSize="8" fontFamily="monospace">
              PRODUCERINTERFACE (/productinterface) · AXIOS + TAILWIND CSS
            </text>
          </g>
        </svg>
      );

    // 13. ZKC Media Social & Chat Platform (NetflixCloning Repo)
    default:
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <g transform="translate(46, 40)">
            <rect x="0" y="0" width="548" height="278" fill="#0B0D13" stroke="rgba(255,255,255,0.14)" />
            <rect x="0" y="0" width="548" height="30" fill="#121622" />
            <text x="16" y="19" fill="#60A5FA" fontSize="9" fontFamily="monospace">
              ZKC MEDIA (NETFLIXCLONING REPO) // MERN + REDUX + SOCKET.IO
            </text>

            {/* Left Profile & Follow Graph */}
            <g transform="translate(16, 44)">
              <rect x="0" y="0" width="136" height="218" fill="#090A0F" stroke="rgba(255,255,255,0.09)" />
              <circle cx="68" cy="42" r="18" fill="rgba(59,130,246,0.18)" stroke="#60A5FA" />
              <text x="68" y="78" textAnchor="middle" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
                PROFILE &amp; BIO
              </text>
              <rect x="14" y="94" width="108" height="24" fill="#111622" stroke="rgba(59,130,246,0.35)" />
              <text x="24" y="109" fill="#93C5FD" fontSize="8" fontFamily="monospace">
                FOLLOW / UNFOLLOW
              </text>
              <text x="14" y="144" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                JWT 1H + BCRYPT
              </text>
              <text x="14" y="162" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                REDUX PERSIST
              </text>
            </g>

            {/* Center Timeline Feed ($lookup Aggregation) */}
            <g transform="translate(166, 44)">
              <rect x="0" y="0" width="204" height="218" fill="#090A0F" stroke="rgba(255,255,255,0.09)" />
              <text x="12" y="20" fill="#60A5FA" fontSize="8.5" fontFamily="monospace">
                TIMELINE FEED ($lookup)
              </text>
              {[0, 1].map((p) => (
                <g key={p} transform={`translate(12, ${34 + p * 88})`}>
                  <rect x="0" y="0" width="180" height="76" fill="#11141E" stroke="rgba(255,255,255,0.07)" />
                  <rect x="10" y="12" width="110" height="7" fill="rgba(255,255,255,0.18)" />
                  <rect x="10" y="26" width="154" height="24" fill="#090A0F" />
                  <text x="10" y="66" fill="#60A5FA" fontSize="7.5" fontFamily="monospace">
                    ♥ LIKE / POSTS MODEL
                  </text>
                </g>
              ))}
            </g>

            {/* Right Real-Time Chat + Socket.io */}
            <g transform="translate(384, 44)">
              <rect x="0" y="0" width="148" height="218" fill="#090A0F" stroke="rgba(59,130,246,0.4)" />
              <text x="12" y="20" fill="#60A5FA" fontSize="8.5" fontFamily="monospace">
                REAL-TIME CHAT
              </text>
              <circle cx="132" cy="17" r="3" fill="#60A5FA" />
              <rect x="12" y="36" width="104" height="26" fill="#111622" />
              <rect x="32" y="72" width="104" height="26" fill="rgba(59,130,246,0.2)" stroke="#3B82F6" />
              <rect x="12" y="108" width="104" height="26" fill="#111622" />
              <text x="12" y="166" fill="#93C5FD" fontSize="7.5" fontFamily="monospace">
                SOCKET.IO (:8800)
              </text>
              <text x="12" y="182" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                MONGODB + MONGOOSE 7
              </text>
              <text x="12" y="198" fill="#71717A" fontSize="7.5" fontFamily="monospace">
                CHAT &amp; MESSAGE API
              </text>
            </g>
          </g>
        </svg>
      );
  }
}
