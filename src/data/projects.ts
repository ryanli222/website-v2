export type ArchitectureDiagramData = {
  groups: {
    id: string;
    label: string;
    nodes: { id: string; label: string }[];
    cols?: number;
  }[];
  edges: {
    from: string;
    to: string;
    dashed?: boolean;
    label?: string;
  }[];
};

export interface ProjectVideo {
  src: string;
  poster: string;
  label: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
}
export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  team?: { name: string; href?: string }[];
  stack: string[];
  links?: { label: string; href: string; icon?: "github" | "external" }[];
  image?: string;
  imageStyle?: "contain" | "bottom" | "overflow" | "full";
  imageDetailFit?: "cover" | "contain";
  imageFull?: boolean;
  sections: {
    id: string;
    title: string;
    content: string;
    image?: string | string[];
    video?: ProjectVideo;
    architecture?: ArchitectureDiagramData;
    nodeDetails?: Record<string, { title: string; body: string }>;
  }[];
}

const projectCatalog: Project[] = [
  {
    slug: "scroll-wizard",
    title: "Scroll Wizard",
    subtitle: "Agent Skill + CLI for Scroll-Scrub Websites",
    date: "2026",
    image: "/projects/scroll-wizard/kynexa-card.png",
    imageStyle: "bottom",
    imageFull: true,
    stack: [
      "Node.js",
      "JavaScript",
      "Playwright",
      "ffmpeg",
      "HTML Canvas",
      "Lenis",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ryanli222/scroll-wizard",
        icon: "github",
      },
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Scroll Wizard is a cross-harness agent skill and standalone CLI that turns a short creative brief plus source video or keyframes into a deployable scroll-scrub website. I built it to make cinematic, scroll-driven storytelling repeatable: instead of hand-wiring every timeline, the workflow captures the story, visual direction, timing, overlays, and media budget as reviewable project files before generating the site.",
      },
      {
        id: "how-it-works",
        title: "How It Works",
        content:
          "Each project moves through explicit approval gates for the brief, storyboard, motion plan, stills, video, extraction, theme, and final preview. Scroll Wizard validates the source media, plans multi-clip motion when a provider has duration limits, stitches approved clips, extracts an optimized frame sequence, and scaffolds a static site from a structured values file. The result stays reproducible: design changes go back through the configuration and scaffold rather than becoming one-off edits inside generated files.",
      },
      {
        id: "kynexa-demo",
        title: "KYNEXA Demo",
        content:
          "KYNEXA is a generated example for a fictional robotic motion-systems company. The experience follows one continuous journey through a dark test facility, moving from individual motors, transmissions, sensing, and control to complete humanoid and quadruped systems. The recording below was captured from the generated local site with headless Chromium; every scene is driven by scroll position and reverses naturally when the visitor scrolls back.",
        video: {
          src: "/projects/scroll-wizard/kynexa-demo.mp4",
          poster: "/projects/scroll-wizard/kynexa-poster.webp",
          label: "KYNEXA robotics website generated with Scroll Wizard, shown from its opening facility scene through the final robot reveal",
          autoPlay: true,
          loop: true,
          muted: true,
          controls: true,
        },
      },
      {
        id: "design-controls",
        title: "Design Controls",
        content:
          "The generator separates story decisions from rendering details. Direction presets define typography, color, scrim strength, chrome, easing, and reveal travel; overlay variants control whether a beat behaves like a hero, metric, caption, or other narrative moment. Per-beat timing supports readable spans and deliberate holds, while section definitions let the cinematic sequence hand off to conventional content without breaking the page rhythm. Reduced-motion behavior and responsive overlay geometry are part of the generated runtime rather than cleanup work added at the end.",
      },
      {
        id: "technical-implementation",
        title: "Technical Implementation",
        content:
          "The package runs on Node.js and uses ffprobe and ffmpeg for media validation, frame extraction, clip stitching, poster generation, and payload reporting. Generated sites are static HTML, CSS, JSON, and JavaScript. A canvas-based scrub engine maps page progress to the frame sequence, while Lenis provides an optional smooth-scroll layer and the interaction runtime handles navigation, hotspots, galleries, pickers, and calls to action. Unit, integration, and Playwright browser suites protect the CLI contracts and the generated experience.",
        architecture: {
          groups: [
            {
              id: "INPUTS",
              label: "creative inputs",
              cols: 2,
              nodes: [
                { id: "BRIEF", label: "brief +\napprovals" },
                { id: "MEDIA", label: "video or\nkeyframes" },
              ],
            },
            {
              id: "PIPELINE",
              label: "generation pipeline",
              cols: 2,
              nodes: [
                { id: "PLAN", label: "motion\nplan" },
                { id: "VALIDATE", label: "validate +\nstitch" },
                { id: "EXTRACT", label: "frame\nextraction" },
                { id: "SCAFFOLD", label: "site\nscaffold" },
              ],
            },
            {
              id: "RUNTIME",
              label: "browser runtime",
              cols: 2,
              nodes: [
                { id: "CONFIG", label: "config +\noverlays" },
                { id: "SCRUB", label: "canvas scrub\nengine" },
              ],
            },
            {
              id: "OUTPUT",
              label: "output",
              cols: 1,
              nodes: [{ id: "SITE", label: "static deployable\nsite" }],
            },
          ],
          edges: [
            { from: "BRIEF", to: "PLAN" },
            { from: "MEDIA", to: "PLAN" },
            { from: "PLAN", to: "VALIDATE" },
            { from: "VALIDATE", to: "EXTRACT" },
            { from: "EXTRACT", to: "SCAFFOLD" },
            { from: "SCAFFOLD", to: "CONFIG" },
            { from: "CONFIG", to: "SCRUB" },
            { from: "SCRUB", to: "SITE" },
          ],
        },
        nodeDetails: {
          BRIEF: {
            title: "Brief + approvals",
            body: "The project brief, storyboard, visual direction, and approval receipts define what is being made before media or runtime work begins.",
          },
          MEDIA: {
            title: "Video or keyframes",
            body: "Scroll Wizard accepts source video directly or an approved keyframe sequence that can be turned into provider-sized motion clips.",
          },
          PLAN: {
            title: "Motion plan",
            body: "Beat timing and provider duration limits are converted into deterministic clip boundaries with continuity instructions between every segment.",
          },
          VALIDATE: {
            title: "Validate + stitch",
            body: "ffprobe checks the incoming media, while ffmpeg joins approved clips and confirms the finished video is decodable and within the intended format.",
          },
          EXTRACT: {
            title: "Frame extraction",
            body: "The source is sampled into an optimized WebP sequence with explicit dimensions, quality, frame count, and payload reporting.",
          },
          SCAFFOLD: {
            title: "Site scaffold",
            body: "The CLI assembles the static template only after final media paths and the approved values file are ready.",
          },
          CONFIG: {
            title: "Config + overlays",
            body: "Structured configuration defines brand tokens, sections, narrative beats, overlay variants, holds, links, and responsive behavior.",
          },
          SCRUB: {
            title: "Canvas scrub engine",
            body: "The browser runtime maps scroll progress to frame playback, smooths movement, manages holds, and keeps reverse scrolling deterministic.",
          },
          SITE: {
            title: "Static deployable site",
            body: "The output is portable HTML, CSS, JSON, JavaScript, and optimized media that can be hosted without an application server.",
          },
        },
      },
      {
        id: "outcome",
        title: "Outcome",
        content:
          "Scroll Wizard turned a fragile one-page visual effect into a reusable production workflow. The same tool can support product-focused and full-3D directions, preserve a clear record of creative approvals, and produce a portable site that can be served from any static host. KYNEXA shows the full path working together: authored beats, generated motion, optimized media, responsive copy, reversible scrolling, and a browser-ready final experience.",
      },
    ],
  },
  {
    slug: "autonomous-wheelchair",
    title: "Omni-Assist",
    subtitle: "Autonomous Wheelchair Attachment — yHack 1st Place, Hardware + Viam Tracks",
    date: "2026",
    image: "/chair.png",
    imageStyle: "bottom",
    imageDetailFit: "contain",
    stack: [
      "Python",
      "OpenCV",
      "YOLOv8",
      "Arduino C++",
      "STL-19P LiDAR",
      "IMU",
      "SO-101 Arm",
      "ElevenLabs Voice",
      "Anthropic LLM",
      "A* + DWA",
      "Viam",
    ],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Omni-Assist is a voice-controlled autonomous navigation attachment that bolts onto any standard wheelchair, with an SO-101 robot arm for reaching and grabbing. The user speaks (\"take me to the door\"), the request is resolved to a navigation target — in under 500 ms for cached waypoints, with an LLM fallback for anything new — and an A* planner with DWA + potential-field local control drives the chair there on four mecanum wheels while a 4-layer spatial memory learns the space across trips. Engineered in under 24 hours at yHack (700+ participants) and awarded 1st place in both the Hardware and Viam tracks.",
      },
      {
        id: "how-it-works",
        title: "How It Works",
        content:
          "The system runs as three concurrent loops on a laptop tethered to an Arduino Mega over USB serial.\n\nThe voice loop captures speech through ElevenLabs STT (with Whisper as a fallback) and turns it into a navigation target. Requested objects (\"the table\", \"the window\") are matched with YOLOv8 against an ORB landmark map on a 5 cm grid, so a cached waypoint resolves in under 500 ms; anything the map doesn't know falls back to an Anthropic LLM that returns a structured goto command, and responses are spoken back through ElevenLabs TTS. The planning loop replans at 10–20 Hz: it runs A* over a blended costmap pulled from a 4-layer spatial memory (static occupancy from LiDAR raycasting, the ORB-feature landmark database, dynamic obstacle priors learned across trips, and a learned traversal cost map), then feeds the global path through a DWA + potential-field local planner and a jerk-limited velocity smoother. The motor loop on the Mega runs a 100 Hz encoder PID loop: it takes vx/vy/ω velocity commands as line-delimited JSON over serial at 115200 baud, applies mecanum inverse kinematics (FL = vx − vy − ω, etc.), and outputs PWM through four IBT-2 H-bridge drivers. Camera, LiDAR, IMU, planning, and motor control are all integrated on real hardware, with sub-100 ms scan-to-motor latency end to end.\n\nThe attachment clamps onto the wheelchair frame and connects to the wheels through a friction-drive mechanism, so the chair can still be used manually at any time.",
        image: ["/lidar.png", "/viam.png"],
        architecture: {
          groups: [
            {
              id: "VOICE",
              label: "voice command",
              cols: 3,
              nodes: [
                { id: "MIC", label: "microphone" },
                { id: "STT", label: "ElevenLabs\nSTT" },
                { id: "LLM", label: "Anthropic\nLLM" },
              ],
            },
            {
              id: "SENSORS",
              label: "sensors",
              cols: 3,
              nodes: [
                { id: "LIDAR", label: "STL-19P LiDAR\n2D, 10 Hz" },
                { id: "CAMS", label: "Webcam\n+ YOLOv8" },
                { id: "IMU", label: "IMU" },
              ],
            },
            {
              id: "LAPTOP",
              label: "laptop · Python",
              cols: 4,
              nodes: [
                { id: "MEM", label: "Spatial memory\n4 layers" },
                { id: "ASTAR", label: "A* global\nplanner" },
                { id: "DWA", label: "DWA + PF\nlocal" },
                { id: "SMOOTH", label: "Velocity\nsmoother" },
              ],
            },
            {
              id: "DRIVE",
              label: "drive · Arduino Mega @ 100 Hz",
              cols: 3,
              nodes: [
                { id: "ARD", label: "Mega\nMecanum IK" },
                { id: "VNH", label: "4× IBT-2\nH-bridges" },
                { id: "WHEELS", label: "Mecanum\nwheels" },
              ],
            },
          ],
          edges: [
            { from: "MIC", to: "STT" },
            { from: "STT", to: "LLM" },
            { from: "LLM", to: "ASTAR", label: "goto x,y" },
            { from: "LIDAR", to: "MEM" },
            { from: "LIDAR", to: "DWA", dashed: true, label: "hard-stop" },
            { from: "CAMS", to: "MEM" },
            { from: "IMU", to: "MEM", label: "pose" },
            { from: "MEM", to: "ASTAR", label: "costmap" },
            { from: "ASTAR", to: "DWA" },
            { from: "DWA", to: "SMOOTH" },
            { from: "SMOOTH", to: "ARD", label: "JSON / 115200" },
            { from: "ARD", to: "VNH" },
            { from: "VNH", to: "WHEELS" },
          ],
        },
        nodeDetails: {
          MIC: {
            title: "Microphone",
            body: "Laptop-side audio capture. Push-to-talk input that buffers the audio chunk and pipes it into the STT service. Voice is the primary input modality — the chair has no joystick or screen, only a microphone and a button.",
          },
          STT: {
            title: "ElevenLabs STT",
            body: "Speech-to-text via ElevenLabs over the network. Whisper runs as a local fallback if the network drops. Latency is ~500 ms for a short utterance, which is fast enough that the LLM-to-action loop feels conversational.",
          },
          LLM: {
            title: "Anthropic LLM",
            body: "Receives the transcribed utterance plus a list of named waypoints set at the venue (door, table, window) and returns structured JSON: { cmd: 'goto', x, y } plus a spoken response. A regex fallback handles common phrasings if the API is down.",
          },
          LIDAR: {
            title: "STL-19P LiDAR",
            body: "2D spinning LiDAR at 10 Hz over a binary protocol with CRC. Provides 360° range data used for occupancy raycasting (Bayesian log-odds) into the spatial memory and for emergency hard-stops if any cluster comes within 30 cm of the chair.",
          },
          CAMS: {
            title: "Webcam + YOLOv8",
            body: "A single USB webcam mounted on the chair. ORB feature extraction runs on each frame; matched features feed the landmark database in spatial memory. YOLOv8 detects named objects (door, table, window) so spoken requests can be matched straight to map cells without an LLM round-trip. Depth comes from a vertical-position heuristic — pixel y-coordinate maps to a rough distance — which is good enough to flag dynamic obstacles in the planner's costmap.",
          },
          IMU: {
            title: "IMU",
            body: "Inertial measurement unit fused with wheel encoders for dead-reckoned pose between LiDAR scans. Heading from the gyro keeps the occupancy raycasts aligned while the chair rotates, and LiDAR scan-matching corrects the accumulated drift.",
          },
          MEM: {
            title: "Spatial memory · 4 layers",
            body: "5 cm grid resolution, persisted to disk between runs. Layer 1 is a Bayesian static-occupancy grid, layer 2 is an ORB landmark database (descriptors + map coords), layer 3 is per-cell dynamic obstacle priors learned via EMA, layer 4 is a traversal-success cost map. A CostCompositor blends all four into the costmap A* uses.",
          },
          ASTAR: {
            title: "A* global planner",
            body: "Plans a collision-free route from the current pose to the LLM-supplied goal over the blended costmap. Replans when the costmap changes significantly or the local planner gets stuck. Uses 8-connectivity with diagonal-move penalties.",
          },
          DWA: {
            title: "DWA + potential field",
            body: "Dynamic Window Approach generates candidate (vx, vy, ω) trajectories within the chair's velocity/acceleration limits and scores them by goal heading, clearance, and progress. A potential-field repulsion term pushes harder away from close LiDAR returns. Runs at 10–20 Hz.",
          },
          SMOOTH: {
            title: "Velocity smoother",
            body: "Limits acceleration to 0.5 m/s² and jerks above that, so the chair never lurches. Output is the actual command sent to the Mega over serial. A 250 ms watchdog on the Mega kills motors if the laptop goes silent.",
          },
          ARD: {
            title: "Arduino Mega · Mecanum IK",
            body: "Runs the inner encoder PID loop at 100 Hz. Receives line-delimited JSON velocity commands at 115200 baud, applies mecanum inverse kinematics (FL = vx − vy − ω, FR = vx + vy + ω, RL = vx + vy − ω, RR = vx − vy + ω), and outputs PWM. Reports encoder counts back to the laptop for odometry, and drops to zero velocity on an e-stop command or when the serial watchdog expires.",
          },
          VNH: {
            title: "4× IBT-2 H-bridges",
            body: "One IBT-2 (BTS7960) H-bridge per motor — independent breakouts rather than a shared shield, so a fault on one wheel doesn't take down the rest. Each takes a direction pair and PWM duty from the Mega.",
          },
          WHEELS: {
            title: "Mecanum wheels",
            body: "Four mecanum wheels in an X layout give true omnidirectional motion — strafe, translate, and rotate simultaneously. Each wheel has angled rollers at 45° so lateral force components combine for sideways travel. Each is driven by a brushed DC motor with a quadrature encoder.",
          },
        },
      },
      {
        id: "motor-control",
        title: "Motor Control",
        content:
          "The Arduino Mega 2560 runs the inner control loop at 100 Hz, closing a PID loop on each wheel's quadrature encoder. It receives line-delimited JSON velocity commands (vx, vy, ω) over USB serial at 115200 baud, applies mecanum inverse kinematics to compute four wheel speeds, and outputs PWM through four IBT-2 H-bridge drivers (one per motor). End to end, a LiDAR scan reaches the motors in under 100 ms. A 250 ms serial watchdog stops the motors if the laptop goes silent, and an e-stop command over the same link forces instant zero velocity. Try it below — use WASD to drive and E/F to rotate. The code updates live with the actual IK math running on the Mega.",
        image: "/wired.jpg",
      },
      {
        id: "results",
        title: "Results",
        content:
          "The prototype successfully navigated an indoor course at yHack, taking voice commands and reaching named waypoints while avoiding static and dynamic obstacles in real time. Out of 700+ participants, judges awarded it 1st place in both the Hardware and Viam tracks for the combination of practical impact, technical execution, and the fact that it augments existing wheelchairs rather than replacing them. The biggest open gap was pose estimation — the demo ran on dead-reckoning with LiDAR scan-matching as a guard, and proper EKF fusion of LiDAR, encoders, and visual odometry is the next milestone.",
        image: "/win.png",
      },
    ],
  },
  {
    slug: "canopi",
    title: "Canopi",
    subtitle: "Find your place. Not just an apartment.",
    date: "2026",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Gemini AI",
      "Mapbox GL",
      "Three.js",
      "Supabase",
      "Tailwind CSS",
      "Geoapify",
      "GitHub Actions",
      "Vercel",
    ],
    image: "/canopi.png",
    imageStyle: "bottom",
    imageFull: true,
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Canopi is an AI-powered rental discovery platform that replaces traditional filters with conversation. Instead of searching by beds and price, users talk to an AI assistant that infers their lifestyle across 8 preference axes — walkability, nourishment, wellness, greenery, buzz, essentials, safety, and transit. A live radar chart updates in real time as the AI learns who you are, and on every chat turn the map re-ranks 3,500+ real Canadian listings against that preference vector to match your actual life, not just a checkbox of constraints. Shipped on Next.js and Vercel to 500+ peak monthly users.",
      },
      {
        id: "how-it-works",
        title: "How It Works",
        content:
          "Canopi is built on three connected systems. A daily sync job, run as a GitHub Action, pulls 3,500+ active rental listings from RentFaster (Toronto) and RentCast (San Francisco), enriches each one with nearby amenities from Geoapify — cafés, groceries, restaurants, parks, schools, pharmacies, transit — counted inside a 1 km radius, and upserts the result into a Supabase listings table with the amenity counts precomputed.\n\nAt runtime, an AI chat layer drives the experience. A Next.js API route sends each user message to Gemini with a system prompt that forces structured JSON output: a natural-language reply, a delta across the 8 lifestyle axes as an 8-axis preference vector, and a ranked list of matching listing IDs. The chat asks indirect, personality-revealing questions — \"what does a good Sunday morning look like?\" — instead of interrogating the user about square footage.\n\nThe frontend ties it together. A Mapbox GL map renders price pins and flies to AI-recommended listings, a hand-rolled SVG radar chart animates as preferences shift, and a Three.js diorama renders a 3D neighborhood vitality view for any selected property. Supabase handles auth and persists saved listings, and the assistant replies in whatever language you write in. Everything deploys to Vercel; the sync job is the only piece that runs elsewhere.",
        image: "/listings.png",
      },
      {
        id: "architecture",
        title: "Architecture",
        content:
          "The sync job, AI layer, and frontend are loosely coupled through a small set of Next.js API routes. A daily GitHub Action pulls listings into a Supabase table and enriches them with precomputed amenity counts; at runtime, chat messages flow into Gemini and come back out as structured preference deltas that drive the map and radar chart.",
        architecture: {
          groups: [
            {
              id: "PIPE",
              label: "daily sync · GitHub Action",
              cols: 3,
              nodes: [
                { id: "SRC", label: "RentFaster +\nRentCast sources" },
                { id: "GEO", label: "Geoapify amenities\n1 km · 100 m cell cache" },
                { id: "DB", label: "Supabase listings\n3,500+ rows" },
              ],
            },
            {
              id: "AI",
              label: "AI layer",
              cols: 1,
              nodes: [
                {
                  id: "GEM2",
                  label: "Gemini 2.5 Flash\nstructured JSON\nreply + prefs + ids",
                },
              ],
            },
            {
              id: "API",
              label: "Next.js API routes",
              cols: 3,
              nodes: [
                { id: "RL", label: "/api/listings" },
                { id: "RV", label: "/api/vitality" },
                { id: "RC", label: "/api/chat" },
              ],
            },
            {
              id: "FE",
              label: "frontend · React 19",
              cols: 4,
              nodes: [
                { id: "CHAT", label: "chat panel" },
                { id: "SPIDER", label: "8-axis radar\nSVG" },
                { id: "MAP", label: "Mapbox GL\nprice pins" },
                { id: "DIO", label: "Three.js diorama\nR3F + shaders" },
              ],
            },
            {
              id: "INFRA",
              label: "auth & hosting",
              cols: 2,
              nodes: [
                { id: "SUPA", label: "Supabase\nauth + saved listings" },
                { id: "HOST", label: "Vercel" },
              ],
            },
          ],
          edges: [
            { from: "SRC", to: "GEO" },
            { from: "GEO", to: "DB" },
            { from: "DB", to: "RL" },
            { from: "DB", to: "RV", label: "precomputed" },
            { from: "GEM2", to: "RC" },
            { from: "RL", to: "MAP" },
            { from: "RV", to: "MAP" },
            { from: "RC", to: "CHAT" },
            { from: "CHAT", to: "SPIDER" },
            { from: "CHAT", to: "MAP" },
            { from: "MAP", to: "DIO" },
          ],
        },
        nodeDetails: {
          SRC: {
            title: "Listing sources",
            body: "A sync script pulls active rentals from the RentFaster public map API for Toronto and from RentCast for San Francisco, then fetches each RentFaster detail page for square footage, amenities, lease term, photos, and description. Listings that disappear from the source are deactivated rather than deleted.",
          },
          GEO: {
            title: "Geoapify amenities",
            body: "For every new listing, the sync queries Geoapify for nearby amenities — schools, groceries, restaurants, cafés, parks, pharmacies, transit — within 1 km. Results are cached per ~100 m grid cell (rounded lat/lng), so listings on the same block share one lookup; that removed 5,600+ duplicate API calls. The counts become the raw inputs to the 8-axis lifestyle scoring that powers the radar chart.",
          },
          DB: {
            title: "Supabase listings table",
            body: "The sync upserts listings in batches of 50 into a Supabase Postgres table, with the precomputed amenity counts stored alongside each row. A GitHub Action runs it daily, so the app never has to call a map API at request time.",
          },
          RL: {
            title: "/api/listings",
            body: "Next.js route handler that reads the listings table and returns the active rows for the current city to the frontend, with lightweight filtering and sorting server-side so the client doesn't have to download everything when a user narrows the map.",
          },
          RV: {
            title: "/api/vitality",
            body: "Neighborhood lookups used to call Overpass live on every request and took 9.4 s. Amenity counts are now precomputed per listing by the daily sync, so this route reads them straight from the database in under 225 ms (40x faster) and only falls back to a live Overpass query, with a short TTL cache and request deduplication, for a listing the sync hasn't enriched yet.",
          },
          RC: {
            title: "/api/chat",
            body: "The heart of the AI loop. Receives the conversation history plus the candidate listings, calls Gemini with a response schema that enforces structured JSON output, then returns three things in one payload: a natural-language reply, a delta across the 8 preference axes, and a ranked list of matching listing IDs. Each listing is encoded as one pipe-delimited line instead of JSON, which cut the prompt size by 62%.",
          },
          GEM2: {
            title: "Gemini 2.5 Flash",
            body: "Google's fast multimodal model. We use its structured output mode with a strict response schema on every call — no regex parsing, no hallucinated field names. The system prompt instructs it to ask indirect, lifestyle-revealing questions rather than interrogating the user about square footage, and it replies in whatever language the user writes in.",
          },
          CHAT: {
            title: "Chat panel",
            body: "The conversational entry point. Renders the message thread, shows Gemini's reply, applies the preference delta to shared React state (which drives the radar chart), and highlights recommended listings on the map in real time.",
          },
          SPIDER: {
            title: "8-axis radar chart",
            body: "Hand-rolled SVG radar that visualizes the current preference vector across walkability, nourishment, wellness, greenery, buzz, essentials, safety, and transit. Animates smoothly as chat updates come in, so the user can literally watch the AI learning them.",
          },
          MAP: {
            title: "Mapbox GL map",
            body: "Renders 3,500+ price pins across Toronto and San Francisco, feeding the pin layer only the pins that can be on screen. When the AI recommends specific listings, the map flies to each one and pulses the marker. Clicking a pin opens an enriched listing card with amenity scores, neighborhood context, and the option to dive into the 3D diorama.",
          },
          DIO: {
            title: "Three.js diorama",
            body: "A React Three Fiber scene that renders a stylized 3D view of the neighborhood around a selected listing — buildings, parks, transit, and amenity density as spatial volumes. Uses custom GLSL shaders for a neon-tether aesthetic and bloom post-processing for the glow.",
          },
          SUPA: {
            title: "Supabase",
            body: "Handles auth (email + Google OAuth) and persists each user's saved listings. A Postgres-backed row-level-secured table means users only ever see their own bookmarks, with no backend code to write.",
          },
          HOST: {
            title: "Vercel",
            body: "Frontend and serverless API routes deploy to Vercel. The only other moving part is the GitHub Action that runs the daily listing sync.",
          },
        },
      },
      {
        id: "performance",
        title: "Performance",
        content:
          "Three changes made the difference between a demo and something people kept using. Neighborhood lookups originally hit a third-party map API on every request and took 9.4 s; precomputing amenity counts per listing in a daily sync job brought that under 225 ms, a 40x improvement. Caching amenity results per 100 m grid cell removed 5,600+ duplicate API calls, since listings on the same block share the same surroundings. And encoding each listing as a single pipe-delimited line instead of JSON cut the Gemini prompt size by 62%, which kept re-ranking 3,500+ listings on every chat turn fast and cheap.",
      },
      {
        id: "results",
        title: "Results",
        content:
          "We shipped a fully working AI-to-map feedback loop — talk to the assistant, watch the map change — and it reached 500+ peak monthly users. The platform serves 3,500+ real, enriched rental listings across Toronto and San Francisco with smooth sub-second re-ranking on every preference update, a hand-rolled 8-axis radar chart that animates as the AI learns you, multilingual chat, a 3D neighborhood diorama, and Supabase-backed saved listings. The biggest challenge was data acquisition — rental platforms in Canada are fragmented and hostile to reuse, so we had to fight through inconsistent formats, missing fields, and freeform descriptions before we could even start on the product.",
        image: "/three%20js.png",
      },
      {
        id: "try-it-out",
        title: "Try it Out",
        content: "canopi-psi.vercel.app",
      },
    ],
  },
  {
    slug: "robotic-hand",
    title: "Anthropomorphic Robot Hand",
    subtitle: "Human-Proportioned 5-Finger Hand Mirrored from Live Hand Tracking",
    date: "2026",
    stack: [
      "SolidWorks",
      "3D Printing",
      "Arduino Nano",
      "ESP32",
      "PCA9685",
      "C++",
      "Python",
      "OpenCV",
    ],
    image: "/hand.png",
    imageStyle: "bottom",
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "A human-proportioned 5-finger robot hand that mirrors real hand motion in real time. A webcam tracks the operator's hand with OpenCV, the finger angles are streamed to an ESP32, and a 5-DOF servo system driven through a PCA9685 reproduces the pose on the printed hand. Designed in SolidWorks and 3D printed, with the joint geometry tuned until the printed fingers flexed the way the CAD said they would.",
      },
      {
        id: "design",
        title: "Design & Build",
        content:
          "The hand was modelled in SolidWorks to human proportions — segment lengths and joint spacing taken from anthropometric data — with articulated phalanges driven by tendons routed back to the servos in the palm. The first prints flexed roughly 10° off the intended range because of printer tolerances at the pin joints and tendon channels. Range-of-motion checks on each joint, followed by tolerance changes to the pin clearances and channel diameters, brought the 3D-printed joint flexion error from ~10° to under 1°.",
      },
      {
        id: "actuation",
        title: "Actuation & Control",
        content:
          "Five degrees of freedom — one tendon per finger — are actuated by servos on a PCA9685 PWM driver. An Arduino Nano handles the servo side while an ESP32 receives finger-angle targets over serial from a Python script running OpenCV hand tracking on a laptop webcam. Each tracked finger's flexion is mapped to a servo angle through a per-finger calibration curve, so the hand mirrors the operator's motion live rather than replaying canned gestures.",
      },
      {
        id: "results",
        title: "Results",
        content:
          "The hand tracks individual finger movement and basic grip patterns in real time with no perceptible lag between the operator and the printed hand. Getting the mechanical error under 1° was what made the mirroring convincing — with the original ~10° flexion error, a closed fist on camera read as a half-open hand on the robot.",
      },
    ],
  },
  {
    slug: "motion-camera",
    title: "Motion Camera",
    subtitle: "Smart Doorbell & Motion-Triggered Camera System",
    date: "2026",
    stack: ["Python", "Raspberry Pi", "OpenCV", "MediaPipe", "FastAPI", "PostgreSQL", "MinIO (S3)", "Docker Compose"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ryanli222/smartdoorbell",
        icon: "github",
      },
    ],
    image: "/cam icon.png",
    imageStyle: "bottom",
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "A smart doorbell and motion-triggered camera system built on Raspberry Pi. When motion is detected — whether someone approaching the door or wildlife passing through — the system captures high-resolution images, logs them to a local SQLite database with timestamps and motion metadata, and serves them through a lightweight web dashboard for browsing the capture history.",
      },
      {
        id: "how-it-works",
        title: "How It Works",
        content:
          "The Pi client uses OpenCV frame differencing to detect motion in real-time video streams, with a PIR sensor as a secondary hardware trigger to reduce false positives. When motion exceeds a configurable threshold the camera captures snapshots and short clips, then uploads them to a FastAPI backend. Media lands in MinIO (S3-compatible object storage) and is referenced by URL from a PostgreSQL events table, with detections stored as extensible JSONB so new models — like MediaPipe hand-gesture recognition — plug in without schema changes. The whole backend runs as a Docker Compose stack, and a local spool with retry keeps uploads reliable over flaky Wi-Fi.",
      },
      {
        id: "results",
        title: "Results",
        content:
          "The system runs 24/7 on a Raspberry Pi 4, reliably capturing and cataloguing motion events with configurable sensitivity. The event database grows automatically and can be browsed from any device on the local network. Low power consumption and efficient storage management make it practical as a long-running doorbell camera or wildlife monitor.",
        image: "/doorbell data.png",
      },
    ],
  },
  {
    slug: "esp32-network",
    title: "ESP32 Network",
    subtitle: "ESP32-Based Smart Home Hub",
    date: "2025",
    stack: ["C", "ESP-IDF", "Wi-Fi Mesh", "MQTT", "Node.js", "WebSockets"],
    image: "/esp32.png",
    imageStyle: "overflow",
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "A home automation hub built around a mesh network of ESP32 microcontrollers. Each node handles a different task — temperature and humidity sensing, relay-controlled lighting, door/window contact monitoring, and motion detection — while a central Node.js server aggregates data, serves a real-time dashboard, and lets you control everything from your phone.",
        image: "/inside of node.jpg",
      },
      {
        id: "how-it-works",
        title: "How It Works",
        content:
          "The ESP32 nodes form a self-healing Wi-Fi mesh using ESP-MDF, so adding a new sensor to a room is just plugging in another board. Each node publishes sensor readings and subscribes to control commands over MQTT. The central hub runs a Node.js server that bridges MQTT to a WebSocket-powered dashboard — sensor data streams in live, and toggling a light or setting a thermostat threshold pushes a command back down to the right node instantly. All telemetry is logged to a time-series store for historical graphs.",
        image: "/espdata.png",
      },
      {
        id: "results",
        title: "Results",
        content:
          "The network reliably coordinates multiple ESP32 nodes across a house with sub-second latency between sensor events and dashboard updates. The mesh topology handles node drops gracefully, and the system has been running continuously as a fully self-hosted smart home setup — no cloud dependencies, no subscriptions, complete local control.",
      },
    ],
  },
];

const projectIndexOrder = [
  "canopi",
  "autonomous-wheelchair",
  "robotic-hand",
  "scroll-wizard",
];

export const projects = [
  ...projectIndexOrder.flatMap((slug) =>
    projectCatalog.filter((project) => project.slug === slug),
  ),
  ...projectCatalog.filter(
    (project) => !projectIndexOrder.includes(project.slug),
  ),
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
