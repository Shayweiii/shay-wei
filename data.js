window.PORTFOLIO_DATA = {
  "owner": {
    "name": "Shay Wei",
    "role": "Multidisciplinary Designer",
    "statement": "I design interfaces, animate type and edit video. In each one, I look for the moment when a gesture starts to make sense.",
    "email": "1466671844@qq.com"
  },
  "categories": [
    {
      "id": "design",
      "label": "Design",
      "children": [
        "motion",
        "uiux",
        "poster"
      ]
    },
    {
      "id": "video",
      "label": "Video Editing",
      "children": []
    },
    {
      "id": "ai",
      "label": "AI Works",
      "children": []
    }
  ],
  "projects": [
    {
      "id": "021f22c7",
      "casePage": "workout-app/index.html?v=20261216-read",
      "title": "Workout App",
      "subtitle": "Record & Provide Fitness Programs",
      "discipline": "design",
      "subdiscipline": "uiux",
      "routeType": "case",
      "summary": "A gym companion for tracking sets and learning how to use unfamiliar equipment.",
      "cover": "assets/uiux/workout-macro-display.webp",
      "images": [
        "assets/case-studies/workout/original-cover.png",
        "assets/case-studies/workout/page-02.jpg",
        "assets/case-studies/workout/page-03.jpg"
      ],
      "embeds": [
        "https://www.youtube.com/embed/Xv6akkC2Ui4?autoplay=0&mute=0&loop=0",
        "https://xd.adobe.com/embed/1016b43f-4d5e-49f6-8c68-a2013e23bd46-4545/?fullscreen"
      ],
      "prototype": {
        "provider": "Adobe XD",
        "title": "Workout APP Interactive Prototype",
        "embedUrl": "https://xd.adobe.com/embed/1016b43f-4d5e-49f6-8c68-a2013e23bd46-4545/?fullscreen",
        "viewUrl": "https://xd.adobe.com/view/1016b43f-4d5e-49f6-8c68-a2013e23bd46-4545/"
      },
      "sections": [],
      "caseMeta": {
        "year": "2023",
        "discipline": "UI / UX + MACHINE LEARNING",
        "role": "PRODUCT STRATEGY / UX DESIGN",
        "format": "MOBILE APPLICATION",
        "deckUrl": "assets/decks/workout-mlux-process.pdf"
      },
      "overview": {
        "context": "Home workouts made exercise more accessible, but they also removed the structure, feedback, and accountability people relied on in a gym.",
        "challenge": "Design a fitness companion that could adapt a plan to the user while keeping machine learning understandable, supportive, and secondary to the workout itself.",
        "role": "I led the product framing, research synthesis, experience mapping, interaction design, and prototype direction for the mobile experience.",
        "outcome": "A focused concept that connects adaptive planning, movement recognition, session guidance, and progress review in one continuous routine."
      },
      "process": [
        {
          "id": "research",
          "label": "Research"
        },
        {
          "id": "ai-role",
          "label": "Defining AI's Role"
        },
        {
          "id": "experience-map",
          "label": "Experience Map"
        },
        {
          "id": "prototype",
          "label": "Prototype"
        },
        {
          "id": "reflection",
          "label": "Reflection"
        }
      ],
      "chapters": [
        {
          "id": "research",
          "type": "split",
          "eyebrow": "01 / RESEARCH",
          "title": "Designing around interrupted routines",
          "body": [
            "The research began with a practical contradiction: people understood the value of exercise, yet cost, public-health disruption, time, and uncertainty made consistent participation difficult.",
            "I translated interviews and secondary research into a set of recurring needs: a realistic starting point, visible guidance during a session, and a plan that could change without making the user feel that they had failed."
          ],
          "media": [
            {
              "src": "assets/case-studies/workout/page-03.jpg",
              "alt": "Workout project research and user findings"
            }
          ],
          "caption": "Research synthesis established consistency and confidence as the product's central design problems."
        },
        {
          "id": "ai-role",
          "type": "visual",
          "eyebrow": "02 / DEFINING AI'S ROLE",
          "title": "Intelligence should remove friction, not demand attention",
          "body": [
            "Instead of treating machine learning as a headline feature, I assigned it three narrow jobs: recommend an achievable plan, recognize movement during a session, and use progress signals to adjust what comes next.",
            "This framing kept the interface legible. The user sees a recommendation, a reason, and a clear action rather than a black-box score or an overloaded dashboard."
          ],
          "media": [
            {
              "src": "assets/case-studies/workout/page-04.jpg",
              "alt": "Machine learning feature framework for the workout application"
            },
            {
              "src": "assets/case-studies/workout/page-05.jpg",
              "alt": "Workout application concept and feature priorities"
            }
          ],
          "caption": "A restrained ML framework tied every intelligent feature to an observable user need."
        },
        {
          "id": "experience-map",
          "type": "statement",
          "eyebrow": "03 / EXPERIENCE MAP",
          "title": "A routine is a sequence of decisions before it is a sequence of screens",
          "body": [
            "I mapped the experience from motivation and planning through the live workout and post-session review. The map exposed where confidence dropped and where the product needed to explain, reassure, or stay out of the way.",
            "That systems view connected planning, reminders, exercise recognition, feedback, and progress into one loop rather than five unrelated features."
          ],
          "media": [
            {
              "src": "assets/case-studies/workout/page-07.jpg",
              "alt": "End-to-end experience map for the workout application"
            }
          ],
          "caption": "The experience map became the bridge between research findings and interface priorities."
        },
        {
          "id": "prototype",
          "type": "comparison",
          "eyebrow": "04 / PROTOTYPE",
          "title": "Guidance that moves at the speed of the workout",
          "body": [
            "The prototype uses a direct hierarchy: today’s plan, the current movement, immediate feedback, and the next action. Supporting information remains available without competing with the exercise in progress.",
            "I used the prototype to test whether adaptive recommendations could feel helpful without feeling controlling, and whether real-time assistance remained readable while the user was physically active."
          ],
          "media": [
            {
              "src": "assets/case-studies/workout/page-02.jpg",
              "alt": "Workout application project introduction"
            },
            {
              "src": "assets/case-studies/workout/page-08.jpg",
              "alt": "Workout application prototype screens"
            }
          ],
          "caption": "The final direction combines planning and live assistance in a calm, action-first interface."
        }
      ],
      "reflection": {
        "learned": "The project taught me that an AI feature becomes credible when its role is narrow, visible, and attached to a moment where the user already needs help.",
        "change": "With another iteration, I would test motion-recognition feedback with a wider range of bodies, spaces, and camera conditions before refining the recommendation model."
      },
      "nextProjectId": "music-wellness-app"
    },
    {
      "id": "music-wellness-app",
      "casePage": "muse/index.html?v=20261216-read",
      "title": "MUSE",
      "subtitle": "Camera-Assisted Therapeutic Music Recommendations",
      "discipline": "design",
      "subdiscipline": "uiux",
      "routeType": "case",
      "summary": "A short quiz, one question per card, helps you find music to match your mood.",
      "cover": "assets/uiux/music-wellness-vinyl-muted.webp",
      "images": [
        "assets/case-studies/music-wellness/player.png",
        "assets/case-studies/music-wellness/home.png",
        "assets/case-studies/music-wellness/questionnaire.png",
        "assets/case-studies/music-wellness/analysis-result.png"
      ],
      "embeds": [],
      "sections": [],
      "caseMeta": {
        "year": "2026",
        "discipline": "WELLNESS PRODUCT + UI / UX",
        "role": "PRODUCT CONCEPT / EXPERIENCE FLOW / UI DESIGN",
        "format": "MOBILE WELLNESS EXPERIENCE",
        "sourceLabel": "DESIGN SOURCE / FIGMA",
        "sourceUrl": "https://www.figma.com/design/hfkPNNFvZgYAj5GSVfmYtM/?node-id=0-1",
        "sourceLinkLabel": "VIEW INTERFACE FILE"
      },
      "overview": {
        "context": "Most wellness music products begin with a library and ask the user to choose. This company concept begins with the person, using camera-assisted feature capture and a short self-assessment to shape a more relevant starting point.",
        "challenge": "Translate an unfamiliar recommendation system into a calm, understandable journey without presenting the experience as a deterministic medical diagnosis.",
        "role": "I designed the product structure, core recommendation flow, assessment experience, result hierarchy, interface system, and listening experience across the mobile application.",
        "outcome": "An end-to-end concept that connects discovery, guided assessment, an explainable wellness profile, and therapeutic music playback in one coherent experience."
      },
      "process": [
        {
          "id": "framing",
          "label": "Product Framing"
        },
        {
          "id": "assessment",
          "label": "Assessment Flow"
        },
        {
          "id": "results",
          "label": "Recommendation Logic"
        },
        {
          "id": "listening",
          "label": "Music Experience"
        },
        {
          "id": "reflection",
          "label": "Reflection"
        }
      ],
      "chapters": [
        {
          "id": "framing",
          "type": "split",
          "eyebrow": "01 / PRODUCT FRAMING",
          "title": "Beginning with the person instead of the playlist",
          "body": [
            "The concept reframes therapeutic music as a guided wellness service. Instead of expecting users to understand treatment categories, the entry experience presents clear paths for body constitution, emotional state, sleep, stress, movement, and sound-based practices.",
            "I organized the homepage as a flexible recommendation surface: users can begin with a guided assessment or browse familiar needs without losing the sense that every path belongs to one coherent system."
          ],
          "media": [
            {
              "src": "assets/case-studies/music-wellness/home.png",
              "alt": "Music wellness application homepage and recommendation categories"
            }
          ],
          "caption": "The homepage balances guided discovery with direct access to wellness music categories."
        },
        {
          "id": "assessment",
          "type": "visual",
          "eyebrow": "02 / ASSESSMENT FLOW",
          "title": "A calm sequence for unfamiliar inputs",
          "body": [
            "The recommendation journey combines camera-assisted feature capture with a short questionnaire. I kept the interaction sequence linear and explicit so users always understand what is being requested, how far they have progressed, and what will happen next.",
            "Large answer targets, restrained copy, and a consistent accent colour reduce cognitive load while the system gathers information that may feel personal or unfamiliar."
          ],
          "media": [
            {
              "src": "assets/case-studies/music-wellness/questionnaire.png",
              "alt": "Emotional wellness self-assessment questionnaire screen"
            }
          ],
          "caption": "A focused questionnaire turns assessment into a clear step-by-step interaction."
        },
        {
          "id": "results",
          "type": "statement",
          "eyebrow": "03 / RECOMMENDATION LOGIC",
          "title": "A result should explain the direction, not hide behind a score",
          "body": [
            "The result screen translates analysis into an understandable wellness profile. The score establishes emphasis, while short descriptive blocks explain the observed pattern and connect it to the next recommended action.",
            "I separated system capabilities from user-facing meaning: camera analysis remains supporting evidence, while the interface prioritizes context, plain language, and a clear route into relevant music."
          ],
          "media": [
            {
              "src": "assets/case-studies/music-wellness/analysis-result.png",
              "alt": "Camera-assisted wellness analysis result screen"
            }
          ],
          "caption": "The analysis result connects a visible profile to an actionable recommendation."
        },
        {
          "id": "listening",
          "type": "split",
          "eyebrow": "04 / MUSIC EXPERIENCE",
          "title": "The recommendation resolves into a focused listening ritual",
          "body": [
            "The player removes the diagnostic framing and shifts attention to the listening experience. Artwork, track identity, progress, waveform, and primary controls form a quiet hierarchy that supports longer sessions without becoming visually empty.",
            "This final step closes the product loop: the user moves from uncertainty, through guided interpretation, into a concrete piece of music they can immediately use."
          ],
          "media": [
            {
              "src": "assets/case-studies/music-wellness/player.png",
              "alt": "Therapeutic music playback interface"
            }
          ],
          "caption": "The player turns the recommendation into an immediate, usable wellness session."
        }
      ],
      "reflection": {
        "learned": "This project reinforced that an intelligent recommendation feels credible when the interface explains the journey in human terms and gives the user control at every step.",
        "change": "The next iteration should test consent language, camera conditions, result comprehension, and the perceived relationship between the wellness profile and the recommended music."
      },
      "nextProjectId": "7055790e"
    },
    {
      "id": "7055790e",
      "casePage": "pawlink-case/index.html?v=20261216-yield",
      "title": "PawLink",
      "subtitle": "Pet community app",
      "discipline": "design",
      "subdiscipline": "uiux",
      "routeType": "case",
      "summary": "Report a lost pet, map sightings and browse pets for adoption at local shelters.",
      "cover": "assets/uiux/7055790e.webp",
      "images": [
        "assets/uiux/7055790e.webp",
        "assets/case-studies/pawlink/page-03.jpg",
        "assets/case-studies/pawlink/page-04.jpg",
        "assets/case-studies/pawlink/page-05.jpg",
        "assets/case-studies/pawlink/page-07.jpg",
        "assets/case-studies/pawlink/page-08.jpg",
        "assets/case-studies/pawlink/page-09.jpg",
        "assets/case-studies/pawlink/page-10.jpg",
        "assets/case-studies/pawlink/page-11.jpg",
        "assets/case-studies/pawlink/page-12.jpg",
        "pawlink-case/assets/prototype/home.png",
        "pawlink-case/assets/prototype/map.png"
      ],
      "embeds": [],
      "sections": [],
      "caseMeta": {
        "year": "2024",
        "discipline": "SERVICE DESIGN + UI / UX",
        "role": "UX STRATEGY / RESEARCH SYNTHESIS / CONCEPT DEVELOPMENT",
        "format": "MOBILE + WATCH EXPERIENCE",
        "deckUrl": "assets/decks/pawlink-process.pdf"
      },
      "overview": {
        "context": "Lost pets, crowded shelters, fragmented reporting channels, and uncertain adoption information create a service problem that no single stakeholder can solve alone.",
        "challenge": "Turn a broad social issue into a useful product system that helps residents act quickly, gives shelters better visibility, and supports responsible adoption.",
        "role": "I shaped the problem framing, synthesized team research, developed the core hypotheses, and translated the strongest opportunities into product pillars and prototype direction.",
        "outcome": "PawLink became a connected service concept for local alerts, map-based finding, shelter discovery, adoption support, and community participation."
      },
      "process": [
        {
          "id": "problem-space",
          "label": "Problem Space"
        },
        {
          "id": "research-synthesis",
          "label": "Research Synthesis"
        },
        {
          "id": "hypotheses",
          "label": "Hypotheses"
        },
        {
          "id": "product-pillars",
          "label": "Product Pillars"
        },
        {
          "id": "prototype",
          "label": "Prototype"
        },
        {
          "id": "reflection",
          "label": "Reflection"
        }
      ],
      "chapters": [
        {
          "id": "problem-space",
          "type": "split",
          "eyebrow": "01 / PROBLEM SPACE",
          "title": "A lost pet is a coordination problem measured in minutes",
          "body": [
            "The initial question was intentionally broad: how might we reduce the number of pets entering shelters? I helped narrow it to the moments where a digital service could create leverage: reporting, local visibility, shelter connection, and adoption confidence.",
            "This reframing moved the project away from a generic pet social network and toward a system with a clear public purpose."
          ],
          "media": [
            {
              "src": "assets/case-studies/pawlink/page-03.jpg",
              "alt": "PawLink problem statement and project framing"
            }
          ],
          "caption": "The opportunity was defined around coordination between pet owners, neighbours, adopters, and shelters."
        },
        {
          "id": "research-synthesis",
          "type": "visual",
          "eyebrow": "02 / RESEARCH SYNTHESIS",
          "title": "Finding the barriers behind the visible problem",
          "body": [
            "I organized the research into behavioural barriers rather than isolated statistics: people did not know where to report, shelter information was distributed across channels, and potential adopters lacked confidence in fit and process.",
            "That synthesis gave the team a shared decision framework. Every proposed feature had to improve speed, trust, or coordination for at least one stakeholder."
          ],
          "media": [
            {
              "src": "assets/case-studies/pawlink/page-04.jpg",
              "alt": "PawLink audience and shelter research"
            },
            {
              "src": "assets/case-studies/pawlink/page-05.jpg",
              "alt": "PawLink research findings and user barriers"
            }
          ],
          "caption": "Research was condensed into actionable barriers instead of becoming a catalogue of facts."
        },
        {
          "id": "hypotheses",
          "type": "statement",
          "eyebrow": "03 / HYPOTHESES",
          "title": "If the signal becomes local, visible, and trusted, more people can help",
          "body": [
            "I converted the research into hypotheses the concept could answer: nearby alerts could reduce discovery time; a shared map could make sightings useful; shelter profiles could make adoption less opaque; and community stories could sustain participation beyond emergencies.",
            "The hypotheses prevented feature creep by connecting each idea to a behaviour we wanted to change."
          ],
          "media": [
            {
              "src": "assets/case-studies/pawlink/page-07.jpg",
              "alt": "PawLink design hypotheses"
            },
            {
              "src": "assets/case-studies/pawlink/page-08.jpg",
              "alt": "PawLink service opportunities and concept development"
            }
          ],
          "caption": "Testable hypotheses connected service ambition to product behaviour."
        },
        {
          "id": "product-pillars",
          "type": "comparison",
          "eyebrow": "04 / PRODUCT PILLARS",
          "title": "Three paths through one community system",
          "body": [
            "The product direction consolidated into three pillars: find and report through a location-aware map, connect with shelters and adoption information, and build a community layer for advice and ongoing support.",
            "I structured these pillars so urgent tasks remain immediate while longer-term participation gives the network lasting value."
          ],
          "media": [
            {
              "src": "assets/case-studies/pawlink/page-09.jpg",
              "alt": "PawLink product pillar and feature architecture"
            },
            {
              "src": "assets/case-studies/pawlink/page-11.jpg",
              "alt": "PawLink community and adoption experience"
            }
          ],
          "caption": "The service architecture balances emergency action, adoption decisions, and everyday participation."
        },
        {
          "id": "prototype",
          "type": "visual",
          "eyebrow": "05 / PROTOTYPE",
          "title": "From neighbourhood alert to a coordinated response",
          "body": [
            "The prototype brings the service model into a sequence of concrete actions: receive a nearby alert, inspect the map, report a sighting, contact the relevant party, and follow the case as it changes.",
            "A companion watch notification explores how urgent information can reach people without requiring them to already be inside the app."
          ],
          "media": [
            {
              "src": "assets/case-studies/pawlink/page-10.jpg",
              "alt": "PawLink mobile application prototype screens"
            },
            {
              "src": "assets/case-studies/pawlink/page-12.jpg",
              "alt": "PawLink Apple Watch alert concept"
            }
          ],
          "caption": "The prototype demonstrates a connected response across mobile and wearable touchpoints."
        }
      ],
      "reflection": {
        "learned": "I learned how much value comes from synthesis: the strongest contribution was not another screen, but a structure that let research, hypotheses, and service touchpoints reinforce one another.",
        "change": "The next iteration should be co-designed with shelter staff and tested as a live reporting workflow, especially around verification, privacy, and alert fatigue."
      },
      "nextProjectId": "03568fd5"
    },
    {
      "id": "amf",
      "title": "F.L.O.W.",
      "subtitle": "Interaction design thesis",
      "discipline": "design",
      "subdiscipline": "uiux",
      "routeType": "case",
      "casePage": "amf/index.html?v=20261216-buffer",
      "summary": "Workout music that adapts to your pace, with playback controls within reach.",
      "cover": "assets/uiux/adaptive-music-macro-display.webp",
      "caseMeta": {
        "year": "2025"
      }
    },
    {
      "id": "03568fd5",
      "title": "Google Doodle Design",
      "subtitle": "Post-Modernist Art",
      "discipline": "design",
      "subdiscipline": "motion",
      "routeType": "case",
      "summary": "A post-modern motion study in which fragmented views assemble into a coherent Doodle through scale, rotation, masking, and rhythmic transitions.",
      "cover": "assets/case-studies/doodle/page-14.jpg",
      "images": [
        "assets/case-studies/doodle/page-14.jpg",
        "assets/case-studies/doodle/page-03.jpg",
        "assets/case-studies/doodle/page-09.jpg"
      ],
      "embeds": [
        "https://www.youtube.com/embed/OeakIsD5S88?autoplay=0&mute=0&loop=0"
      ],
      "sections": [],
      "caseMeta": {
        "year": "2024",
        "discipline": "MOTION + VISUAL DESIGN",
        "role": "ART DIRECTION / STORYBOARD / ANIMATION",
        "format": "GOOGLE DOODLE CONCEPT",
        "deckUrl": "assets/decks/google-doodle-process.pdf"
      },
      "overview": {
        "context": "A Google Doodle compresses an event, a visual idea, and a short motion narrative into a single recognisable frame.",
        "challenge": "Celebrate Pablo Picasso through Cubist visual language while preserving the readability of the Google wordmark and creating a motion sequence with a clear beginning, transformation, and resolution.",
        "role": "I developed the concept, collected visual references, produced exploratory compositions, built the storyboard and grid, and animated the final sequence.",
        "outcome": "A post-modern motion study in which fragmented views assemble into a coherent Doodle through scale, rotation, masking, and rhythmic transitions."
      },
      "process": [
        {
          "id": "concept",
          "label": "Concept"
        },
        {
          "id": "explorations",
          "label": "Visual Explorations"
        },
        {
          "id": "storyboard",
          "label": "Storyboard"
        },
        {
          "id": "rhetoric",
          "label": "Grid + Rhetoric"
        },
        {
          "id": "motion",
          "label": "Motion Construction"
        },
        {
          "id": "reflection",
          "label": "Reflection"
        }
      ],
      "chapters": [
        {
          "id": "concept",
          "type": "split",
          "eyebrow": "01 / CONCEPT",
          "title": "One subject, several simultaneous views",
          "body": [
            "Cubism offered more than a period style; it provided the rule for the animation. Forms could fragment, shift perspective, and reassemble while the viewer continued to recognise the whole.",
            "I used Picasso's birthday as the occasion and treated the Doodle as a compact visual argument about how perception changes when a familiar image is seen from several positions at once."
          ],
          "media": [
            {
              "src": "assets/case-studies/doodle/page-03.jpg",
              "alt": "Google Doodle Cubism concept introduction"
            },
            {
              "src": "assets/case-studies/doodle/page-04.jpg",
              "alt": "Picasso and Cubism visual references"
            }
          ],
          "caption": "The visual concept turned Cubist fragmentation into a motion principle."
        },
        {
          "id": "explorations",
          "type": "visual",
          "eyebrow": "02 / VISUAL EXPLORATIONS",
          "title": "Testing how far the mark could bend without breaking",
          "body": [
            "I produced several composition studies before committing to motion. Each sketch tested a different balance between portrait, sculpture, geometric fragments, and the Google letterforms.",
            "The exploration phase established which distortions still read as intentional and which simply weakened recognition."
          ],
          "media": [
            {
              "src": "assets/case-studies/doodle/page-10.jpg",
              "alt": "Three visual composition sketches for the Google Doodle"
            }
          ],
          "caption": "Three routes tested legibility, symbolism, and the density of the Cubist treatment."
        },
        {
          "id": "storyboard",
          "type": "comparison",
          "eyebrow": "03 / STORYBOARD",
          "title": "Building transformation before building frames",
          "body": [
            "The storyboard defined a rhythm of reveal, collision, and resolution. I planned the sequence around visual cause and effect so that every movement changed the composition rather than decorating it.",
            "This step also exposed timing problems early, before detailed animation made them expensive to change."
          ],
          "media": [
            {
              "src": "assets/case-studies/doodle/page-09.jpg",
              "alt": "Early Google Doodle storyboard development"
            },
            {
              "src": "assets/case-studies/doodle/page-11.jpg",
              "alt": "Refined Google Doodle storyboard sequence"
            }
          ],
          "caption": "The storyboard translated a static visual system into a readable temporal sequence."
        },
        {
          "id": "rhetoric",
          "type": "statement",
          "eyebrow": "04 / GRID + RHETORIC",
          "title": "The grid controls the fracture",
          "body": [
            "A modular grid kept the composition disciplined while elements changed scale and orientation. I paired it with rhetorical devices such as substitution, repetition, and visual metaphor to make each transformation carry meaning.",
            "The result is intentionally unstable in appearance but controlled in structure."
          ],
          "media": [
            {
              "src": "assets/case-studies/doodle/page-12.jpg",
              "alt": "Google Doodle modular grid construction"
            },
            {
              "src": "assets/case-studies/doodle/page-13.jpg",
              "alt": "Visual rhetoric analysis for the Google Doodle"
            }
          ],
          "caption": "Grid and rhetoric provided the rules beneath the expressive surface."
        },
        {
          "id": "motion",
          "type": "visual",
          "eyebrow": "05 / MOTION CONSTRUCTION",
          "title": "Assembling the final rhythm",
          "body": [
            "I built the animation through layered masks, rotations, scale shifts, and timed collisions. Motion was tuned to reveal relationships between fragments rather than move every element continuously.",
            "The final pass focused on pacing: enough pause for recognition, followed by decisive transitions that keep the sequence alive."
          ],
          "media": [
            {
              "src": "assets/case-studies/doodle/page-14.jpg",
              "alt": "Google Doodle motion construction and final frames"
            }
          ],
          "caption": "The final construction uses selective movement to preserve both energy and legibility."
        }
      ],
      "reflection": {
        "learned": "This project sharpened my understanding that motion design begins with a visual rule. Once the rule was clear, timing and transition choices became much easier to judge.",
        "change": "I would make the next version more responsive by testing the Doodle at smaller display sizes and simplifying a few high-density transitions earlier in the process."
      },
      "nextProjectId": "02479809"
    },
    {
      "id": "021f229a",
      "title": "AE&PR Visual Effects",
      "subtitle": "Editing & Visuals",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "gallery",
      "summary": "AE Visual Effects At first, I used Adobe Premiere Pro to complete the editing of the video, and after the initial editing, I used Adobe Photoshop and Adobe After Effects to create post-production effects for the video.",
      "cover": "assets/video-thumbnails/iUs3J3K5Yq4.jpg",
      "images": [
        "assets/video-thumbnails/iUs3J3K5Yq4.jpg",
        "assets/video-thumbnails/iI-6KjTsokQ.jpg",
        "assets/video-thumbnails/BBRh4ZeOHY4.jpg"
      ],
      "embeds": [
        "https://www.youtube.com/embed/iUs3J3K5Yq4?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/iI-6KjTsokQ?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/BBRh4ZeOHY4?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/4I8S-CnJKmk?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/yCon0bgHbgY?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/zir2vR_GSq4?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/4KnLfSRmLq4?autoplay=0&mute=0&loop=0",
        "https://www.youtube.com/embed/iPhcOcNC0uY?autoplay=0&mute=0&loop=0"
      ],
      "sections": [
        {
          "id": "66acc17b8f70e022dfbeaf82",
          "type": "MainHeader",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [
            "assets/video-thumbnails/iI-6KjTsokQ.jpg"
          ],
          "embeds": []
        },
        {
          "id": "66acc17b8f70e022dfbeaf87",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [
            "AE Visual Effects"
          ],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/iUs3J3K5Yq4?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "66acc17b8f70e022dfbeaf89",
          "type": "TextAndMedia",
          "title": "",
          "subtitle": "",
          "text": "AE Visual Effects At first, I used Adobe Premiere Pro to complete the editing of the video, and after the initial editing, I used Adobe Photoshop and Adobe After Effects to create post-production effects for the video.",
          "texts": [
            "AE Visual Effects At first, I used Adobe Premiere Pro to complete the editing of the video, and after the initial editing, I used Adobe Photoshop and Adobe After Effects to create post-production effects for the video."
          ],
          "images": [
            "assets/video-thumbnails/BBRh4ZeOHY4.jpg"
          ],
          "embeds": []
        },
        {
          "id": "66acc17b8f70e022dfbeaf8a",
          "type": "Text",
          "title": "",
          "subtitle": "",
          "text": "Click here to view AE&PR's project files: https://drive.google.com/file/d/1DdCcIZiGYSkapTPvfjhVINlCv3yuSYeH/view?usp=drive_link",
          "texts": [
            "Click here to view AE&PR's project files: https://drive.google.com/file/d/1DdCcIZiGYSkapTPvfjhVINlCv3yuSYeH/view?usp=drive_link"
          ],
          "images": [],
          "embeds": []
        },
        {
          "id": "66acc17b8f70e022dfbeaf8c",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [
            "pr&AE editing"
          ],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/iI-6KjTsokQ?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "6a330b6533ecae2bae7ee67a",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/BBRh4ZeOHY4?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "6a330bde33ecae2bae7f21da",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/4I8S-CnJKmk?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "6a330c2033ecae2bae7f399d",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/yCon0bgHbgY?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "6a330c8a33ecae2bae7f5375",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/zir2vR_GSq4?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "6a330cc433ecae2bae7f6221",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/4KnLfSRmLq4?autoplay=0&mute=0&loop=0"
          ]
        },
        {
          "id": "6a330cfd33ecae2bae7f64ff",
          "type": "Media",
          "title": "",
          "subtitle": "",
          "text": "",
          "texts": [],
          "images": [],
          "embeds": [
            "https://www.youtube.com/embed/iPhcOcNC0uY?autoplay=0&mute=0&loop=0"
          ]
        }
      ]
    },
    {
      "id": "02479809",
      "title": "Buff Logo Redesign",
      "subtitle": "Brand and graphic exploration",
      "discipline": "design",
      "subdiscipline": "poster",
      "routeType": "case",
      "summary": "A simplified identity direction that keeps the brand's competitive energy while improving silhouette, consistency, and digital scalability.",
      "cover": "assets/case-studies/buff/page-16.jpg",
      "posterDisplay": "assets/posters/optimized/buff.webp",
      "images": [
        "assets/case-studies/buff/page-16.jpg",
        "assets/case-studies/buff/page-03.jpg",
        "assets/case-studies/buff/page-05.jpg",
        "assets/case-studies/buff/page-06.jpg",
        "assets/case-studies/buff/page-08.jpg",
        "assets/case-studies/buff/page-09.jpg",
        "assets/case-studies/buff/page-10.jpg"
      ],
      "embeds": [],
      "sections": [],
      "caseMeta": {
        "year": "2024",
        "discipline": "BRAND + GRAPHIC DESIGN",
        "role": "RESEARCH / IDENTITY DESIGN / ITERATION",
        "format": "LOGO REDESIGN",
        "deckUrl": "assets/decks/buff-logo-redesign-process.pdf"
      },
      "overview": {
        "context": "Buff operates at the intersection of gaming, rewards, and platform identity, where a mark must work as both a community signal and a compact digital icon.",
        "challenge": "Redesign the logo without losing recognition, improve its behaviour at small sizes, and build a visual direction informed by actual user and peer response rather than personal taste alone.",
        "role": "I conducted the brand and platform audit, generated identity directions, facilitated feedback rounds, and refined the selected system across typography, colour, and application.",
        "outcome": "A simplified identity direction that keeps the brand's competitive energy while improving silhouette, consistency, and digital scalability."
      },
      "process": [
        {
          "id": "audit",
          "label": "Brand Audit"
        },
        {
          "id": "users",
          "label": "Designing With Users"
        },
        {
          "id": "iteration",
          "label": "Iteration"
        },
        {
          "id": "type-color",
          "label": "Typography + Color"
        },
        {
          "id": "comparison",
          "label": "Final Comparison"
        },
        {
          "id": "reflection",
          "label": "Reflection"
        }
      ],
      "chapters": [
        {
          "id": "audit",
          "type": "split",
          "eyebrow": "01 / BRAND AUDIT",
          "title": "Preserve the signal, remove the noise",
          "body": [
            "I began by studying how Buff presents itself across the platform and where the existing identity succeeds or loses clarity. The strongest asset was the compressed B-like silhouette; the weakest moments came from internal complexity and inconsistent behaviour at icon scale.",
            "That audit defined the redesign brief: keep recognition, strengthen geometry, and make every decision survive a small digital canvas."
          ],
          "media": [
            {
              "src": "assets/case-studies/buff/page-03.jpg",
              "alt": "Buff brand selection and redesign brief"
            },
            {
              "src": "assets/case-studies/buff/page-05.jpg",
              "alt": "Buff platform and visual identity audit"
            }
          ],
          "caption": "The audit separated distinctive brand equity from details that reduced clarity."
        },
        {
          "id": "users",
          "type": "visual",
          "eyebrow": "02 / DESIGNING WITH USERS",
          "title": "Feedback as evidence, not a final vote",
          "body": [
            "Rather than present one polished answer, I brought multiple directions into peer and instructor feedback. I looked for repeated reactions about recognition, balance, energy, and resemblance to competing symbols.",
            "I treated feedback as evidence to interpret. The goal was not to average every opinion, but to identify where the design communicated something different from what I intended."
          ],
          "media": [
            {
              "src": "assets/case-studies/buff/page-06.jpg",
              "alt": "Buff redesign audience and peer feedback"
            },
            {
              "src": "assets/case-studies/buff/page-08.jpg",
              "alt": "Buff logo feedback notes and evaluation"
            }
          ],
          "caption": "Repeated feedback patterns revealed which directions communicated clearly and which relied on explanation."
        },
        {
          "id": "iteration",
          "type": "comparison",
          "eyebrow": "03 / ITERATION",
          "title": "A logo is refined through relationships, not isolated curves",
          "body": [
            "The sketch process explored monograms, shields, negative space, angular forms, and more literal gaming references. Each round tested how the outer silhouette and inner countershape worked together.",
            "I progressively removed ideas that were expressive at large scale but collapsed when reduced, then refined the strongest family through proportion and spacing."
          ],
          "media": [
            {
              "src": "assets/case-studies/buff/page-09.jpg",
              "alt": "Early Buff logo sketch directions"
            },
            {
              "src": "assets/case-studies/buff/page-14.jpg",
              "alt": "Expanded Buff logo rough idea exploration"
            },
            {
              "src": "assets/case-studies/buff/page-15.jpg",
              "alt": "Refined Buff logo iterations"
            }
          ],
          "caption": "Broad exploration narrowed into a more controlled, scalable symbol family."
        },
        {
          "id": "type-color",
          "type": "statement",
          "eyebrow": "04 / TYPOGRAPHY + COLOR",
          "title": "The system has to carry the same attitude as the mark",
          "body": [
            "Typography and colour were developed as structural parts of the identity rather than a final styling pass. I tested weight, width, and spacing against the symbol to preserve a compact, competitive tone.",
            "Colour studies balanced energy with the contrast required for interface use and dark-background applications."
          ],
          "media": [
            {
              "src": "assets/case-studies/buff/page-10.jpg",
              "alt": "Buff logo typography studies"
            },
            {
              "src": "assets/case-studies/buff/page-11.jpg",
              "alt": "Buff logo colour exploration"
            },
            {
              "src": "assets/case-studies/buff/page-12.jpg",
              "alt": "Buff identity layout studies"
            }
          ],
          "caption": "Type, colour, and symbol were tuned as one digital identity system."
        },
        {
          "id": "comparison",
          "type": "visual",
          "eyebrow": "05 / FINAL COMPARISON",
          "title": "A clearer silhouette with room to scale",
          "body": [
            "The final comparison shows the value of reduction: fewer competing details, a stronger outer form, and a more consistent relationship between symbol and wordmark.",
            "The redesign remains connected to Buff while establishing a cleaner base for icons, promotional graphics, and interface applications."
          ],
          "media": [
            {
              "src": "assets/case-studies/buff/page-13.jpg",
              "alt": "Buff logo application and layout comparison"
            },
            {
              "src": "assets/case-studies/buff/page-16.jpg",
              "alt": "Final Buff logo redesign comparison"
            }
          ],
          "caption": "The final direction prioritises recognition, compactness, and repeatable digital use."
        }
      ],
      "reflection": {
        "learned": "The project reinforced that identity work becomes stronger when feedback is gathered early enough to change the structure, not merely polish the presentation.",
        "change": "I would extend the next phase into a complete responsive logo set and test it in live interface states, motion, and real promotional compositions."
      },
      "nextProjectId": "021f22c7"
    },
    {
      "id": "poster-beware-pickpockets",
      "title": "Beware of Pickpockets",
      "subtitle": "Exhibition safety poster",
      "discipline": "design",
      "subdiscipline": "poster",
      "routeType": "gallery",
      "galleryGroup": "poster",
      "posterOrientation": "landscape",
      "summary": "A high-visibility exhibition safety poster built around location, personal belongings, and immediate visual warning.",
      "cover": "assets/posters/beware-of-pickpockets.png",
      "posterDisplay": "assets/posters/optimized/beware-of-pickpockets.webp",
      "images": [
        "assets/posters/beware-of-pickpockets.png"
      ],
      "embeds": [],
      "sections": [],
      "caseMeta": {
        "year": "2026",
        "discipline": "POSTER + GRAPHIC DESIGN",
        "role": "ART DIRECTION / LAYOUT / TYPOGRAPHY",
        "format": "LANDSCAPE POSTER"
      }
    },
    {
      "id": "poster-camaro-1lt",
      "title": "Camaro 1LT",
      "subtitle": "Automotive editorial poster",
      "discipline": "design",
      "subdiscipline": "poster",
      "routeType": "gallery",
      "galleryGroup": "poster",
      "posterOrientation": "portrait",
      "summary": "A dark automotive composition using layered photography, technical specifications, and display typography to frame the Camaro 1LT as a performance object.",
      "cover": "assets/posters/camaro-1lt.png",
      "posterDisplay": "assets/posters/optimized/camaro-1lt.webp",
      "images": [
        "assets/posters/camaro-1lt.png"
      ],
      "embeds": [],
      "sections": [],
      "caseMeta": {
        "year": "2025",
        "discipline": "POSTER + GRAPHIC DESIGN",
        "role": "ART DIRECTION / IMAGE COMPOSITION / TYPOGRAPHY",
        "format": "PORTRAIT POSTER"
      }
    },
    {
      "id": "poster-plan-smart",
      "title": "Plan Smart",
      "subtitle": "Social awareness poster",
      "discipline": "design",
      "subdiscipline": "poster",
      "routeType": "gallery",
      "galleryGroup": "poster",
      "posterOrientation": "portrait",
      "summary": "A campaign-style poster combining energetic type, a cut-out portrait, and direct messaging around personal choice and family planning.",
      "cover": "assets/posters/plan-smart.png",
      "posterDisplay": "assets/posters/optimized/plan-smart.webp",
      "images": [
        "assets/posters/plan-smart.png"
      ],
      "embeds": [],
      "sections": [],
      "caseMeta": {
        "year": "2024",
        "discipline": "POSTER + GRAPHIC DESIGN",
        "role": "ART DIRECTION / COLLAGE / TYPOGRAPHY",
        "format": "PORTRAIT POSTER"
      }
    }
  ],
  "videos": [
    {
      "id": "video-iPhcOcNC0uY",
      "youtubeId": "iPhcOcNC0uY",
      "title": "Counter Strike 2 2026 05 04 00 54 22",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/iPhcOcNC0uY.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/iPhcOcNC0uY"
      ],
      "sections": []
    },
    {
      "id": "video-zir2vR_GSq4",
      "youtubeId": "zir2vR_GSq4",
      "title": "守望先锋 2025 10 18 01 33 29",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/zir2vR_GSq4.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/zir2vR_GSq4"
      ],
      "sections": []
    },
    {
      "id": "video-yCon0bgHbgY",
      "youtubeId": "yCon0bgHbgY",
      "title": "RJ Pasin - Lobster V0",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/yCon0bgHbgY.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/yCon0bgHbgY"
      ],
      "sections": []
    },
    {
      "id": "video-4I8S-CnJKmk",
      "youtubeId": "4I8S-CnJKmk",
      "title": "瓦客 1",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/4I8S-CnJKmk.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/4I8S-CnJKmk"
      ],
      "sections": []
    },
    {
      "id": "video-BBRh4ZeOHY4",
      "youtubeId": "BBRh4ZeOHY4",
      "title": "VALORANT - 2025 11 12 05 30 58",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/BBRh4ZeOHY4.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/BBRh4ZeOHY4"
      ],
      "sections": []
    },
    {
      "id": "video-xwB_OfPEXP0",
      "youtubeId": "xwB_OfPEXP0",
      "title": "Zirui Wei Thesis YES2025 Video",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/xwB_OfPEXP0.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/xwB_OfPEXP0"
      ],
      "sections": []
    },
    {
      "id": "video-iI-6KjTsokQ",
      "youtubeId": "iI-6KjTsokQ",
      "title": "kenny?",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/iI-6KjTsokQ.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/iI-6KjTsokQ"
      ],
      "sections": []
    },
    {
      "id": "video-iUs3J3K5Yq4",
      "youtubeId": "iUs3J3K5Yq4",
      "title": "Just you and me",
      "subtitle": "EDITING / SELECTED WORK",
      "discipline": "video",
      "subdiscipline": "video-editing",
      "routeType": "video",
      "summary": "Video editing and moving-image work by Shay Wei.",
      "cover": "assets/video-thumbnails/iUs3J3K5Yq4.jpg",
      "images": [],
      "embeds": [
        "https://www.youtube.com/embed/iUs3J3K5Yq4"
      ],
      "sections": []
    }
  ],
  "motionWorks": [
    {
      "id": "google-doodle",
      "title": "Google Doodle Design",
      "description": "A Cubist motion study that transforms fragmented references into a compact animated visual system.",
      "format": "YouTube / 16:9",
      "duration": "CASE FILM",
      "tools": "AE / AI / PS",
      "role": "Concept / Storyboard / Motion",
      "mediaType": "youtube",
      "youtubeId": "OeakIsD5S88",
      "src": "",
      "caseProjectId": "03568fd5"
    },
    {
      "id": "motion-iso",
      "title": "ISO Identity",
      "description": "A compact motion study built through editorial pacing, image treatment, and typographic contrast.",
      "format": "1920 × 1080",
      "duration": "00:06",
      "tools": "AE / PR",
      "role": "Direction / Motion",
      "mediaType": "video",
      "src": "assets/motion/iso.mp4",
      "youtubeId": "",
      "caseProjectId": null
    },
    {
      "id": "motion-phone",
      "title": "Phone Study",
      "description": "A screen-led motion sequence exploring device framing, interface rhythm, and controlled transitions.",
      "format": "1920 × 1080",
      "duration": "00:09",
      "tools": "AE / PR",
      "role": "Direction / Motion",
      "mediaType": "video",
      "src": "assets/motion/phone.mp4",
      "youtubeId": "",
      "caseProjectId": null
    },
    {
      "id": "motion-fluid-type",
      "title": "Fluid Type",
      "description": "A fluid typography experiment shaped through distortion, timing, and layered compositing.",
      "format": "1920 × 1080",
      "duration": "00:07",
      "tools": "AE",
      "role": "Type / Motion",
      "mediaType": "video",
      "src": "assets/motion/fluid-type.mp4",
      "youtubeId": "",
      "caseProjectId": null
    },
    {
      "id": "motion-fractal",
      "title": "Fractal Study",
      "description": "A procedural motion experiment using recursive geometry, repetition, and evolving visual density.",
      "format": "1920 × 1080",
      "duration": "00:10",
      "tools": "AE",
      "role": "Systems / Motion",
      "mediaType": "video",
      "src": "assets/motion/fractal.mp4",
      "youtubeId": "",
      "caseProjectId": null
    }
  ]
};
