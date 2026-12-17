/* =====================================================================
   ALL THE WORDS AND PICTURES ON THE WEBSITE LIVE IN THIS FILE.

   How to edit:
   - Change any text between the quotation marks "like this".
   - **two stars** around words make them bold.
   - [words](https://link) turns words into a link.
   - To add a photo: put it in assets/photos, then copy one
     { image: "...", caption: "..." } line and change the name.
   ===================================================================== */

window.PORTFOLIO = {

  name: "Fatematuj Johura Tonni",

  /* ============== HOME: FIRST SCREEN ============== */
  hero: {
    photo: "../assets/photos/redcrescent-portrait.jpg",
    photoPos: "50% 28%",
    photoAlt: "Tonni in her red Bangladesh Red Crescent vest and cap, arms folded, smiling",
    kicker: "Researcher · Volunteer · Future neuroscientist",
    lines: [
      "I am a first-generation student from a village in Cumilla, Bangladesh.",
      "I research youth mental health and heart-disease risk, and I teach, volunteer and run small community projects.",
      "I want to study neuroscience to understand people more deeply, and to serve them better."
    ],
    cv: "../assets/docs/Fatematuj_Johura_Tonni_CV.pdf"
  },

  /* ============== HOME: AT A GLANCE ============== */
  glance: [
    { label: "Applying for", value: "Undergraduate study in Neuroscience · United States · Fall 2027" },
    { label: "HSC (Science), 2024", value: "GPA 4.83 / 5.00 · Cumilla Collectorate School and College" },
    { label: "SSC (Science), 2022", value: "GPA 5.00 / 5.00 · Rampur High School" },
    { label: "Gap year", value: "Clinical research at NICVD, teaching, and community service" }
  ],

  /* ============== HOME: STATEMENT OF PURPOSE ============== */
  statement: "I want to study neuroscience because the questions I care about most are about people: why young people carry stress in silence, and why heart patients never connect their daily habits to their hearts. My research has taught me how to ask those questions carefully and to listen to every answer. In college I want to learn the science behind them through lab research in neuroscience, psychology and public health. After my studies, I plan to return to Bangladesh to help patients and to fight the health misconceptions I see in communities like mine.",

  /* ============== HOME: THREE HIGHLIGHTS ============== */
  highlights: [
    { title: "Research", image: "../assets/photos/nicvd-bedside.jpg", alt: "Tonni interviewing a patient at his bedside in the NICVD cardiology ward",
      role: "Lead researcher and author", link: "research.html#research",
      did: "Surveyed 118 young people on the July Revolution and social media, and interviewed heart-attack patients at the National Institute of Cardiovascular Diseases (NICVD).",
      result: "**3** international conferences · **118** youth surveyed · **109** patients interviewed · paper under review" },
    { title: "NeuroSynapse", image: "../assets/photos/neurosynapse-prize-girl.jpg", alt: "Tonni handing a prize to a schoolgirl in front of a blackboard",
      role: "Founder", link: "research.html#neurosynapse",
      did: "Started a youth mental-health and neuroscience project after surveying young people about stress.",
      result: "**212** youth surveyed · **80** students in competitions · **#1** on Borderless Student Launchpad" },
    { title: "BioBoost NeuroNutri", image: "../assets/photos/seeds-for-hope.jpg", alt: "Women and children holding vegetable seed packets, with Tonni among them",
      role: "Project lead, with my mother", link: "research.html#bioboost",
      did: "Bought seeds and saplings with my teaching income for women who lost their crops in the 2024 floods, and followed their harvests.",
      result: "**20** flood-affected women supported · saplings for village high-school students" }
  ],

  /* ============== HOME: TOP AWARDS ============== */
  topAwards: [
    { title: "Oral Presenter, ISRC 2026", meta: "University of Dhaka · about 20% of 2,363 papers accepted" },
    { title: "Presenter, ICBS-II 2026", meta: "Istanbul University, Türkiye" },
    { title: "National Runner-Up, National Science and Technology Fair (3 times)", meta: "With my school team · Best Presenter (individual), 45th Fair" },
    { title: "National Winner, MFH General Knowledge and Mathematics Olympiad", meta: "Senior category · 2023" },
    { title: "#1, Borderless Student Launchpad", meta: "For NeuroSynapse" },
    { title: "Scout Volunteer Award", meta: "Bangladesh Scouts · traffic management after the July 2024 uprising" }
  ],
  eyebrow: "First-generation student · Intended major: Neuroscience (with interests in Psychology and Biology)",
  cover: "../assets/photos/cover.jpg",
  coverAlt: "A collage of twelve photos of Tonni: speaking on stage, receiving awards, volunteering with Red Crescent, painting a mural, and with children during a winter clothes drive",

  quoteBn: "",
  quoteEn: "“You can do it. Go, take the microphone, and recite the poem.”",
  intro: "Those were my mother’s words when I was in first grade, at my village primary school. I walked up, took the microphone, and found my voice. Every year since, I have tried to pass that same courage on to someone else.\n\nI teach genetics by drawing it, line by line, until my students can teach it back to me.\nI wear my red Red Crescent jacket to flood relief, sports fields, and first-aid posts.\nI ask young people and heart-attack patients the questions no one asks them, and I listen to every answer.\nI still plant, as I did as a child, but now the seeds go to flood-affected women.\n\nI am a first-generation student from a small village, and I believe learning is complete only when it reaches someone else. I want to study the brain so I can understand people more deeply, and serve them better.",

  numbers: [
    { value: "3",    label: "international research conferences" },
    { value: "430+", label: "people interviewed or surveyed" },
    { value: "80",   label: "students in NeuroSynapse competitions" },
    { value: "35+",  label: "awards and honors" }
  ],

  connect: [
    { kind: "linkedin",  label: "LinkedIn",  handle: "fatematuj-tonni",          url: "https://www.linkedin.com/in/fatematuj-tonni/" },
    { kind: "youtube",   label: "YouTube",   handle: "@tonniteaches",            url: "https://www.youtube.com/@tonniteaches" },
    { kind: "facebook",  label: "Facebook",  handle: "fatematuj.johura.tonni",   url: "https://www.facebook.com/fatematuj.johura.tonni.2025" },
    { kind: "instagram", label: "Instagram", handle: "@tonnicissist",            url: "https://www.instagram.com/tonnicissist/" },
    { kind: "email",     label: "Email",     handle: "fjohuratonni4@gmail.com", url: "mailto:fjohuratonni4@gmail.com" }
  ],

  /* ============== 1. RESEARCH ============== */
  research: {
    lead: "Before my first conference in Türkiye, I had no idea how research worked. I learned by writing that first abstract, and I have been learning by doing ever since, which is how I learn best.",
    conferences: [
      { name: "2nd International Conference on Bangladesh Studies (ICBS-II)", where: "Istanbul University, Türkiye · 9–10 October 2026", result: "Presented as author", note: "270+ researchers took part" },
      { name: "2nd International Student Research Conference (ISRC) 2026", where: "University of Dhaka · 27 December 2026", result: "Selected for oral presentation", note: "2,363 papers submitted, about 20% accepted" },
      { name: "2nd International Conference on Social Sciences: Challenges, Innovation and Development (ICSS 2027)", where: "Sylhet · January 2027", result: "Accepted for presentation", note: "" }
    ],
    projects: [
      {
        kicker: "Research Project 1",
        title: "The July Revolution and Bangladeshi Youth",
        meta: "Lead Researcher and Author · Part of [NeuroSynapse](https://www.instagram.com/_neurosynapse_) · January 2026 – present",
        blocks: [
          { type: "p", text: "In July 2024, young people in Bangladesh led a movement that changed the country. Most of them followed it and joined it through their phones. I wanted to understand what those weeks did to them, so I designed an anonymous survey in Bangla and English and collected answers from 118 people aged 18 to 30. I did this study on my own: the questions, the outreach, the analysis, and the writing." },
          { type: "p", text: "The same study answered two different questions, so I presented two different parts of it." },
          { type: "callout", icon: "🗳️", tone: "blue", text: "**At ICBS-II, Istanbul University:** how the July Revolution moved young people to take part in Bangladesh’s national parliamentary election. This was the civic side of the story." },
          { type: "callout", icon: "📱", tone: "purple", text: "**At ISRC 2026, University of Dhaka:** what constant exposure to violence on social media did to young people’s mental health. This was the emotional side of the story." },
          { type: "gallery",
            items: [
              { image: "../assets/certs/research-icbs2-istanbul-2026.jpg", caption: "Certificate from ICBS-II 2026, Istanbul University, confirming I presented this paper as an author.", alt: "ICBS-II 2026 certificate" },
              { image: "../assets/photos/flag.jpg", caption: "Holding the national flag on 5 August 2024, the day the July movement ended. The weeks before this day are what my research is about.", alt: "Tonni holding a large Bangladesh flag in a crowd" },
              { image: "../assets/photos/isrc-slide-title.png", caption: "Title slide of my ISRC 2026 oral presentation.", alt: "ISRC 2026 presentation title slide", link: "../assets/docs/isrc-2026-slides.pdf" }
            ],
            side: [
              { type: "list", title: "What I found", items: [
                "79.3% saw movement content on social media very often, and 86.2% relied mainly on Facebook.",
                "73.5% often had intrusive thoughts about disturbing content, 69.9% had trouble concentrating, and 69.6% felt anxious or overwhelmed.",
                "Those who saw disturbing content very often reported more anxiety than those who saw it less (76.7% compared with 56.4%).",
                "97.2% want stronger media-literacy education, and 91.7% want mental-health support built into youth and education policy."
              ] },
              { type: "p", text: "The young people who carried the movement also carried its weight. My next step is a larger, more balanced sample with validated mental-health scales." },
              { type: "note", text: "Manuscript under review at CPSR Journal. [See the ISRC slides (PDF)](assets/docs/isrc-2026-slides.pdf)" }
            ]
          }
        ]
      },
      {
        kicker: "Research Project 2",
        title: "Heart Attack Patients at NICVD",
        meta: "Dietary Patterns and Lifestyle Risk Factors Among Acute Myocardial Infarction (AMI) Patients Admitted to the National Institute of Cardiovascular Diseases (NICVD), Dhaka · July 2025 – present",
        blocks: [
          { type: "p", text: "**Advisor:** Dr. Md Hasan Faruque Bhuiyan, Medicine and Cardiology Specialist, National Institute of Cardiovascular Diseases (NICVD), Dhaka" },
          { type: "p", text: "Heart disease is one of the biggest killers in Bangladesh, yet most patients I meet had never been told how their daily food and habits were connected to their heart. I wanted to find out what people were eating and doing in the years before their heart attack so that the advice they get afterward actually fits their lives." },
          { type: "p", text: "The cardiology wards are usually open only to medical students. Dr. Bhuiyan opened them to me after I told him about my NeuroSynapse survey. Since then I sit at patients’ bedsides with a questionnaire and ask about their diet, salt, tobacco, physical activity, and medical history, and I keep every answer anonymous." },
          { type: "gallery",
            items: [
              { image: "../assets/photos/nicvd-bedside.jpg", caption: "Interviewing a patient at his bedside in the NICVD cardiology ward.", alt: "Tonni in a white coat interviewing a patient sitting on a hospital bed" },
              { image: "../assets/photos/nicvd-ward.jpg", caption: "Each interview covers diet, salt, tobacco, physical activity, and medical history.", alt: "Tonni sitting on a ward bed with a clipboard, talking with a patient" }
            ],
            side: [
              { type: "stat", value: "109", text: "**patients interviewed** between October and November 2026. The full paper has been submitted to ICSS 2027." }
            ]
          },
          { type: "note", text: "Every photo of a patient or participant on this page is shared with their permission." },
          { type: "list", title: "What I found", note: "(109 patients)", items: [
            "54.1% had high blood pressure and 44.0% had diabetes.",
            "57.8% added extra raw salt to their food at the table.",
            "19 of the 20 patients who used smokeless tobacco (jarda or gul) were women."
          ] },
          { type: "h", text: "Working as a team" },
          { type: "p", text: "I started this study alone. The wards are crowded and every interview takes time, so I invited my junior, Shayra, to join me. Now I teach her what I have learned, from how to approach a patient to how to record each answer, and together we reach far more patients than I could on my own. I am grateful she said yes. Leading this study has taught me that good research is rarely a one-person job, and that the best way to keep learning is to bring someone along with you." },
          { type: "p", text: "This research has been accepted for presentation at the 2nd International Conference on Social Sciences: Challenges, Innovation and Development (ICSS 2027) in Sylhet. Alongside it, I am working with Dr. Bhuiyan to create simple health-awareness materials for these same patients." }
        ]
      },
      {
        kicker: "Ongoing exploration",
        title: "Allergies, the Brain, and Mood",
        meta: "Informal study · ongoing",
        blocks: [
          { type: "p", text: "Histamine drives allergic reactions, but it is also a messenger in the brain. I started by asking people around me how they feel during an allergy flare. Over half described trouble concentrating or “brain fog,” and many linked flares to irritability or low motivation. This is an informal study, and I am still learning how to turn it into a proper one." }
        ]
      }
    ]
  },

  /* ============== 2. NEUROSYNAPSE ============== */
  neurosynapse: {
    meta: "Youth mental health and neuroscience · April 2025 – present · [Instagram](https://www.instagram.com/_neurosynapse_)",
    blocks: [
      { type: "p", text: "NeuroSynapse started with my own stress. During my gap year I was anxious about my future and could not stop wondering whether other young people felt the same way. So I wrote a survey and asked them. 212 young people answered, and they described academic pressure, an uncertain future, and trouble sleeping and concentrating. Most said they wanted counselling in their schools and colleges, and almost none had it." },
      { type: "p", text: "That survey changed my direction. It was the first time I saw that a question, asked carefully, could turn private worries into evidence. It also led me to the NICVD wards: when I described NeuroSynapse to a cardiologist, he invited me into his hospital to do research. What began as curiosity about stress pulled me toward neuroscience and public health, and toward the idea that the brain and the body cannot be studied apart." },
      { type: "gallery",
        items: [
          { image: "../assets/photos/neurosynapse-prize-girl.jpg", caption: "A pencil can feel like a trophy.", alt: "Tonni handing a prize to a schoolgirl in front of a blackboard" },
          { image: "../assets/photos/neurosynapse-prize-boy.jpg", caption: "Every child who tried got noticed.", alt: "Tonni giving a pen to a schoolboy in front of a blackboard" }
        ],
        side: [
          { type: "list", title: "NeuroSynapse grew from there", items: [
            "Essay and quiz competitions on the brain and mental health for 80 students, including madrasah students.",
            "Drawing, poetry, and song activities for school children, where every child who took part was recognized.",
            "The July Revolution study in Research Project 1 is part of NeuroSynapse."
          ] },
          { type: "callout", icon: "🏆", tone: "purple", text: "NeuroSynapse ranked **#1 on the Borderless Student Launchpad**." }
        ]
      }
    ]
  },

  /* ============== 3. BIOBOOST NEURONUTRI ============== */
  bioboost: {
    meta: "Food resilience for flood-affected women · May 2025 – present · [Project site](https://sites.google.com/view/seedsforhope-fatematujjohura/home)",
    blocks: [
      { type: "gallery",
        items: [
          { image: "../assets/photos/seeds-for-hope.jpg", caption: "They chose to stand in this photograph, and they chose to plant.", alt: "Women and children holding vegetable seed packets, with Tonni standing among them" }
        ],
        side: [
          { type: "p", text: "When I went with relief to flood-affected villages after the 2024 floods, I kept meeting women who had lost their crops and their income. A relief packet lasts a few days. I wanted to give them something that would keep growing and let them work and earn on their own terms." },
          { type: "p", text: "So I used the money from my teaching internship to buy vegetable seeds and saplings for 20 flood-affected women, and saplings for students at village high schools. I drew on what I had learned in MIT’s En-ROADS climate-simulation training, and followed their harvests over WhatsApp. Tomatoes, pumpkins, and grain went to their families’ tables." }
        ]
      }
    ]
  },

  /* ============== 4. COMMUNITY SERVICE & LEADERSHIP ============== */
  service: {
    lead: "Where I come from, help rarely arrives in one big piece. It arrives in a truck, a jacket, a pencil, a seed.",
    volunteering: [
      { title: "Youth Volunteer, Bangladesh Red Crescent Society", dates: "2023 – present",
        text: "Raised $500 for flood relief, organized blood drives, helped lead a dengue-awareness campaign, and gave first aid and CPR at the National Kabaddi Championship. Completed Red Cross Red Crescent Basic and First Aid Training (2023) and IFRC’s WASH in Emergencies course." },
      { title: "Rover Mate, Bangladesh Scouts", dates: "Major Abdul Gani Open Scout Group · 2023 – present",
        text: "Directed traffic for up to six hours a day when police left the streets after the July 2024 uprising, which earned me the Scout Volunteer Award. I also tutor children for free and serve Ramadan meals. Completed Fire Service and Civil Defense Volunteer Training (2025)." },
      { title: "Flood relief and community school", dates: "2024 – present",
        text: "Led a fundraiser that brought drinking water and dry food to more than 200 flood-affected families, and teach at a free community school for children who would otherwise be working." }
    ],
    photoGroups: [
      { label: "Bangladesh Red Crescent Society", photos: [
        { image: "../assets/photos/redcrescent-first-aid.jpg", pos: "62% 40%", caption: "Giving first aid to a player at the National Kabaddi Championship, 2025.", alt: "Tonni in a Red Crescent vest and gloves treating a player's head injury" },
        { image: "../assets/photos/redcrescent-kabaddi.jpg", caption: "Carrying an injured player off the mat on a stretcher.", alt: "Red Crescent volunteers carrying an injured player on a stretcher across a kabaddi hall" },
        { image: "../assets/photos/redcrescent-cumilla-unit.jpg", caption: "With fellow volunteers at the Bangladesh Red Crescent Society, Cumilla Unit.", alt: "A large group of Red Crescent volunteers in red vests outside the Cumilla unit office" },
        { image: "../assets/photos/redcrescent-first-aid-training-2023.jpg", caption: "Our Red Crescent basic first-aid training at Cumilla Collectorate School and College, 2023.", alt: "A large group of students in uniforms and Red Crescent aprons holding up first-aid training certificates" },
        { image: "../assets/photos/redcrescent-dengue-cleanup.jpg", caption: "Clearing trash where mosquitoes breed, as part of a Red Crescent dengue-prevention drive.", alt: "Tonni and a fellow Red Crescent volunteer in red vests and gloves picking up litter from a grassy yard" },
        { image: "../assets/photos/redcrescent-portrait.jpg", pos: "50% 30%", caption: "On duty as a Youth Volunteer with the Bangladesh Red Crescent Society.", alt: "Tonni in a red Red Crescent vest and cap, arms folded, standing outside a white building" }
      ] },
      { label: "Bangladesh Scouts", photos: [
        { image: "../assets/photos/scouts-traffic.jpg", caption: "Directing traffic on a rainy day in Cumilla as a Bangladesh Scouts volunteer.", alt: "Tonni in scout uniform directing auto-rickshaws on a busy street" },
        { image: "../assets/photos/scouts-shaheed-dibosh-2026.jpg", caption: "Laying flowers with my scout group on Shaheed Dibosh and International Mother Language Day, 2026.", alt: "Scouts and teachers placing a floral wreath at a memorial in Cumilla" },
        { image: "../assets/photos/fire-service-training-group.jpg", caption: "Fire Service and Civil Defense Volunteer Training, December 2025.", alt: "Scouts and fire service officers posing behind a training banner" }
      ] },
      { label: "Winter clothes drive and flood relief", photos: [
        { image: "../assets/photos/winter-drive-baby.jpg", caption: "Clothes we no longer wore were still warm for someone who had none.", alt: "Tonni holding a baby beside the baby’s mother during the winter clothes drive" },
        { image: "../assets/photos/winter-drive-railway.jpg", caption: "A warm morning on a railway platform.", alt: "Tonni hugging a smiling child in warm new clothes on a railway platform" },
        { image: "../assets/photos/flood-relief-truck.jpg", caption: "One truck, many doorsteps: flood relief.", alt: "A truck loaded with bottled water, bananas, and sacks of food for flood relief" }
      ] }
    ],
    youthgen: {
      title: "Organizer, YouthGEN 2025",
      meta: "[TECHious](https://techious.org/) · 2025 · [YouthGEN 2025](https://techious.org/youthgen-2025/)",
      text: "[YouthGEN](https://techious.org/youthgen-2025/) is the flagship youth event of [TECHious](https://techious.org/), a non-profit youth development community in Cumilla founded in 2022. Under the theme “From Ideas to Impact,” it connects students with technology, practical skills, and leadership. I was on the organizer panel for YouthGEN 2025, held at Shilpakala Academy in Cumilla for more than 1,000 students, and helped run its hands-on Experience Zone with AI, virtual reality, robotics, and business leadership. Years of being class captain had taught me how to keep a crowd organized and a team calm, and both came in handy. TECHious recognized my work with an organizer’s Token of Love.",
      image: "../assets/photos/youthgen-organizer-2025.jpg",
      caption: "Organizer’s Token of Love, YouthGEN 2025, from Team TECHious.",
      alt: "Tonni holding a framed YouthGEN 2025 organizer certificate"
    },
    leadership: [
      { title: "President (2023–24) and Vice President (2021–22), Science Club", dates: "Rampur High School and Cumilla Collectorate School and College",
        text: "Mentored 22 younger members, designed National Biology Olympiad study tracks, and guided school teams to three national awards, including National Runner-Up at the National Science and Technology Fair." },
      { title: "Elected Student Government President and Class Captain", dates: "2020 – 2024",
        text: "Represented the welfare concerns of 53 classmates, coached 14 debaters, and planned six school-wide events for more than 1,000 students." },
      { title: "Academic Intern, Crossroads Initiative", dates: "2025 – present",
        text: "I teach students as part of Crossroads Initiative’s academic team." },
      { title: "Biology Instructor and Curriculum Intern, Alpha Academic Care", dates: "2024 – present",
        text: "Teach human physiology and genetics to 35 students in grades 9 and 10, using hand-drawn diagrams to make hard ideas stick." },
      { title: "Selected, UNITAR Women’s Leadership in Disaster Risk Reduction Training", dates: "Funded by the Government of Japan",
        text: "Trained in disaster preparedness and women-led community response." }
    ]
  },

  /* ============== TEAMWORK & ENGAGEMENT ============== */
  teamwork: {
    lead: "Most of what I am proud of, I did with other people.",
    blocks: [
      { type: "p", text: "Our school and college teams reached the national round of the National Science and Technology Fair three times, at the 42nd, 43rd, and 45th fairs, and came home as National Runner-Up each time. A science fair project is never one person’s work: someone wires the lights, someone glues the roads, and someone has to explain all of it to the judges. At the 45th fair, that last job was mine, and I was named Best Presenter." },
      { type: "p", text: "Working in teams like this taught me to listen first and to give everyone a part they can own." },
      { type: "gallery",
        items: [
          { image: "../assets/photos/teamwork-science-fair-45.jpg", caption: "With my teammates, building our project for the 45th National Science and Technology Fair.", alt: "Seven students in light blue uniforms gathered around a model city with roads, buildings, and solar panels" },
          { image: "../assets/photos/teamwork-science-fair-42.jpg", caption: "With my Rampur High School team at the 42nd National Science and Technology Week and Science Fair, when I was in Class 9.", alt: "Six schoolgirls in masks and red uniforms with their model city project and a crest, beside a man in a blazer" },
          { image: "../assets/photos/teamwork-graffiti.jpg", caption: "Painting graffiti on our neighborhood walls together with other young volunteers.", alt: "Tonni and two young men painting a mosque silhouette mural on a white street wall" },
          { image: "../assets/photos/teamwork-graffiti-hands.jpg", caption: "Paint on our hands after finishing the wall together.", alt: "A group of smiling young volunteers holding up paint-covered hands on a street" },
          { image: "../assets/photos/teamwork-clean-city.jpg", caption: "After a Clean City drive with Volunteer for Bangladesh and fellow students, 6 August 2024.", alt: "A large crowd of young volunteers holding Bangladesh flags on the railway tracks at a station" },
          { image: "../assets/photos/teamwork-redcrescent-group.jpg", caption: "With my Red Crescent team at the Bangladesh Red Crescent Society, Cumilla Unit.", alt: "About thirty Red Crescent volunteers in red vests posing outside the Cumilla unit office" },
          { image: "../assets/photos/teamwork-dengue-campaign-2025.jpg", caption: "Our Red Crescent team at the Dengue Prevention Campaign 2025, Upazila Health Complex, Barura, Cumilla.", alt: "Red Crescent volunteers and health officials holding a dengue prevention banner outside a health complex" }
        ]
      }
    ]
  },

  /* ============== 5. WHEN I SPEAK ============== */
  mic: {
    lead: "Recitation, debate, speeches, and the occasional folk song. The microphone was my first classroom.",
    highlights: [
      { icon: "🎙️", title: "Recitation", text: "First, second, and third place at the National Child Award Competition 2022, and district first places at the Youth Festival 2025 and July Mass Uprising Day 2026.", filter: "recitation" },
      { icon: "🗣️", title: "Speech and debate", text: "First place in speech at the Youth Festival 2025 and in extempore speech on National Library Day 2026. Best Speaker and Winner, Inter-School Anti-Corruption Debate 2024.", filter: "speech" },
      { icon: "✍️", title: "Essays", text: "Ten prizes in district essay competitions between 2023 and 2026, five of them first place.", filter: "essay" },
      { icon: "🎶", title: "Music and anchoring", text: "First place in folk song at the Bangladesh Scouts Talent Hunt 2026, and anchor for school and cultural programs.", filter: null }
    ],
    photos: [
      { image: "../assets/photos/mic-podium.jpg", caption: "Speaking at the podium.", alt: "Tonni speaking into a microphone at a podium beside a man in a suit" },
      { image: "../assets/photos/mic-youth-day.jpg", pos: "50% 40%", caption: "Giving a speech on Youth Day at the Bangladesh Red Crescent Society.", alt: "Tonni speaking into a Red Crescent microphone at a podium" },
      { image: "../assets/photos/mic-singing-barsha.jpg", caption: "Singing with a friend at Youth Red Crescent’s Barsha Utsab, the monsoon festival, 2025.", alt: "Tonni singing into a microphone beside a friend, under decorative umbrellas" },
      { image: "../assets/photos/mic-rag-day-host.jpg", caption: "Hosting our college’s Rag Day farewell celebration, from the first announcement to the last.", alt: "Tonni smiling and speaking into a microphone outdoors as host of the event" }
    ]
  },

  /* ============== 6. WRITING ============== */
  writing: {
    lead: "Essays, poems, book reviews, and local news. Writing is how I make sense of what I see.",
    blocks: [
      { type: "h", text: "Book review: Eat That Frog! by Brian Tracy" },
      { type: "p", text: "Brian Tracy is a Canadian-American speaker and author who writes about productivity and leadership. His central idea is simple: do your hardest and most important task first, and the rest of the day becomes easier. Tracy argues that procrastination, more than a lack of talent, is what wastes our time." },
      { type: "p", text: "The methods I found most useful were the **80/20 Rule** (the 20% of tasks that bring 80% of results), the **ABCDE Method** for ranking tasks by importance, and **creative procrastination**, which means choosing on purpose which low-value tasks to put off. **My rating: 8/10.** I recommend it to anyone who wants to take back control of their time." },
      { type: "h", text: "Journalism" },
      { type: "p", text: "As a sub news editor, I reported on problems in my own community." },
      { type: "list", items: [
        "**News report:** the neglected ancestral home of the singer Sachin Dev Burman in Cumilla, and a call to preserve it. [Read the report](https://cumilla24.net/post/%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%B2%E0%A6%BE%E0%A7%9F-%E0%A6%85%E0%A6%AF%E0%A6%A4%E0%A7%8D%E0%A6%A8%E0%A6%85%E0%A6%AC%E0%A6%B9%E0%A7%87%E0%A6%B2%E0%A6%BE%E0%A7%9F-%E0%A6%AA%E0%A7%9C%E0%A7%87-%E0%A6%86%E0%A6%9B%E0%A7%87-%E0%A6%B6%E0%A6%9A%E0%A7%80%E0%A6%A8-%E0%A6%A6%E0%A7%87%E0%A6%AC%E0%A6%AC%E0%A6%B0%E0%A7%8D%E0%A6%AE%E0%A6%A3-%E0%A6%8F%E0%A6%B0-%E0%A6%AA%E0%A7%88%E0%A6%A4%E0%A7%83%E0%A6%95-%E0%A6%AC%E0%A6%BE%E0%A7%9C%E0%A6%BF)",
        "**Video report:** a broken road in front of Bharasar Bazaar that caused accidents every day. My first video news report, it passed 100,000 views in under 10 hours. [Watch](https://www.facebook.com/share/v/1CtKhaKh1e/)",
        "**Visual documentary:** the landscapes of Lakshmipur, and why time in nature matters for mental well-being. [Watch](https://www.facebook.com/share/v/1HPuRDi2Ji/)"
      ] },
      { type: "h", text: "Essays and poems" },
      { type: "list", items: [
        "**My Watercolors:** an essay about a broken paint set and how my mother and teachers helped me find my creativity again.",
        "**The Blue Star:** an essay about my time as class captain and a classmate I lost.",
        "**Will You Smile a Little?** and **The Dance of Six Seasons:** two poems."
      ] },
      { type: "list", title: "Recognition", items: [
        "Runner-Up, English Fiesta 1.0 Writing Competition, 2024",
        "Ten district essay prizes on national days and literary anniversaries, 2023–2026"
      ] }
    ],
    link: { url: "https://sites.google.com/view/writingportfoliotonni/home", label: "Read my full writing portfolio →" }
  },

  /* ============== 7. ART & PHOTOGRAPHY ============== */
  art: {
    lead: "Let me show you how my heart beats in colors.",
    items: [
      { image: "../assets/photos/art-wall-lettering.jpg", pos: "45% 50%", caption: "Hand-lettering a street wall: “We brought independence; we will bring reform too.”", alt: "Tonni painting green and red Bangla lettering on a white wall" }
    ],
    comingSoon: "",
    note: "To see more of my art and crafts, including paintings and photographs, click the link below to visit my Google Site.",
    link: { url: "https://sites.google.com/view/artphotographyportfolio-tonni/home", label: "See my art and photography →" }
  },

  /* ============== 8. CERTIFICATES & AWARDS ============== */
  honors: [
    { title: "Oral Presenter, 2nd International Student Research Conference (ISRC) 2026", meta: "University of Dhaka · 2,363 papers, about 20% accepted" },
    { title: "Presenter, 2nd International Conference on Bangladesh Studies (ICBS-II) 2026", meta: "Istanbul University, Türkiye" },
    { title: "Research Presentation Accepted, 2nd International Conference on Social Sciences: Challenges, Innovation and Development (ICSS 2027)", meta: "Sylhet" },
    { title: "National Runner-Up (with school team), 42nd, 43rd, and 45th National Science and Technology Fair", meta: "Best Presenter (individual), 45th Fair" },
    { title: "National Winner, 1st Position, MFH National General Knowledge and Mathematics Olympiad", meta: "MFH Science Club · October 2023 · Senior category" },
    { title: "#1, Borderless Student Launchpad", meta: "For NeuroSynapse" },
    { title: "National Best Student", meta: "First in Bangladesh in Economics, Literature, and Public Speaking" },
    { title: "National Winner, Ministry of Cultural Affairs Competitions", meta: "Multiple years" },
    { title: "Best Speaker and Winner, Inter-School Anti-Corruption Debate", meta: "2024 · also Inter-College Debate Competition, 2026" },
    { title: "First Place, Speech, Youth Festival (Tarunyer Utsab)", meta: "2025" },
    { title: "First Place, Bangladesh Scouts Talent Hunts", meta: "2024 (Creative Talent Hunt) and 2026 (Folk Song)" },
    { title: "Scout Volunteer Award", meta: "For traffic management and flood-rescue leadership" },
    { title: "Organizer’s Token of Love, YouthGEN 2025", meta: "TECHious" }
  ],

  certFilters: [
    { id: "child",      label: "National Child Award" },
    { id: "recitation", label: "Recitation" },
    { id: "speech",     label: "Speech" },
    { id: "essay",      label: "Essay" },
    { id: "writing",    label: "Writing and reading" },
    { id: "academic",   label: "Academic" },
    { id: "training",   label: "Training" }
  ],

  certificates: [
    { cat: "child", image: "../assets/certs/child-award-recitation-1st.jpg", title: "First Place, Recitation", issuer: "National Child Award Competition", year: "2022", text: "Awarded for first place in poetry recitation at the National Child Award Competition." },
    { cat: "child", image: "../assets/certs/child-award-recitation-2nd.jpg", title: "Second Place, Recitation (Set Piece)", issuer: "National Child Award Competition", year: "2022", text: "Awarded for second place in the set-piece category, where every competitor performs the same poem." },
    { cat: "child", image: "../assets/certs/child-award-recitation-3rd.jpg", title: "Third Place, Recitation", issuer: "Bangladesh Shishu Academy", year: "2022", text: "Awarded by Bangladesh Shishu Academy for third place in recitation." },

    { cat: "recitation", image: "../assets/certs/recitation-july-uprising-2026.jpg", title: "First Place, Recitation", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded under the Ministry of Cultural Affairs for first place in the recitation competition marking July Mass Uprising Day." },
    { cat: "recitation", image: "../assets/certs/recitation-youth-festival-2025.jpg", title: "First Place, Recitation", issuer: "Youth Festival (Tarunyer Utsab)", year: "2025", text: "Awarded for first place in recitation at the Youth Festival, a cultural competition for young people across the district." },
    { cat: "recitation", image: "../assets/certs/recitation-independence-2026.jpg", title: "Third Place, Recitation", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded for third place in the recitation competition held for Independence and National Day." },
    { cat: "recitation", image: "../assets/certs/recitation-7th-march-2024.jpg", title: "Third Place, Recitation", issuer: "Cumilla District Public Library", year: "2024", text: "Awarded for third place in the recitation competition commemorating the historic 7th of March." },

    { cat: "speech", image: "../assets/certs/speech-extempore-library-day-2026.jpg", title: "First Place, Extempore Speech", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded on National Library Day for first place in extempore speech, where the topic is given on the spot." },
    { cat: "speech", image: "../assets/certs/speech-youth-festival-2025.jpg", title: "First Place, Speech", issuer: "Youth Festival (Tarunyer Utsab)", year: "2025", text: "Awarded for first place in the speech competition at the Youth Festival." },

    { cat: "essay", image: "../assets/certs/essay-victory-day-2025.jpg", title: "First Place, Essay", issuer: "Cumilla District Public Library", year: "2025", text: "Awarded for first place in the essay competition held for Great Victory Day." },
    { cat: "essay", image: "../assets/certs/essay-shaheed-day-2026.jpg", title: "First Place, Essay", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded for first place in the essay competition for Shaheed Day and International Mother Language Day." },
    { cat: "essay", image: "../assets/certs/essay-nazrul-127.jpg", title: "First Place, Essay", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded for first place in the essay competition marking the 127th birth anniversary of national poet Kazi Nazrul Islam." },
    { cat: "essay", image: "../assets/certs/essay-nazrul-2025.jpg", title: "First Place, Essay", issuer: "Cumilla District Public Library", year: "2025", text: "Awarded for first place in the essay competition for Kazi Nazrul Islam’s birth anniversary." },
    { cat: "essay", image: "../assets/certs/essay-nazrul-125.jpg", title: "First Place, Essay", issuer: "Cumilla District Administration", year: "2024", text: "Awarded by the District Administration for first place in the essay competition celebrating Kazi Nazrul Islam’s 125th birth anniversary." },
    { cat: "essay", image: "../assets/certs/essay-independence-2026.jpg", title: "Second Place, Essay", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded for second place in the essay competition held for Independence and National Day." },
    { cat: "essay", image: "../assets/certs/essay-bangla-new-year.jpg", title: "Second Place, Essay", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded for second place in the essay competition celebrating Bangla New Year 1433." },
    { cat: "essay", image: "../assets/certs/essay-library-day-2026.jpg", title: "Third Place, Essay", issuer: "Cumilla District Public Library", year: "2026", text: "Awarded for third place in the essay competition on National Library Day." },
    { cat: "essay", image: "../assets/certs/essay-sachin-mela-2023.jpg", title: "Third Place, Essay", issuer: "Cumilla District Administration", year: "2023", text: "Awarded at Sachin Mela, the District Administration’s festival in memory of composer Sachin Dev Burman." },

    { cat: "writing", image: "../assets/certs/english-fiesta.jpg", title: "Runner-Up, English Writing", issuer: "English Fiesta 1.0 · Innovative English Forum", year: "2024", text: "Awarded as runner-up in the English writing competition at English Fiesta 1.0." },
    { cat: "writing", image: "../assets/certs/book-reading-nazrul-2025.jpg", title: "Third Place, Book Reading", issuer: "Cumilla District Public Library", year: "2025", text: "Awarded for third place in the book-reading competition for Kazi Nazrul Islam’s birth anniversary, which tests how closely competitors have read an assigned book." },

    { cat: "academic", image: "../assets/certs/mfh-olympiad-2023.jpg", title: "National Winner, 1st Position", issuer: "MFH Science Club", year: "2023", text: "Awarded first position in the MFH National General Knowledge and Mathematics Olympiad (Senior category), held 6–8 October 2023." },
    { cat: "academic", image: "../assets/certs/best-student-performance-2022.jpg", title: "Best Student Performance Award", issuer: "BSB–Cambrian Education Group", year: "2022", text: "Awarded for earning a perfect GPA 5.00 in the Secondary School Certificate (SSC) examination." },
    { cat: "academic", image: "../assets/certs/gpa5-felicitation-2022.jpg", title: "GPA-5 Achiever Felicitation", issuer: "Prothom Alo and Shikho", year: "2022", text: "Recognition for students who earned GPA 5.00 in the SSC examination." },

    { cat: "training", image: "../assets/certs/training-fire-service-photo.jpg", title: "Fire Service and Civil Defense Volunteer Training", issuer: "Bangladesh Scouts, Cumilla District Rover", year: "2025", text: "Completed the volunteer training program with Fire Service and Civil Defence, Cumilla, held 17–18 December 2025." },
    { cat: "training", image: "../assets/certs/training-red-crescent-first-aid.jpg", title: "Basic and First Aid Training", issuer: "Red Cross Red Crescent", year: "2023", text: "Completed basic first aid training as a Red Crescent youth volunteer." }
  ],

  /* ============== 9. MOMENTS & FEATURED ============== */
  featured: [
    { title: "NeuroSynapse ranked #1 on the Borderless Student Launchpad", meta: "Borderless" },
    { title: "Featured in the newspaper while collecting data for my July Revolution research", meta: "News · Facebook", url: "https://www.facebook.com/share/p/1FYaFdjQqu/" },
    { title: "YouthGEN 2025", meta: "TECHious", url: "https://techious.org/youthgen-2025/" },
    { title: "Featured post", meta: "Facebook", url: "https://www.facebook.com/share/p/19NtqTTXGT/" }
  ],
  moments: [],
  momentsComingSoon: "More moments will be added here.",

  /* ============== ON STAGE (prize moments) ============== */
  onstage: {
    lead: "A few of the moments when the hard work came back as a prize.",
    photos: [
      { image: "../assets/photos/prize-books-gift.jpg", pos: "30% 50%", caption: "Receiving books as a prize.", alt: "Tonni receiving a gift-wrapped prize of books from three men at a table" },
      { image: "../assets/photos/prize-library-dc.jpg", pos: "92% 50%", caption: "A prize-giving at the Cumilla District Public Library, with the Deputy Commissioner of Cumilla as chief guest.", alt: "Tonni receiving a prize from officials at a table" },
      { image: "../assets/photos/prize-library-certificate.jpg", caption: "Receiving a certificate at the Cumilla District Public Library.", alt: "Tonni holding a certificate beside an elderly man" },
      { image: "../assets/photos/prize-victory-poetry.jpg", caption: "Receiving a book at a Victory Day poetry recital, Birchandra Library, Cumilla.", alt: "Tonni holding a book beside a girl and an elderly man in front of a Victory Day banner" },
      { image: "../assets/photos/prize-science-week.jpg", pos: "8% 50%", caption: "Receiving a trophy and certificate during National Science and Technology Week.", alt: "Tonni receiving a trophy and certificate from three officials" },
      { image: "../assets/photos/prize-science-fair.jpg", caption: "Receiving a prize at the National Science and Technology Fair.", alt: "Tonni in a light blue uniform receiving a prize from officials on stage" },
      { image: "../assets/photos/prize-redcrescent-barsha.jpg", pos: "68% 50%", caption: "Receiving a prize at Youth Red Crescent’s Barsha Utsab, the monsoon festival.", alt: "Tonni receiving a prize in front of a Barsha Utsab banner, with volunteers clapping" },
      { image: "../assets/photos/prize-scouts.jpg", caption: "Receiving a prize at a Bangladesh Scouts program.", alt: "Tonni in scout uniform receiving a framed gift from four men" },
      { image: "../assets/photos/prize-scout-uniform.jpg", caption: "Receiving a prize in my scout uniform.", alt: "Tonni in scout uniform receiving a gift from an official" },
      { image: "../assets/photos/prize-burichong.jpg", caption: "Receiving a crest at a reunion and felicitation ceremony in Burichong.", alt: "Tonni receiving a crest from a man at a decorated table" },
      { image: "../assets/photos/prize-stage-trophy.jpg", caption: "Receiving a trophy on stage.", alt: "Tonni receiving a trophy from men behind a flower-decorated table" },
      { image: "../assets/photos/prize-office-gift.jpg", caption: "Another small prize, another reason to keep going.", alt: "Tonni in a face mask receiving a wrapped gift from a man" }
    ]
  },

  /* ============== MORE (opens from the ≡ menu) ============== */
  education: [
    { school: "Cumilla Collectorate School and College", detail: "HSC (Science), 2024 · GPA 4.83/5.00" },
    { school: "Rampur High School, a village school in Cumilla", detail: "SSC (Science), 2022 · GPA 5.00/5.00" }
  ],
  skills: [
    { title: "Research", text: "Survey design, bedside data collection, descriptive statistics and biostatistics, abstract writing, conference presentation" },
    { title: "Teaching and communication", text: "Lesson design, diagram-based teaching, public speaking, debate, bilingual writing" },
    { title: "Service", text: "First aid and CPR, disaster-risk reduction, community fundraising and relief work" },
    { title: "Creative", text: "Drawing, painting, photography, creative writing" },
    { title: "Languages", text: "Bangla (native), English (fluent), German (beginner)" }
  ]
};
