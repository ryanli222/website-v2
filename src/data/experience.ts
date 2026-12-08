export type ExperienceGalleryItem = {
  src: string;
  alt?: string;
  caption?: string;
};

export type ExperienceSection = {
  id: string;
  title: string;
  content: string;
  gallery?: ExperienceGalleryItem[];
  link?: { label: string; href: string };
};

export interface Experience {
  slug: string;
  role: string;
  company: string;
  description: string;
  href?: string;
  image?: string;
  date?: string;
  stack?: string[];
  sections?: ExperienceSection[];
}

export function getExperienceBySlug(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

export const experiences: Experience[] = [
  {
    slug: "general-instinct",
    role: "Incoming Reinforcement Learning Researcher (W27)",
    company: "General Instinct",
    description: "Research.",
    href: "https://general-instinct.com/",
    image: "/logos/general-instinct.png",
    date: "Incoming — W27",
  },
  {
    slug: "hestus",
    role: "Software Development Intern",
    company: "Hestus (YC S24)",
    description: "Data + tooling.",
    href: "https://www.hestus.co/",
    image: "/logos/hestus.png",
    date: "May 2026 — present",
  },
  {
    slug: "judo-research",
    role: "Undergraduate Research Assistant",
    company: "University of Waterloo",
    description:
      "2-camera motion capture for judo throws — software-synced video, occlusion-robust tracking, and a 20-joint MuJoCo model for center-of-mass and lean analysis.",
    href: "/experience/judo-research",
    image: "/logos/uwaterloo.svg",
    date: "Sept 2026 — present",
    stack: ["Python", "OpenCV", "YOLOv8-pose", "AprilTags", "MuJoCo", "NumPy"],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Research in the Department of Mechatronics Engineering on the biomechanics of judo throws. The existing lab pipeline lifted each athlete to 3D from a single camera and root-centred them independently, so the distance between thrower and opponent — exactly what kuzushi (off-balancing) analysis needs — was meaningless. I built a 2-camera motion-capture pipeline in Python and OpenCV that reconstructs 3D pose for both athletes at once from two consumer phones, with no hardware sync and no marker suits.",
      },
      {
        id: "synchronization",
        title: "Synchronization",
        content:
          "Two phones press record at different instants, and at 30 fps a single frame of error becomes several centimetres of triangulation error on a moving hip. Rather than wiring the cameras together, the pipeline syncs them in software: it runs 2D pose estimation on both videos, reduces each to a one-dimensional trunk-velocity signal, and cross-correlates the two anchored on the opening bow that every match begins with. That brings the videos to within 33 ms (one frame) of each other, validated independently against the audio of the throw landing.",
      },
      {
        id: "tracking",
        title: "Tracking Through Occlusion",
        content:
          "Judo is a worst case for pose estimation — two bodies in near-identical gis, gripping and wrapping around each other, so baseline trackers constantly swap identities mid-throw. I fused coloured armbands and AprilTags into the detection stage so each athlete carries a persistent identity through contact, which kept joint tracking at 90% accuracy through severe occlusion and eliminated the identity-switch failures that broke downstream analysis.",
      },
      {
        id: "simulation",
        title: "Biomechanical Simulation",
        content:
          "Synchronized 3D joint trajectories are mapped onto a 20-joint MuJoCo human model (a pelvis free joint plus 14 hinges) so we can simulate what the cameras can't directly measure — center of mass, lean angle, and support-base geometry — through each phase of a throw: kuzushi, tsukuri (entry), and kake (execution).",
      },
    ],
  },
  {
    slug: "uwfe",
    role: "Firmware & Suspension Team Member",
    company: "UWFE",
    description:
      "Hardware-in-the-loop tests in C for the vehicle control unit, and a redesigned damper potentiometer mount in SolidWorks for the electric race car.",
    href: "/experience/uwfe",
    image: "/car.png",
    date: "Sept 2025 — May 2026",
    stack: ["C", "Arduino", "CAN", "SolidWorks", "CNC Machining"],
    sections: [
      {
        id: "overview",
        title: "Overview",
        content:
          "Dual-hat role on University of Waterloo Formula Electric — mechanical suspension work on one side, vehicle firmware on the other. Redesigned and machined the damper potentiometer mount for suspension travel sensing, and developed hardware-in-the-loop (HIL) tests so firmware for the vehicle control unit could be validated before it ever went on the car.",
      },
      {
        id: "suspension",
        title: "Suspension",
        content:
          "The original damper potentiometer mount had clearance problems against the rotating shock body and clamped loosely enough that the sensor shifted under load, so travel readings drifted run to run. I redesigned it in SolidWorks to fix the clearance and clamping, then machined the aluminum bracket on a 3-axis mill — fixturing, tool pathing, and finishing — to hold tolerances tight enough to clear the shock without backlash in the sensor throw. The result improved travel measurement repeatability by 50%, giving the team trustworthy suspension travel data over CAN for ride-height logging and setup tuning.",
        gallery: [
          {
            src: "/UWFE/mount.jpg",
            alt: "potentiometer mount",
            caption: "potentiometer mount",
          },
          {
            src: "/UWFE/bracket.jpg",
            alt: "machined bracket",
            caption: "machined aluminum bracket",
          },
          {
            src: "/UWFE/machining.jpg",
            alt: "machining",
            caption: "machining",
          },
          {
            src: "/UWFE/plate.jpg",
            alt: "plate",
            caption: "plate",
          },
        ],
      },
      {
        id: "firmware",
        title: "Firmware",
        content:
          "Developed hardware-in-the-loop tests in C for the vehicle control unit. The HIL rig simulates CAN traffic from the car's other ECUs so new firmware paths can be exercised off-vehicle: it injects recorded bus traces, checks the VCU's responses against expected state transitions, and gates firmware changes on a green run before anything is deployed to the car. Source below.",
        link: {
          label: "HIL repo →",
          href: "https://github.com/UWaterloo-Formula-Electric/HIL",
        },
      },
    ],
  },
];
