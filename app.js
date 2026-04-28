const screens = [...document.querySelectorAll(".screen")];
const tabButtons = [...document.querySelectorAll(".tabbar button")];

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === id);
  });

  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.go === id);
  });

  if (id === "progress" || id === "home") {
    renderProgress();
  }

  if (id === "skill-test") {
    assessmentIndex = 0;
    assessmentScores = {};
    renderAssessment();
  }
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-go]");
  if (!trigger) return;
  showScreen(trigger.dataset.go);
});

document.querySelectorAll(".choice").forEach((choice) => {
  choice.addEventListener("click", () => {
    choice.parentElement
      .querySelectorAll(".choice")
      .forEach((item) => item.classList.remove("active"));
    choice.classList.add("active");
  });
});

const assessmentQuestions = [
  {
    question: "អាយុរបស់អ្នកប្រហែលប៉ុន្មាន?",
    choices: [
      { label: "ក្រោម 18 ឆ្នាំ", scores: { English: 2, Productivity: 1 } },
      { label: "18 - 24 ឆ្នាំ", scores: { Career: 2, English: 2 } },
      { label: "25 - 34 ឆ្នាំ", scores: { Career: 2, Money: 1, Productivity: 1 } },
      { label: "35 ឆ្នាំឡើងទៅ", scores: { Business: 2, Money: 2 } },
    ],
  },
  {
    question: "ការងារឬស្ថានភាពបច្ចុប្បន្នរបស់អ្នក?",
    choices: [
      { label: "សិស្ស / និស្សិត", scores: { English: 2, Productivity: 2 } },
      { label: "បុគ្គលិកការិយាល័យ", scores: { Excel: 2, Communication: 2, AI: 1 } },
      { label: "ម្ចាស់អាជីវកម្មតូច", scores: { Business: 3, Money: 2 } },
      { label: "Freelancer / អ្នកធ្វើការឯករាជ្យ", scores: { AI: 2, Business: 1, Productivity: 2 } },
    ],
  },
  {
    question: "ជំនាញណាដែលអ្នកគិតថាខ្សោយជាងគេ?",
    choices: [
      { label: "English speaking", scores: { English: 4 } },
      { label: "Computer / Excel", scores: { Excel: 4 } },
      { label: "Communication", scores: { Communication: 4 } },
      { label: "គ្រប់គ្រងពេលវេលា", scores: { Productivity: 4 } },
    ],
  },
  {
    question: "គោលដៅធំបំផុតរបស់អ្នកពេលនេះ?",
    choices: [
      { label: "ឡើងតំណែងក្នុងការងារ", scores: { Career: 4, Communication: 1 } },
      { label: "ចេះ Computer និង Excel", scores: { Excel: 4, Productivity: 1 } },
      { label: "ចាប់ផ្តើមអាជីវកម្មតូច", scores: { Business: 4, Money: 1 } },
      { label: "និយាយ English ឲ្យក្លាហាន", scores: { English: 4, Communication: 1 } },
    ],
  },
  {
    question: "អ្នកចង់ធ្វើការឲ្យលឿនជាងមុនដោយអ្វី?",
    choices: [
      { label: "ប្រើ AI tools", scores: { AI: 4, Productivity: 1 } },
      { label: "រៀបចំ task ប្រចាំថ្ងៃ", scores: { Productivity: 4 } },
      { label: "បង្កើត report ឲ្យលឿន", scores: { Excel: 3, AI: 1 } },
      { label: "រៀន template សម្រាប់ការងារ", scores: { Career: 2, Productivity: 2 } },
    ],
  },
  {
    question: "តើអ្នកចង់កែលម្អជីវិតផ្នែកណាបំផុត?",
    choices: [
      { label: "ការងារ និងអាជីព", scores: { Career: 4 } },
      { label: "ប្រាក់ និងចំណាយ", scores: { Money: 4 } },
      { label: "អាជីវកម្ម និងលក់", scores: { Business: 4 } },
      { label: "ទំនុកចិត្ត និងទំនាក់ទំនង", scores: { Communication: 3, English: 1 } },
    ],
  },
];

let assessmentIndex = 0;
let assessmentScores = {};

function addAssessmentScores(scores) {
  Object.entries(scores).forEach(([skill, value]) => {
    assessmentScores[skill] = (assessmentScores[skill] || 0) + value;
  });
}

function topAssessmentSkills() {
  return Object.entries(assessmentScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([skill]) => skill);
}

function recommendationForSkill(skill) {
  const map = {
    English: "English speaking 50+ sentences និង pronunciation practice",
    Excel: "Excel basics, report work និង budget tracker",
    AI: "AI prompt basics និង AI tools for faster work",
    Business: "Sales, marketing, stock management និង customer service",
    Career: "CV, interview, promotion plan និង professional email",
    Money: "Budget, saving plan, emergency fund និង money habits",
    Productivity: "Daily planner, focus timer, habit tracker និង 90-day goals",
    Communication: "Work communication, feedback, phone call និង teamwork",
  };
  return map[skill] || "Daily micro learning 5 minutes";
}

function renderAssessment() {
  const question = assessmentQuestions[assessmentIndex];
  if (!question) return;
  document.querySelector("#assessment-step").textContent = `សំណួរ ${assessmentIndex + 1} / ${assessmentQuestions.length}`;
  document.querySelector("#assessment-question").textContent = question.question;
  document.querySelector("#assessment-progress").style.width = `${((assessmentIndex + 1) / assessmentQuestions.length) * 100}%`;

  const choices = document.querySelector("#assessment-choices");
  choices.innerHTML = "";
  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = `choice${index === 0 ? " active" : ""}`;
    button.type = "button";
    button.textContent = choice.label;
    button.addEventListener("click", () => {
      choices.querySelectorAll(".choice").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
    choices.appendChild(button);
  });

  document.querySelector("#assessment-next").textContent =
    assessmentIndex === assessmentQuestions.length - 1 ? "បង្ហាញលទ្ធផល" : "បន្ត";
}

function renderAssessmentResult() {
  const topSkills = topAssessmentSkills();
  document.querySelector("#assessment-result-title").textContent = "AI បានណែនាំផ្លូវរៀននេះ";
  const list = document.querySelector("#assessment-result-list");
  list.innerHTML = "";
  topSkills.forEach((skill) => {
    const item = document.createElement("li");
    item.textContent = recommendationForSkill(skill);
    list.appendChild(item);
  });
  document.querySelector("#assessment-next").textContent = "បង្កើតផែនការ";
}

document.querySelector("#assessment-next").addEventListener("click", () => {
  if (assessmentIndex < assessmentQuestions.length) {
    const activeIndex = [...document.querySelectorAll("#assessment-choices .choice")].findIndex((button) =>
      button.classList.contains("active")
    );
    const selected = assessmentQuestions[assessmentIndex].choices[Math.max(0, activeIndex)];
    addAssessmentScores(selected.scores);
    assessmentIndex += 1;

    if (assessmentIndex < assessmentQuestions.length) {
      renderAssessment();
      return;
    }
    renderAssessmentResult();
    return;
  }

  const progress = loadProgress();
  progress.ai = clampPercent(progress.ai + 3);
  progress.communication = clampPercent(progress.communication + 2);
  progress.weekly = [...progress.weekly.slice(1), clampPercent((progress.weekly.at(-1) || 50) + 3)];
  saveProgress(progress);
  showScreen("home");
});

renderAssessment();

const defaultProgress = {
  lessons: 24,
  streak: 9,
  english: 71,
  excel: 62,
  communication: 82,
  ai: 58,
  business: 70,
  weekly: [42, 66, 52, 78, 72, 88, 78],
  completedTitles: [],
};

function loadProgress() {
  try {
    return { ...defaultProgress, ...JSON.parse(localStorage.getItem("skillup-progress") || "{}") };
  } catch {
    return { ...defaultProgress };
  }
}

function saveProgress(progress) {
  localStorage.setItem("skillup-progress", JSON.stringify(progress));
}

function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

function englishLevel(score) {
  if (score >= 90) return "C1";
  if (score >= 80) return "B2";
  if (score >= 65) return "B1";
  if (score >= 45) return "A2";
  return "A1";
}

function renderProgress() {
  const progress = loadProgress();
  const growth = clampPercent(Math.round((progress.english + progress.excel + progress.communication + progress.ai + progress.business) / 5));
  const statLessons = document.querySelector("#stat-lessons");
  if (!statLessons) return;

  statLessons.textContent = progress.lessons;
  document.querySelector("#stat-streak").textContent = progress.streak;
  document.querySelector("#stat-english").textContent = englishLevel(progress.english);
  document.querySelector("#stat-excel").textContent = `${progress.excel}%`;
  document.querySelector("#bar-communication").style.width = `${progress.communication}%`;
  document.querySelector("#bar-ai").style.width = `${progress.ai}%`;
  document.querySelector("#bar-business").style.width = `${progress.business}%`;

  document.querySelectorAll(".chart span").forEach((bar, index) => {
    bar.style.height = `${progress.weekly[index] || 20}%`;
  });

  const homeGrowth = document.querySelector("#home-growth-score");
  const homeRing = document.querySelector("#home-score-ring");
  if (homeGrowth && homeRing) {
    homeGrowth.textContent = `${growth}%`;
    homeRing.textContent = growth;
    homeRing.style.background = `radial-gradient(circle closest-side, rgba(255, 255, 255, 0.14) 72%, transparent 73%), conic-gradient(#fff ${growth}%, rgba(255, 255, 255, 0.28) 0)`;
    homeRing.setAttribute("aria-label", `${growth} percent progress`);
  }
}

function completeCurrentLesson() {
  const title = document.querySelector("#lesson-detail-title")?.textContent || "Lesson";
  const progress = loadProgress();
  if (!progress.completedTitles.includes(title)) {
    progress.completedTitles.push(title);
    progress.lessons += 1;
    progress.streak += 1;
    progress.english = clampPercent(progress.english + (title.toLowerCase().startsWith("english") ? 2 : 1));
    progress.excel = clampPercent(progress.excel + (title.toLowerCase().includes("excel") ? 3 : 1));
    progress.communication = clampPercent(progress.communication + 1);
    progress.ai = clampPercent(progress.ai + (title.toLowerCase().includes("ai") ? 3 : 1));
    progress.business = clampPercent(progress.business + (title.toLowerCase().includes("business") || title.toLowerCase().includes("sales") ? 3 : 1));
    progress.weekly = [...progress.weekly.slice(1), clampPercent((progress.weekly.at(-1) || 50) + 4)];
    saveProgress(progress);
  }
  renderProgress();
}

renderProgress();

const lessonContent = {
  "English for greeting customers": {
    meta: "5 min · Speaking",
    plan: "Free",
    goal: "រៀនប្រយោគសាមញ្ញសម្រាប់ស្វាគមន៍ភ្ញៀវ ឬអតិថិជនដោយមានទំនុកចិត្ត។",
    points: [
      "និយាយថា: Hello, welcome. How can I help you?",
      "ប្រើសំឡេងទន់ភ្លន់ និងញញឹមពេលនិយាយ",
      "បញ្ចប់ដោយ: Thank you. Have a nice day.",
    ],
    practice: [
      "អានប្រយោគ English ខាងលើ 3 ដង",
      "ថតសំឡេងខ្លួនឯង 30 វិនាទី ហើយស្តាប់ម្តងទៀត",
    ],
    quiz: "ពេលភ្ញៀវចូលមក អ្នកគួរចាប់ផ្តើមដោយប្រយោគណា?",
  },
  "Excel: SUM & Filter": {
    meta: "4 min · Beginner",
    plan: "Free",
    goal: "ចេះប្រើ SUM និង Filter ដើម្បីគណនាទិន្នន័យការងារបានលឿនជាងមុន។",
    points: [
      "SUM ប្រើសម្រាប់បូកលេខច្រើនជួរ",
      "Filter ប្រើសម្រាប់រកទិន្នន័យតាមប្រភេទ ឬកាលបរិច្ឆេទ",
      "របាយការណ៍ល្អត្រូវមាន header ច្បាស់ និងតារាងស្អាត",
    ],
    practice: [
      "បង្កើតតារាងចំណាយ 5 ជួរ",
      "ប្រើ =SUM(B2:B6) ហើយ Filter តាមប្រភេទចំណាយ",
    ],
    quiz: "SUM មានប្រយោជន៍សម្រាប់ធ្វើអ្វី?",
  },
  "Communication at work": {
    meta: "5 min · Khmer guide",
    plan: "Free",
    goal: "រៀនរបៀបនិយាយក្នុងកន្លែងធ្វើការ ឲ្យច្បាស់ សុភាព និងមានប្រសិទ្ធភាព។",
    points: [
      "និយាយបញ្ហាជាមួយដំណោះស្រាយមួយជាមួយគ្នា",
      "ស្តាប់មុនឆ្លើយ ដើម្បីកុំឲ្យយល់ច្រឡំ",
      "ប្រើពាក្យសុំ feedback ដូចជា: តើខ្ញុំអាចកែលម្អអ្វីបានខ្លះ?",
    ],
    practice: [
      "សរសេរបញ្ហាការងារ 1 និងដំណោះស្រាយ 1",
      "ហាត់និយាយវាក្នុង 30 វិនាទី",
    ],
    quiz: "ពេលនិយាយបញ្ហា អ្វីគួរត្រូវភ្ជាប់ជាមួយ?",
  },
  "AI tools for faster reports": {
    meta: "Premium · Advanced",
    plan: "Premium",
    goal: "ប្រើ AI ដើម្បីសង្ខេប ធ្វើ outline និងសរសេររបាយការណ៍ឲ្យលឿន។",
    points: [
      "ប្រាប់ AI អំពីគោលដៅរបាយការណ៍",
      "ដាក់ data ឲ្យច្បាស់ ហើយសុំ summary ជា bullet points",
      "ត្រូវពិនិត្យចម្លើយ AI មុនផ្ញើទៅអ្នកដទៃ",
    ],
    practice: [
      "សរសេរ prompt: Summarize this weekly sales data in Khmer",
      "កែចម្លើយឲ្យសមរម្យជាមួយស្ថានភាពការងាររបស់អ្នក",
    ],
    quiz: "មុនប្រើចម្លើយ AI ក្នុងរបាយការណ៍ តើត្រូវធ្វើអ្វី?",
  },
  "Money habit: 50/30/20": {
    meta: "3 min · Practical",
    plan: "Free",
    goal: "ចេះបែងចែកប្រាក់ចំណូលជា Needs, Wants និង Savings។",
    points: [
      "50% សម្រាប់ចំណាយចាំបាច់",
      "30% សម្រាប់ចំណូលចិត្ត ឬការកម្សាន្ត",
      "20% សម្រាប់សន្សំ ឬសងបំណុល",
    ],
    practice: [
      "យកចំណូលខែនេះ ហើយគុណ 50%, 30%, 20%",
      "កំណត់ចំនួនសន្សំមុនចាយ",
    ],
    quiz: "ក្នុងវិធី 50/30/20 តើ 20% គួរទុកសម្រាប់អ្វី?",
  },
  "English: Introduce yourself": {
    meta: "25 min · 50+ sentences",
    plan: "Free",
    goal: "រៀនប្រយោគ 50+ សម្រាប់ណែនាំខ្លួនជាភាសាអង់គ្លេស ក្នុងសាលា ការងារ interview និងជីវិតប្រចាំថ្ងៃ។",
    points: [
      "Part 1 - Basic: My name is Sokha.",
      "Part 1 - Basic: I am from Cambodia.",
      "Part 1 - Basic: I live in Phnom Penh.",
      "Part 1 - Basic: I am 22 years old.",
      "Part 1 - Basic: I am Cambodian.",
      "Part 1 - Basic: I can speak Khmer and a little English.",
      "Part 1 - Basic: I am friendly and hardworking.",
      "Part 1 - Basic: I like learning new things.",
      "Part 1 - Basic: I want to improve myself every day.",
      "Part 1 - Basic: Nice to meet you.",
      "Part 2 - Study: I am a student.",
      "Part 2 - Study: I study at a university in Phnom Penh.",
      "Part 2 - Study: My major is business administration.",
      "Part 2 - Study: My favorite subject is English.",
      "Part 2 - Study: I want to improve my speaking skill.",
      "Part 2 - Study: I study English because it helps my future career.",
      "Part 2 - Study: I usually study in the evening.",
      "Part 2 - Study: I use my phone to learn English every day.",
      "Part 2 - Study: I like short lessons because they are easy to follow.",
      "Part 2 - Study: My goal is to speak English with confidence.",
      "Part 3 - Work: I work as an office assistant.",
      "Part 3 - Work: I work in a small company.",
      "Part 3 - Work: My job is to prepare documents and help customers.",
      "Part 3 - Work: I use Excel for simple reports.",
      "Part 3 - Work: I check emails and answer phone calls.",
      "Part 3 - Work: I try to finish my work on time.",
      "Part 3 - Work: I enjoy working with my team.",
      "Part 3 - Work: I want to become an admin staff in the future.",
      "Part 3 - Work: I am learning computer skills to work faster.",
      "Part 3 - Work: I want to get promoted one day.",
      "Part 4 - Skills: My strengths are responsibility and patience.",
      "Part 4 - Skills: I am good at learning step by step.",
      "Part 4 - Skills: I can communicate politely with customers.",
      "Part 4 - Skills: I can organize my tasks every morning.",
      "Part 4 - Skills: I can use basic Excel formulas.",
      "Part 4 - Skills: I am improving my English pronunciation.",
      "Part 4 - Skills: I am learning how to use AI tools.",
      "Part 4 - Skills: I want to become more confident when speaking.",
      "Part 4 - Skills: I am not perfect, but I keep practicing.",
      "Part 4 - Skills: I believe small progress every day is important.",
      "Part 5 - Goals: My short-term goal is to speak English better.",
      "Part 5 - Goals: My long-term goal is to have a better career.",
      "Part 5 - Goals: I want to support my family.",
      "Part 5 - Goals: I want to learn skills for the future.",
      "Part 5 - Goals: I want to become more professional.",
      "Part 5 - Goals: I want to earn more income.",
      "Part 5 - Goals: I want to manage my time better.",
      "Part 5 - Goals: I want to be a useful person in society.",
      "Part 5 - Goals: I want to help other people learn too.",
      "Part 5 - Goals: Thank you for listening to my introduction.",
      "Interview version: Good morning. My name is Sokha, and I am from Cambodia.",
      "Interview version: I currently work as an office assistant.",
      "Interview version: I have experience with documents, customer support, and simple Excel reports.",
      "Interview version: I am a hardworking person and I like learning new skills.",
      "Interview version: I am improving my English and computer skills to work more effectively.",
      "Interview version: My goal is to grow in my career and contribute to the company.",
    ],
    practice: [
      "ជ្រើស 10 ប្រយោគពី Basic ហើយប្តូរឈ្មោះ អាយុ និងទីក្រុងឲ្យជារបស់អ្នក។",
      "ជ្រើស 10 ប្រយោគពី Work ឬ Study ហើយប្តូរឲ្យសមនឹងជីវិតពិតរបស់អ្នក។",
      "ជ្រើស 10 ប្រយោគពី Skills និង Goals ដើម្បីបង្កើត introduction 1 នាទី។",
      "ហាត់និយាយ version ខ្លី 30 វិនាទី និង version វែង 2 នាទី។",
      "ថតសំឡេងខ្លួនឯង ហើយស្តាប់ថាពាក្យណាមិនទាន់ច្បាស់។",
    ],
    example: [
      "Short version: Hello, my name is Sokha. I am from Cambodia. I work as an office assistant. I want to improve my English and computer skills. My goal is to become more professional and get a better career. Nice to meet you.",
      "Student version: Hello, my name is Sokha. I am a student in Phnom Penh. My major is business administration. I study English because it is important for my future. I want to speak English with confidence and find a good job after graduation.",
      "Worker version: Good morning. My name is Sokha. I work in a small company as an office assistant. My job is to prepare documents, answer phone calls, and help customers. I am learning Excel and English so I can work faster and communicate better.",
      "Interview version: Good morning. My name is Sokha, and I am from Cambodia. I currently work as an office assistant. I have experience with documents, customer support, and simple Excel reports. I am hardworking, responsible, and willing to learn. My goal is to grow in my career and contribute to your company.",
    ],
    words: [
      "introduce myself = ណែនាំខ្លួនឯង",
      "Cambodian = ជនជាតិខ្មែរ",
      "hardworking = ខិតខំធ្វើការ",
      "friendly = រួសរាយ",
      "responsible = មានទំនួលខុសត្រូវ",
      "patient = អត់ធ្មត់",
      "major = ជំនាញសិក្សា",
      "business administration = គ្រប់គ្រងអាជីវកម្ម",
      "office assistant = ជំនួយការការិយាល័យ",
      "prepare documents = រៀបចំឯកសារ",
      "customer support = ជំនួយអតិថិជន",
      "simple reports = របាយការណ៍សាមញ្ញ",
      "improve myself = កែលម្អខ្លួនឯង",
      "confidence = ទំនុកចិត្ត",
      "future career = អាជីពអនាគត",
      "contribute = ចូលរួមជួយ",
    ],
    homework: [
      "សរសេរ introduction ផ្ទាល់ខ្លួន 50 ប្រយោគ ដោយយកគំរូពីមេរៀននេះ។",
      "បង្កើត version 30 វិនាទី សម្រាប់ស្គាល់មិត្តថ្មី។",
      "បង្កើត version 1 នាទី សម្រាប់ការងារ ឬសាលា។",
      "បង្កើត version 2 នាទី សម្រាប់ interview។",
      "ហាត់និយាយរាល់ថ្ងៃ 7 ថ្ងៃ ដោយកែ pronunciation ម្តងបន្តិចៗ។",
    ],
    quiz: "ពេលណែនាំខ្លួន តើគួរនិយាយអ្វីខ្លះ?",
  },
  "សរសេរ CV ឲ្យមើលទៅ Professional": {
    meta: "6 min · Career upgrade",
    plan: "Free",
    goal: "រៀនរៀបចំ CV ឲ្យងាយអាន និងបង្ហាញជំនាញសំខាន់ៗ។",
    points: [
      "ដាក់ឈ្មោះ ទំនាក់ទំនង និងគោលដៅការងារខ្លីៗ",
      "សរសេរបទពិសោធន៍ជាលទ្ធផល មិនមែនតែភារកិច្ច",
      "បន្ថែម skills ដូចជា Excel, Communication, English",
    ],
    practice: [
      "សរសេរ career summary 2 បន្ទាត់",
      "ជ្រើស skill 5 ដែលពាក់ព័ន្ធការងារដែលអ្នកចង់បាន",
    ],
    quiz: "CV ល្អគួរបង្ហាញតែភារកិច្ច ឬលទ្ធផល?",
  },
  "ប្រើ AI សរសេរ email ឲ្យលឿន": {
    meta: "5 min · Work faster",
    plan: "Free",
    goal: "ប្រើ AI ជួយរៀបចំ email ការងារឲ្យសុភាព និងច្បាស់។",
    points: [
      "ប្រាប់ AI ថា email ផ្ញើទៅអ្នកណា",
      "ដាក់គោលបំណង និង tone ដូចជា polite, short, professional",
      "កែពាក្យមុនផ្ញើ ដើម្បីឲ្យសមនឹងស្ថានភាពពិត",
    ],
    practice: [
      "សរសេរ prompt សម្រាប់សុំ leave 1 ថ្ងៃ",
      "កែ email ឲ្យមាន greeting, body, closing",
    ],
    quiz: "Prompt email ល្អគួរមានព័ត៌មានអ្វីខ្លះ?",
  },
  "Marketing: បង្កើត Post លក់ផលិតផល": {
    meta: "5 min · Small business",
    plan: "Free",
    goal: "រៀនសរសេរ post លក់ផលិតផលឲ្យងាយយល់ និងទាក់ទាញអតិថិជន។",
    points: [
      "ចាប់ផ្តើមពីបញ្ហារបស់អតិថិជន",
      "បង្ហាញអត្ថប្រយោជន៍ មិនត្រឹមតែលក្ខណៈផលិតផល",
      "បញ្ចប់ដោយ call to action ដូចជា inbox ឬ order now",
    ],
    practice: [
      "ជ្រើសផលិតផល 1",
      "សរសេរ post 4 បន្ទាត់: problem, benefit, proof, action",
    ],
    quiz: "Post លក់ល្អគួរបញ្ចប់ដោយអ្វី?",
  },
  "Customer service basics": {
    meta: "4 min · Communication",
    plan: "Free",
    goal: "ចេះឆ្លើយតបអតិថិជនដោយសុភាព ទោះបីមានបញ្ហាក៏ដោយ។",
    points: [
      "ស្តាប់អតិថិជនឲ្យចប់មុនឆ្លើយ",
      "សុំទោសសម្រាប់បទពិសោធន៍មិនល្អ",
      "ផ្តល់ជម្រើសដោះស្រាយ 1 ឬ 2",
    ],
    practice: [
      "សរសេរចម្លើយទៅអតិថិជនដែលត្អូញត្អែរ",
      "ពិនិត្យថាចម្លើយមាន apology និង solution ឬអត់",
    ],
    quiz: "ពេលអតិថិជនខឹង តើគួរធ្វើអ្វីជាមុន?",
  },
  "Time management: 3 កិច្ចការសំខាន់": {
    meta: "3 min · Productivity",
    plan: "Free",
    goal: "រៀនជ្រើសកិច្ចការសំខាន់ 3 ក្នុងមួយថ្ងៃ ដើម្បីធ្វើការមានទិសដៅ។",
    points: [
      "កុំដាក់ task ច្រើនពេកក្នុងមួយថ្ងៃ",
      "ជ្រើស 3 task ដែលប៉ះពាល់លទ្ធផលខ្លាំងបំផុត",
      "ធ្វើ task ពិបាកមុនពេលថាមពលនៅខ្ពស់",
    ],
    practice: [
      "សរសេរ task ទាំងអស់របស់ថ្ងៃនេះ",
      "គូសសញ្ញា task សំខាន់បំផុត 3",
    ],
    quiz: "ហេតុអ្វីត្រូវជ្រើសតែ 3 កិច្ចការសំខាន់?",
  },
};

const fallbackLesson = {
  meta: "5 min · SkillUp",
  plan: "Free",
  goal: "រៀនជំនាញខ្លីមួយដែលអាចអនុវត្តបានភ្លាមៗក្នុងការងារ ឬជីវិតប្រចាំថ្ងៃ។",
  points: [
    "យល់ពីគំនិតសំខាន់របស់មេរៀន",
    "មើលឧទាហរណ៍ងាយៗ",
    "អនុវត្តជំហានតូចមួយថ្ងៃនេះ",
  ],
  practice: [
    "សរសេរអ្វីដែលអ្នកចង់កែលម្អ 1 ចំណុច",
    "អនុវត្ត 5 នាទី ហើយកត់សម្គាល់លទ្ធផល",
  ],
  quiz: "តើអ្នកអាចយកមេរៀននេះទៅប្រើថ្ងៃនេះបានដោយរបៀបណា?",
};

Object.assign(lessonContent, {
  "Promotion plan: ធ្វើម៉េចឲ្យមេមើលឃើញសមត្ថភាព": {
    meta: "6 min · Career",
    plan: "Free",
    goal: "រៀនបង្កើតផែនការឡើងតំណែង ដោយបង្ហាញលទ្ធផលការងារឲ្យមេមើលឃើញច្បាស់។",
    points: [
      "កត់ត្រាការងារដែលអ្នកបានបញ្ចប់ជារៀងរាល់សប្តាហ៍",
      "រៀន skill ដែលជួយក្រុម ឬក្រុមហ៊ុនបានលឿនជាងមុន",
      "សុំ feedback ពីមេដោយសុភាព និងអនុវត្តតាម",
    ],
    practice: [
      "សរសេរលទ្ធផលការងារ 3 ចំណុចដែលអ្នកធ្វើបានល្អ",
      "សរសេរ skill 1 ដែលអ្នកនឹងរៀនក្នុង 7 ថ្ងៃខាងមុខ",
    ],
    quiz: "ដើម្បីឲ្យមេមើលឃើញសមត្ថភាព តើអ្នកគួរកត់ត្រាអ្វី?",
  },
  "Interview answer: Tell me about yourself": {
    meta: "5 min · Career",
    plan: "Free",
    goal: "រៀនឆ្លើយសំណួរ interview ដំបូងឲ្យខ្លី ច្បាស់ និងទាក់ទាញ។",
    points: [
      "ចាប់ផ្តើមពីឈ្មោះ និងបទពិសោធន៍សំខាន់",
      "ភ្ជាប់ជំនាញរបស់អ្នកទៅនឹងការងារដែលដាក់ពាក្យ",
      "បញ្ចប់ដោយគោលដៅដែលអ្នកចង់អភិវឌ្ឍ",
    ],
    practice: [
      "សរសេរចម្លើយ 4 បន្ទាត់",
      "ហាត់និយាយក្នុង 45 វិនាទីដោយសំឡេងច្បាស់",
    ],
    quiz: "ចម្លើយ Tell me about yourself គួរភ្ជាប់ជំនាញទៅអ្វី?",
  },
  "Professional email: សុំឯកសារ និង follow up": {
    meta: "5 min · Communication",
    plan: "Free",
    goal: "ចេះសរសេរ email ការងារដែលសុភាព ខ្លី និងមាន action ច្បាស់។",
    points: [
      "Subject ត្រូវខ្លី និងប្រាប់គោលបំណង",
      "Body ត្រូវមាន request និង deadline ប្រសិនបើចាំបាច់",
      "បញ្ចប់ដោយ Thank you និងឈ្មោះរបស់អ្នក",
    ],
    practice: [
      "សរសេរ email សុំឯកសារពីមិត្តរួមការងារ",
      "សរសេរ follow up 2 បន្ទាត់ ប្រសិនបើមិនទាន់បានឆ្លើយ",
    ],
    quiz: "Subject email ល្អគួរមានលក្ខណៈដូចម្តេច?",
  },
  "Critical thinking: មុនជឿព័ត៌មាន": {
    meta: "4 min · Modern mindset",
    plan: "Free",
    goal: "រៀនពិនិត្យព័ត៌មានមុនជឿ ឬចែករំលែក ដើម្បីធ្វើការសម្រេចចិត្តបានល្អ។",
    points: [
      "ពិនិត្យប្រភពថាគួរឲ្យទុកចិត្តឬអត់",
      "សួរថា តើមានភស្តុតាងឬគ្រាន់តែការយល់ឃើញ?",
      "ប្រៀបធៀបព័ត៌មានពីប្រភព 2 ឡើងទៅ",
    ],
    practice: [
      "ជ្រើសព័ត៌មានមួយដែលអ្នកឃើញថ្ងៃនេះ",
      "ពិនិត្យប្រភព និងសរសេរហេតុផលថាគួរជឿឬអត់",
    ],
    quiz: "មុនចែករំលែកព័ត៌មាន តើត្រូវពិនិត្យអ្វីជាមុន?",
  },
  "Digital safety: ការពារ password និង scam": {
    meta: "5 min · Essential skill",
    plan: "Free",
    goal: "ការពារគណនី និងលុយរបស់អ្នកពី scam, link ក្លែងក្លាយ និង password ខ្សោយ។",
    points: [
      "កុំប្រើ password ដូចគ្នានៅគ្រប់ app",
      "កុំចុច link ដែលសុំ OTP ឬ password",
      "បើអាច ប្រើ two-factor authentication",
    ],
    practice: [
      "ពិនិត្យ password សំខាន់ៗ 2 គណនី",
      "សរសេរច្បាប់ផ្ទាល់ខ្លួន: ខ្ញុំមិនផ្ញើ OTP ឲ្យអ្នកណាទេ",
    ],
    quiz: "OTP គួរផ្ញើឲ្យអ្នកផ្សេងទេ?",
  },
  "AI prompt basics: សួរ AI ឲ្យបានចម្លើយល្អ": {
    meta: "6 min · AI",
    plan: "Free",
    goal: "រៀនសរសេរ prompt ឲ្យ AI ឆ្លើយបានត្រឹមត្រូវ និងអាចយកទៅប្រើបាន។",
    points: [
      "ប្រាប់ AI ថាអ្នកចង់បានលទ្ធផលប្រភេទណា",
      "ដាក់បរិបទ: ការងារ អ្នកអាន និងភាសា",
      "សុំឲ្យ AI ឆ្លើយជាជំហាន ឬតារាងបើចាំបាច់",
    ],
    practice: [
      "សរសេរ prompt សុំផែនការរៀន Excel 7 ថ្ងៃ",
      "កែលម្អ prompt ដោយបន្ថែមបរិបទការងាររបស់អ្នក",
    ],
    quiz: "Prompt ល្អគួរមានបរិបទឬអត់?",
  },
  "Emergency fund: សន្សំប្រាក់បន្ទាន់": {
    meta: "4 min · Money",
    plan: "Free",
    goal: "ចាប់ផ្តើមសន្សំប្រាក់បន្ទាន់ ដើម្បីការពារខ្លួនពេលមានបញ្ហាដាច់ចំណូល ឬចំណាយបន្ទាន់។",
    points: [
      "គោលដៅដំបូងអាចជា $50 ឬ $100 មុន",
      "សន្សំពេលទទួលប្រាក់ មិនមែនចាំសល់",
      "បំបែកគណនីសន្សំពីប្រាក់ចាយប្រចាំថ្ងៃ",
    ],
    practice: [
      "កំណត់ចំនួនសន្សំប្រចាំសប្តាហ៍",
      "សរសេរមូលហេតុ 3 ដែលអ្នកត្រូវមាន emergency fund",
    ],
    quiz: "តើគួរសន្សំពេលណា?",
  },
  "Goal setting: ផែនការ 90 ថ្ងៃ": {
    meta: "5 min · Productivity",
    plan: "Free",
    goal: "បំបែកគោលដៅធំទៅជាផែនការ 90 ថ្ងៃ ដែលអាចអនុវត្តបានពិត។",
    points: [
      "ជ្រើសគោលដៅធំតែមួយសម្រាប់ 90 ថ្ងៃ",
      "បំបែកជាកិច្ចការ weekly",
      "វាស់លទ្ធផលរៀងរាល់ថ្ងៃអាទិត្យ",
    ],
    practice: [
      "សរសេរគោលដៅ 90 ថ្ងៃរបស់អ្នក",
      "បំបែកទៅជា action 3 សម្រាប់សប្តាហ៍នេះ",
    ],
    quiz: "ផែនការ 90 ថ្ងៃល្អគួរជ្រើសគោលដៅប៉ុន្មាន?",
  },
  "Teamwork: ធ្វើការជាក្រុមឲ្យរលូន": {
    meta: "4 min · Communication",
    plan: "Free",
    goal: "រៀនធ្វើការជាក្រុមដោយមានការទទួលខុសត្រូវ និងទំនាក់ទំនងច្បាស់។",
    points: [
      "បញ្ជាក់ថាអ្នកទទួលខុសត្រូវលើអ្វី",
      "Update ការងារមុនមានបញ្ហា ឬយឺតពេល",
      "សរសើរអ្នកដទៃពេលពួកគេជួយក្រុម",
    ],
    practice: [
      "សរសេរ update ការងារ 3 បន្ទាត់ទៅក្រុម",
      "កំណត់ deadline និងអ្នកទទួលខុសត្រូវឲ្យច្បាស់",
    ],
    quiz: "ពេលការងារយឺត តើគួរប្រាប់ក្រុមពេលណា?",
  },
  "Sales script: និយាយលក់ដោយមិនបង្ខំ": {
    meta: "5 min · Business",
    plan: "Free",
    goal: "រៀននិយាយលក់ដោយផ្តោតលើបញ្ហា និងតម្លៃសម្រាប់អតិថិជន។",
    points: [
      "សួរតម្រូវការអតិថិជនមុនណែនាំផលិតផល",
      "ប្រាប់អត្ថប្រយោជន៍ជាក់ស្តែង",
      "បញ្ចប់ដោយសំណួរងាយៗ: តើចង់សាកមើលទេ?",
    ],
    practice: [
      "សរសេរ script លក់ 5 បន្ទាត់សម្រាប់ផលិតផលមួយ",
      "ហាត់និយាយដោយមិនប្រើពាក្យបង្ខំ",
    ],
    quiz: "ការលក់ល្អគួរចាប់ផ្តើមពីការសួរអ្វី?",
  },
  "Problem solving: 5 Why method": {
    meta: "5 min · Productivity",
    plan: "Free",
    goal: "រៀនរកមូលហេតុពិតរបស់បញ្ហា ដោយសួរ Why 5 ដង។",
    points: [
      "កុំដោះស្រាយតែអាការៈខាងក្រៅ",
      "សួរ Why រហូតដល់ឃើញ root cause",
      "ជ្រើស action តូចមួយដើម្បីទប់ស្កាត់បញ្ហាឡើងវិញ",
    ],
    practice: [
      "ជ្រើសបញ្ហាការងារ 1",
      "សួរ Why 5 ដង ហើយសរសេរ root cause",
    ],
    quiz: "5 Why ជួយរកអ្វី?",
  },
  "English: Daily conversation at work": {
    meta: "5 min · Speaking",
    plan: "Free",
    goal: "រៀនប្រយោគ English ខ្លីៗដែលប្រើរាល់ថ្ងៃនៅការិយាល័យ ឬកន្លែងធ្វើការ។",
    points: [
      "Good morning. How are you today?",
      "I am working on the report now.",
      "Could you please check this for me?",
      "I will finish it before 5 PM.",
    ],
    practice: [
      "ជ្រើសប្រយោគ 2 ហើយហាត់និយាយ 5 ដង",
      "ប្តូរពាក្យ report ទៅជាការងារពិតរបស់អ្នក",
    ],
    quiz: "បើអ្នកចង់ឲ្យមិត្តរួមការងារជួយពិនិត្យ អ្នកគួរនិយាយថា?",
  },
  "English: Asking for help politely": {
    meta: "4 min · Workplace",
    plan: "Free",
    goal: "ចេះសុំជំនួយជាភាសាអង់គ្លេសដោយសុភាព មិនឲ្យស្តាប់ទៅបង្ខំ។",
    points: [
      "Could you help me with this, please?",
      "May I ask one question?",
      "I do not understand this part yet.",
      "Thank you for your support.",
    ],
    practice: [
      "សរសេរបញ្ហាការងារ 1 ដែលអ្នកចង់សុំជំនួយ",
      "ប្រើ Could you help me with... ដើម្បីបង្កើតប្រយោគផ្ទាល់ខ្លួន",
    ],
    quiz: "ពាក្យណាធ្វើឲ្យការសុំជំនួយសុភាពជាងមុន?",
  },
  "English: Phone call basics": {
    meta: "5 min · Office speaking",
    plan: "Free",
    goal: "រៀនទទួល និងនិយាយទូរស័ព្ទជាភាសាអង់គ្លេសសម្រាប់ការងារ។",
    points: [
      "Hello, this is Sokha speaking.",
      "May I know who is calling, please?",
      "Could you repeat that, please?",
      "I will call you back soon.",
    ],
    practice: [
      "ហាត់និយាយ opening line 3 ដង",
      "ហាត់សុំឲ្យគេនិយាយម្តងទៀតដោយប្រើ Could you repeat that?",
    ],
    quiz: "បើស្តាប់មិនទាន់ តើអ្នកគួរនិយាយអ្វី?",
  },
  "English: Customer complaint response": {
    meta: "6 min · Customer service",
    plan: "Free",
    goal: "រៀនឆ្លើយតប complaint របស់អតិថិជនជាភាសាអង់គ្លេសដោយសុភាព។",
    points: [
      "I am sorry for the inconvenience.",
      "Thank you for letting us know.",
      "Let me check this for you.",
      "We will try our best to solve it.",
    ],
    practice: [
      "សរសេរចម្លើយទៅអតិថិជនដែលមិនពេញចិត្ត",
      "ត្រូវមាន apology, action និង closing",
    ],
    quiz: "ចម្លើយ complaint ល្អគួរចាប់ផ្តើមដោយអ្វី?",
  },
  "English: Interview strengths and weaknesses": {
    meta: "6 min · Career speaking",
    plan: "Free",
    goal: "រៀនឆ្លើយសំណួរ strengths និង weaknesses ក្នុង interview ឲ្យមើលទៅ mature។",
    points: [
      "My strength is that I learn quickly.",
      "I am responsible and I finish my tasks on time.",
      "One weakness I am improving is public speaking.",
      "I practice every week to become more confident.",
    ],
    practice: [
      "សរសេរ strength 1 និងឧទាហរណ៍ពិត 1",
      "សរសេរ weakness 1 ប៉ុន្តែបន្ថែមរបៀបកែលម្អ",
    ],
    quiz: "ពេលនិយាយ weakness តើគួរបន្ថែមអ្វី?",
  },
  "English: Writing a simple work email": {
    meta: "5 min · Email",
    plan: "Free",
    goal: "រៀនសរសេរ email English ខ្លី សុភាព និងច្បាស់សម្រាប់ការងារ។",
    points: [
      "Subject: Request for document",
      "Dear Dara, could you please send me the file?",
      "I need it for the meeting tomorrow.",
      "Thank you. Best regards, Sokha",
    ],
    practice: [
      "សរសេរ email សុំ file មួយពីមិត្តរួមការងារ",
      "ពិនិត្យថាមាន subject, greeting, request និង closing ឬអត់",
    ],
    quiz: "Email ការងារល្អគួរមាន closing ឬអត់?",
  },
  "English: Money and price conversation": {
    meta: "4 min · Sales English",
    plan: "Free",
    goal: "រៀននិយាយអំពីតម្លៃ បញ្ចុះតម្លៃ និងការទូទាត់ជាភាសាអង់គ្លេស។",
    points: [
      "How much is this?",
      "The price is 10 dollars.",
      "Can you give me a discount?",
      "You can pay by cash or QR code.",
    ],
    practice: [
      "ហាត់ dialogue អ្នកលក់ និងអតិថិជន 4 បន្ទាត់",
      "ប្តូរតម្លៃ និងផលិតផលទៅតាមអាជីវកម្មរបស់អ្នក",
    ],
    quiz: "បើអតិថិជនសួរតម្លៃ គេអាចនិយាយថា?",
  },
  "English: Pronunciation confidence": {
    meta: "5 min · Speaking habit",
    plan: "Free",
    goal: "បង្កើនទំនុកចិត្តក្នុងការនិយាយ English ដោយហាត់សំឡេង និង rhythm ងាយៗ។",
    points: [
      "និយាយយឺត តែច្បាស់ ប្រសើរជាងនិយាយលឿនតែច្រឡំ",
      "ហាត់ពាក្យពិបាកជា syllables",
      "ស្តាប់ ហើយនិយាយតាមប្រយោគខ្លីៗរាល់ថ្ងៃ",
    ],
    practice: [
      "ជ្រើសប្រយោគ English 1 ហើយថតសំឡេងខ្លួនឯង",
      "ស្តាប់ឡើងវិញ ហើយកែលម្អសំឡេងដែលមិនច្បាស់",
    ],
    quiz: "និយាយយឺតតែច្បាស់ អាចជួយអ្វី?",
  },
});

const englishLongSentenceLessons = {
  "English for greeting customers": [
    "Hello, welcome to our shop.",
    "Good morning, welcome to SkillUp Store.",
    "How can I help you today?",
    "What are you looking for?",
    "Are you looking for anything special?",
    "Please let me know if you need help.",
    "This product is very popular.",
    "This one is good for daily use.",
    "This one is cheaper.",
    "This one is better quality.",
    "This one is faster and more durable.",
    "The price is 12 dollars.",
    "We have a discount today.",
    "You can pay by cash.",
    "You can pay by QR code.",
    "Would you like to see another color?",
    "Would you like to try this one?",
    "Let me show you how it works.",
    "This product has a one-month warranty.",
    "Please keep your receipt.",
    "Do you have any questions?",
    "I can explain it again.",
    "Please wait a moment.",
    "I will check the stock for you.",
    "We still have this item in stock.",
    "Sorry, this item is out of stock.",
    "It will arrive again next week.",
    "Would you like me to reserve one for you?",
    "Thank you for waiting.",
    "Thank you for your patience.",
    "Thank you for shopping with us.",
    "Have a nice day.",
    "Please come again.",
    "Customer service is important to us.",
    "I am happy to help you.",
    "If there is a problem, please contact us.",
    "We can exchange it if it has a problem.",
    "This size may fit you better.",
    "This option is better for your budget.",
    "This is our best-selling product.",
    "Many customers choose this one.",
    "It is easy to use.",
    "It is suitable for work.",
    "It is suitable for students.",
    "It is suitable for small business owners.",
    "You can use it every day.",
    "The total price is 15 dollars.",
    "Here is your change.",
    "Here is your receipt.",
    "Please check your item before leaving.",
    "Is everything correct?",
    "Thank you very much.",
  ],
  "English: Daily conversation at work": [
    "Good morning, everyone.",
    "How are you today?",
    "I am fine, thank you.",
    "I am ready to start work.",
    "What should I do first?",
    "I am working on the report now.",
    "I finished the task yesterday.",
    "I will finish this task today.",
    "I need more information.",
    "Could you please send me the file?",
    "Could you please check this document?",
    "Could you please explain this part?",
    "I have one question.",
    "I do not understand this part yet.",
    "Let me try again.",
    "I will ask if I need help.",
    "I will update you later.",
    "I will send it before lunch.",
    "I will send it before 5 PM.",
    "I am sorry for the delay.",
    "Thank you for reminding me.",
    "Thank you for your help.",
    "No problem.",
    "You are welcome.",
    "Let us discuss this in the meeting.",
    "Can we talk for five minutes?",
    "I have an idea.",
    "I agree with you.",
    "I understand your point.",
    "Could you repeat that, please?",
    "Could you speak more slowly, please?",
    "I will take notes.",
    "I will prepare the documents.",
    "I will call the customer.",
    "I will reply to the email.",
    "I will check the schedule.",
    "I will follow up tomorrow.",
    "The meeting starts at 10 AM.",
    "The deadline is Friday.",
    "This task is urgent.",
    "This task is important.",
    "I need to focus on this today.",
    "I am learning to work faster.",
    "I am improving my English.",
    "I am improving my computer skills.",
    "I want to communicate better.",
    "I want to support the team.",
    "I appreciate your feedback.",
    "I will improve next time.",
    "See you tomorrow.",
    "Have a good evening.",
    "Thank you for your time.",
  ],
  "English: Asking for help politely": [
    "May I ask one question?",
    "Could you help me, please?",
    "Could you help me with this task?",
    "Could you explain this part, please?",
    "Could you show me one example?",
    "Could you check my work?",
    "Could you review this document?",
    "Could you teach me how to do it?",
    "Could you give me some advice?",
    "Could you tell me what I should do next?",
    "I need your help.",
    "I need a little support.",
    "I do not understand this yet.",
    "I am still learning.",
    "I want to do it correctly.",
    "I want to improve.",
    "I tried, but I am not sure.",
    "I tried this step, but it did not work.",
    "I made a mistake here.",
    "I am sorry to bother you.",
    "Do you have a moment?",
    "Are you free for five minutes?",
    "When you have time, could you help me?",
    "Please let me know when you are free.",
    "I know you are busy.",
    "I really appreciate your help.",
    "Thank you for your time.",
    "Thank you for explaining.",
    "Thank you for being patient.",
    "That is very helpful.",
    "Now I understand better.",
    "Let me try again.",
    "Can I practice one more time?",
    "Can you correct me if I am wrong?",
    "What is the best way to do this?",
    "What should I learn first?",
    "Which part is most important?",
    "Can you recommend a better method?",
    "Can you send me the instruction?",
    "Can you write the steps for me?",
    "I will follow your advice.",
    "I will practice more.",
    "I will not make the same mistake again.",
    "I will update you after I finish.",
    "Please tell me if I need to change anything.",
    "Please tell me if this is correct.",
    "I want to learn step by step.",
    "Your explanation helps me a lot.",
    "I feel more confident now.",
    "Thank you again for your support.",
    "I hope I can help you next time too.",
  ],
  "English: Phone call basics": [
    "Hello, this is Sokha speaking.",
    "Good morning, this is SkillUp Cambodia.",
    "May I know who is calling, please?",
    "May I ask your name, please?",
    "May I speak to Mr. Dara?",
    "Who would you like to speak to?",
    "Please hold on for a moment.",
    "Please wait a moment.",
    "I will transfer your call.",
    "He is in a meeting now.",
    "She is not available at the moment.",
    "He is out of the office.",
    "She will be back this afternoon.",
    "Would you like to leave a message?",
    "Could you repeat that, please?",
    "Could you speak more slowly, please?",
    "Could you spell your name, please?",
    "Could you give me your phone number?",
    "Could you tell me the reason for your call?",
    "I am sorry, I did not hear that clearly.",
    "I will write that down.",
    "Let me check the information.",
    "I will call you back soon.",
    "He will call you back later.",
    "Can I call you back in ten minutes?",
    "Thank you for calling.",
    "Thank you for your patience.",
    "Have a nice day.",
    "I am calling about the meeting.",
    "I am calling about the document.",
    "I am calling to confirm the appointment.",
    "I would like to ask about your service.",
    "I would like to speak to customer support.",
    "Is this a good time to talk?",
    "I will keep it short.",
    "I have one quick question.",
    "The line is not clear.",
    "Can you hear me clearly?",
    "I think the call disconnected.",
    "Let me call you again.",
    "Please send the details by email.",
    "Please send the address by Telegram.",
    "The appointment is tomorrow at 9 AM.",
    "The meeting is on Monday morning.",
    "I confirm the schedule.",
    "I need to change the time.",
    "I am sorry for the inconvenience.",
    "No problem, thank you.",
    "I understand.",
    "That sounds good.",
    "Talk to you soon.",
    "Goodbye.",
  ],
  "English: Customer complaint response": [
    "I am sorry for the inconvenience.",
    "I am sorry to hear that.",
    "Thank you for letting us know.",
    "Thank you for telling us about the problem.",
    "I understand how you feel.",
    "I understand your concern.",
    "Let me check this for you.",
    "Let me look at the receipt.",
    "Let me check the order number.",
    "Could you explain the problem?",
    "When did this happen?",
    "When did you buy the product?",
    "Do you still have the receipt?",
    "Could you show me the item?",
    "Could you send us a photo?",
    "We will try our best to solve it.",
    "We can exchange it for you.",
    "We can repair it for you.",
    "We can give you a refund.",
    "We can offer another option.",
    "Please give us a few minutes.",
    "Thank you for your patience.",
    "I will talk to my manager.",
    "I will check with the team.",
    "I will update you soon.",
    "We apologize for the mistake.",
    "We will improve our service.",
    "This should not happen again.",
    "Your feedback is important to us.",
    "We appreciate your feedback.",
    "May I have your phone number?",
    "May I have your order number?",
    "May I confirm your name?",
    "Please accept our apology.",
    "I know this is frustrating.",
    "Let us solve this together.",
    "Here is what we can do.",
    "The first option is an exchange.",
    "The second option is a repair.",
    "Which option do you prefer?",
    "I will prepare it now.",
    "I will process the refund.",
    "Please check the new item.",
    "Is everything okay now?",
    "Are you satisfied with this solution?",
    "Thank you for giving us a chance.",
    "Please contact us again if you need help.",
    "We are happy to support you.",
    "Thank you for your understanding.",
    "Have a good day.",
    "We hope to serve you better next time.",
  ],
  "English: Interview strengths and weaknesses": [
    "My greatest strength is that I learn quickly.",
    "I am a responsible person.",
    "I am hardworking.",
    "I am patient with customers.",
    "I can work well with a team.",
    "I can organize my tasks well.",
    "I can finish my work on time.",
    "I am good at following instructions.",
    "I am willing to learn new skills.",
    "I can communicate politely.",
    "I can use basic Excel.",
    "I can prepare simple reports.",
    "I can answer phone calls professionally.",
    "I can handle simple customer problems.",
    "I stay calm under pressure.",
    "I ask questions when I do not understand.",
    "I try to improve every day.",
    "I accept feedback from my manager.",
    "I learn from my mistakes.",
    "I care about work quality.",
    "One weakness I am improving is public speaking.",
    "Sometimes I feel nervous in meetings.",
    "I am practicing to speak more confidently.",
    "I prepare notes before meetings.",
    "I practice English every day.",
    "I am improving my pronunciation.",
    "I am learning to manage my time better.",
    "I used to be slow with Excel.",
    "Now I practice Excel formulas every week.",
    "I used to be shy with customers.",
    "Now I try to greet customers first.",
    "I want to become more confident.",
    "I want to become more professional.",
    "I want to support my team better.",
    "I want to grow with the company.",
    "I believe attitude is very important.",
    "I believe learning is important.",
    "I am not perfect, but I keep improving.",
    "I can handle responsibility.",
    "I can work carefully.",
    "I can learn from senior staff.",
    "I can adapt to new tools.",
    "I can use AI tools to save time.",
    "I can communicate in Khmer and basic English.",
    "I am ready to learn more.",
    "I am ready for new challenges.",
    "I hope to contribute to your company.",
    "I will do my best if I get this opportunity.",
    "Thank you for considering my application.",
    "I would be happy to answer more questions.",
    "Thank you for your time.",
  ],
  "English: Writing a simple work email": [
    "Subject: Request for document",
    "Dear Dara,",
    "I hope you are doing well.",
    "Could you please send me the report?",
    "I need it for the meeting tomorrow.",
    "Please send it before 3 PM if possible.",
    "Thank you for your help.",
    "Best regards,",
    "Sokha",
    "Subject: Follow-up on my request",
    "Dear Dara,",
    "I would like to follow up on my previous message.",
    "Could you please let me know when the file is ready?",
    "Thank you again for your support.",
    "Best regards,",
    "Sokha",
    "Subject: Meeting confirmation",
    "Dear team,",
    "I would like to confirm our meeting tomorrow.",
    "The meeting will start at 10 AM.",
    "Please prepare your updates.",
    "Thank you and see you tomorrow.",
    "Best regards,",
    "Sokha",
    "Subject: Apology for delay",
    "Dear manager,",
    "I am sorry for the delay.",
    "I am still checking the information.",
    "I will send the final file before 5 PM.",
    "Thank you for your understanding.",
    "Best regards,",
    "Sokha",
    "Subject: Request for leave",
    "Dear manager,",
    "I would like to request one day of leave.",
    "The date is Friday, 12 May.",
    "I will finish my urgent tasks before that day.",
    "Thank you for considering my request.",
    "Best regards,",
    "Sokha",
    "Please find the file attached.",
    "Please let me know if you have any questions.",
    "Please let me know if anything needs to be changed.",
    "I have attached the document for your review.",
    "I will update you as soon as possible.",
    "Thank you for your quick response.",
    "Thank you for your patience.",
    "I appreciate your support.",
    "I look forward to your reply.",
    "Could you please confirm?",
    "Could you please review this?",
    "Could you please approve this request?",
    "Have a good day.",
  ],
  "English: Money and price conversation": [
    "How much is this?",
    "How much does it cost?",
    "What is the price?",
    "The price is 10 dollars.",
    "The total price is 15 dollars.",
    "It is a little expensive.",
    "It is affordable.",
    "Can you give me a discount?",
    "Can you make it cheaper?",
    "What is your best price?",
    "I can give you 10 percent off.",
    "I can give you a small discount.",
    "This is the final price.",
    "This price includes delivery.",
    "This price does not include delivery.",
    "Do you accept cash?",
    "Do you accept QR payment?",
    "Can I pay by ABA?",
    "Can I pay by cash?",
    "Can I pay later?",
    "Please scan this QR code.",
    "Please send me the receipt.",
    "Here is your receipt.",
    "Here is your change.",
    "I paid already.",
    "The payment is successful.",
    "The payment did not work.",
    "Please try again.",
    "I want to buy two pieces.",
    "I want to order one more.",
    "Do you have a cheaper option?",
    "Do you have a better option?",
    "Do you have this in another size?",
    "Do you have this in another color?",
    "Can you deliver it today?",
    "How much is the delivery fee?",
    "Delivery is free.",
    "Delivery costs two dollars.",
    "I want to compare prices.",
    "This one is within my budget.",
    "This one is over my budget.",
    "I need to think about it.",
    "I will come back later.",
    "I will take this one.",
    "Please pack it for me.",
    "Can I return it if there is a problem?",
    "Can I exchange it later?",
    "There is a one-week warranty.",
    "There is a one-month warranty.",
    "Thank you for your purchase.",
    "Please come again.",
  ],
  "English: Pronunciation confidence": [
    "I am improving my English every day.",
    "I want to speak clearly.",
    "I want to speak confidently.",
    "Please speak slowly.",
    "Please repeat that.",
    "Could you say that again?",
    "I do not understand yet.",
    "I understand now.",
    "Let me try again.",
    "I need more practice.",
    "My pronunciation is getting better.",
    "I am not afraid to make mistakes.",
    "Mistakes help me learn.",
    "I practice for five minutes every day.",
    "I listen and repeat.",
    "I read out loud.",
    "I record my voice.",
    "I listen to my voice again.",
    "I check difficult words.",
    "I practice slowly first.",
    "Then I speak faster.",
    "Clear speaking is more important than fast speaking.",
    "I can improve step by step.",
    "I can learn one sentence at a time.",
    "I can speak better this week.",
    "I can speak better next month.",
    "Thank you for your patience.",
    "Can you correct my pronunciation?",
    "Can you help me say this word?",
    "How do you pronounce this word?",
    "Where is the stress in this word?",
    "This word is difficult for me.",
    "This sound is difficult for me.",
    "I will practice this sound.",
    "I will practice this sentence.",
    "I will speak with confidence.",
    "I will not give up.",
    "English takes time.",
    "Practice makes progress.",
    "Small practice every day is powerful.",
    "I am proud of my progress.",
    "I feel more confident now.",
    "I can introduce myself.",
    "I can answer simple questions.",
    "I can talk to customers.",
    "I can ask for help.",
    "I can make a phone call.",
    "I can write a simple email.",
    "I can learn more phrases.",
    "I can use English at work.",
    "I will keep practicing.",
    "I believe I can improve.",
  ],
};

Object.entries(englishLongSentenceLessons).forEach(([title, sentences]) => {
  if (!lessonContent[title]) return;
  lessonContent[title] = {
    ...lessonContent[title],
    meta: "25 min · 50+ sentences",
    points: sentences,
    homework: [
      "ជ្រើស 10 ប្រយោគ ហើយអានឲ្យច្បាស់ 3 ដង។",
      "ជ្រើស 10 ប្រយោគទៀត ហើយប្តូរពាក្យឲ្យសមនឹងជីវិតពិតរបស់អ្នក។",
      "ថតសំឡេង 1 នាទី ហើយស្តាប់ពាក្យណាដែលមិនទាន់ច្បាស់។",
      "សរសេរ paragraph ខ្លីមួយដោយប្រើ 8 ប្រយោគពីមេរៀននេះ។",
      "ហាត់ជាមួយមិត្តភក្តិ ម្នាក់សួរ ម្នាក់ឆ្លើយ។",
    ],
  };
});

Object.assign(lessonContent, {
  "English for greeting customers": {
    ...lessonContent["English for greeting customers"],
    meta: "12 min · Speaking",
    example: [
      "Staff: Hello, welcome to our shop. How can I help you?",
      "Customer: I am looking for a phone charger.",
      "Staff: Sure. We have two types. This one is cheaper, and this one is faster.",
      "Customer: How much is the fast charger?",
      "Staff: It is 12 dollars. You can pay by cash or QR code.",
      "Customer: I will take one.",
      "Staff: Thank you. Have a nice day.",
    ],
    words: [
      "welcome = សូមស្វាគមន៍",
      "How can I help you? = តើខ្ញុំអាចជួយអ្វីបាន?",
      "cheaper = ថោកជាង",
      "faster = លឿនជាង",
      "pay by cash = បង់ប្រាក់សុទ្ធ",
      "QR code = កូដ QR សម្រាប់បង់ប្រាក់",
    ],
    homework: [
      "សរសេរ dialogue ថ្មីមួយសម្រាប់ហាងកាហ្វេ ឬហាងលក់ទូរស័ព្ទ។",
      "ហាត់និយាយជាមួយមិត្តភក្តិ ដោយម្នាក់ធ្វើជា staff និងម្នាក់ធ្វើជា customer។",
      "ថតសំឡេងខ្លួនឯង 1 នាទី ហើយពិនិត្យ pronunciation។",
    ],
  },
  "English: Daily conversation at work": {
    ...lessonContent["English: Daily conversation at work"],
    meta: "12 min · Speaking",
    example: [
      "Dara: Good morning, Sokha. How are you today?",
      "Sokha: I am good, thank you. I am working on the sales report.",
      "Dara: Do you need any help?",
      "Sokha: Yes, could you please check the numbers for me?",
      "Dara: Sure. When do you need it?",
      "Sokha: Before 3 PM, please. Thank you for your help.",
    ],
    words: [
      "working on = កំពុងធ្វើ",
      "sales report = របាយការណ៍លក់",
      "check the numbers = ពិនិត្យលេខ",
      "before 3 PM = មុនម៉ោង 3 រសៀល",
      "Thank you for your help = អរគុណសម្រាប់ការជួយ",
    ],
    homework: [
      "សរសេរប្រយោគ 5 អំពីការងារដែលអ្នកកំពុងធ្វើថ្ងៃនេះ។",
      "ប្តូរ sales report ទៅជា task ពិតរបស់អ្នក។",
      "ហាត់និយាយ dialogue ខាងលើ 3 ដង ដោយមិនមើលអត្ថបទ។",
    ],
  },
  "English: Asking for help politely": {
    ...lessonContent["English: Asking for help politely"],
    meta: "10 min · Workplace",
    example: [
      "Sokha: Hi Dara, may I ask one question?",
      "Dara: Sure. What is it?",
      "Sokha: I do not understand this Excel formula yet.",
      "Dara: No problem. Which part is difficult?",
      "Sokha: Could you explain this step, please?",
      "Dara: Yes. First, select the cells, then use SUM.",
    ],
    words: [
      "May I ask...? = តើខ្ញុំអាចសួរ...បានទេ?",
      "I do not understand = ខ្ញុំមិនទាន់យល់",
      "formula = រូបមន្ត",
      "Which part is difficult? = តើផ្នែកណាពិបាក?",
      "explain = ពន្យល់",
    ],
    homework: [
      "សរសេរបញ្ហា 3 ដែលអ្នកអាចសុំជំនួយពីមិត្តរួមការងារ។",
      "បង្កើតប្រយោគដោយប្រើ Could you explain... please?",
      "ហាត់និយាយដោយសំឡេងសុភាព មិនលឿនពេក។",
    ],
  },
  "English: Phone call basics": {
    ...lessonContent["English: Phone call basics"],
    meta: "12 min · Office speaking",
    example: [
      "Sokha: Hello, this is Sokha speaking.",
      "Caller: Hello, may I speak to Mr. Dara?",
      "Sokha: May I know who is calling, please?",
      "Caller: This is Lina from ABC Company.",
      "Sokha: Thank you. Mr. Dara is in a meeting now.",
      "Caller: Could you ask him to call me back?",
      "Sokha: Sure. Could you repeat your phone number, please?",
    ],
    words: [
      "This is Sokha speaking = ខ្ញុំ Sokha កំពុងនិយាយ",
      "May I speak to...? = តើខ្ញុំអាចនិយាយជាមួយ...បានទេ?",
      "in a meeting = កំពុងប្រជុំ",
      "call me back = ទូរស័ព្ទត្រឡប់មកខ្ញុំ",
      "repeat = និយាយម្តងទៀត",
    ],
    homework: [
      "សរសេរ phone call script 8 បន្ទាត់សម្រាប់ការិយាល័យ។",
      "ហាត់សុំលេខទូរស័ព្ទដោយសុភាព។",
      "ហាត់និយាយ opening line រហូតដល់ចេញសំឡេងបានធម្មជាតិ។",
    ],
  },
  "English: Customer complaint response": {
    ...lessonContent["English: Customer complaint response"],
    meta: "14 min · Customer service",
    example: [
      "Customer: I bought this yesterday, but it does not work.",
      "Staff: I am sorry for the inconvenience.",
      "Customer: I need a solution today.",
      "Staff: Thank you for letting us know. Let me check the receipt first.",
      "Customer: Here it is.",
      "Staff: We can exchange it for a new one, or we can repair it for you.",
      "Customer: I prefer an exchange.",
      "Staff: Sure. We will prepare it now.",
    ],
    words: [
      "complaint = ការត្អូញត្អែរ",
      "inconvenience = ភាពរំខាន",
      "solution = ដំណោះស្រាយ",
      "receipt = វិក្កយបត្រ",
      "exchange = ប្តូរទំនិញ",
      "repair = ជួសជុល",
    ],
    homework: [
      "សរសេរចម្លើយ complaint មួយសម្រាប់អតិថិជនខឹង។",
      "ត្រូវបញ្ចូល apology, checking step, solution និង closing។",
      "ហាត់និយាយដោយសំឡេងស្ងប់ និងមិនប្រកែក។",
    ],
  },
  "English: Interview strengths and weaknesses": {
    ...lessonContent["English: Interview strengths and weaknesses"],
    meta: "15 min · Career speaking",
    example: [
      "Interviewer: What is your greatest strength?",
      "Candidate: My greatest strength is that I learn quickly.",
      "Candidate: In my last job, I learned Excel reports and helped my team finish work faster.",
      "Interviewer: What is one weakness you are improving?",
      "Candidate: I used to be nervous when speaking in meetings.",
      "Candidate: Now I practice every week and prepare notes before meetings.",
    ],
    words: [
      "greatest strength = ចំណុចខ្លាំងបំផុត",
      "learn quickly = រៀនបានលឿន",
      "weakness = ចំណុចខ្សោយ",
      "nervous = ភ័យ",
      "prepare notes = រៀបចំកំណត់ចំណាំ",
    ],
    homework: [
      "សរសេរ strength 2 និង example ពិត 2។",
      "សរសេរ weakness 1 ដែលអ្នកកំពុងកែលម្អ។",
      "ហាត់ឆ្លើយ interview ក្នុង 60 វិនាទី។",
    ],
  },
  "English: Writing a simple work email": {
    ...lessonContent["English: Writing a simple work email"],
    meta: "12 min · Email",
    example: [
      "Subject: Request for sales report",
      "Dear Dara,",
      "Could you please send me the sales report for this week?",
      "I need it for the team meeting tomorrow morning.",
      "Please let me know if you need any information from me.",
      "Thank you for your help.",
      "Best regards,",
      "Sokha",
    ],
    words: [
      "Subject = ចំណងជើង email",
      "Could you please...? = តើអ្នកអាច...បានទេ?",
      "team meeting = ការប្រជុំក្រុម",
      "Please let me know = សូមប្រាប់ខ្ញុំ",
      "Best regards = ដោយក្តីគោរព",
    ],
    homework: [
      "សរសេរ email សុំឯកសារ 1 ច្បាប់។",
      "សរសេរ follow-up email ប្រសិនបើមិនទាន់បានឆ្លើយ។",
      "ពិនិត្យ spelling និង tone មុនផ្ញើ។",
    ],
  },
  "English: Money and price conversation": {
    ...lessonContent["English: Money and price conversation"],
    meta: "10 min · Sales English",
    example: [
      "Customer: How much is this bag?",
      "Seller: It is 15 dollars.",
      "Customer: Can you give me a discount?",
      "Seller: I can give you 10 percent off.",
      "Customer: Great. Can I pay by QR code?",
      "Seller: Yes, you can scan here.",
    ],
    words: [
      "How much...? = តម្លៃប៉ុន្មាន?",
      "discount = បញ្ចុះតម្លៃ",
      "10 percent off = បញ្ចុះ 10 ភាគរយ",
      "scan here = ស្កេនទីនេះ",
      "total price = តម្លៃសរុប",
    ],
    homework: [
      "សរសេរ conversation លក់ផលិតផលរបស់អ្នក 6 បន្ទាត់។",
      "ប្តូរតម្លៃ និង discount ឲ្យខុសៗគ្នា។",
      "ហាត់និយាយជាមួយមិត្តម្នាក់។",
    ],
  },
  "English: Pronunciation confidence": {
    ...lessonContent["English: Pronunciation confidence"],
    meta: "12 min · Speaking habit",
    example: [
      "Practice sentence 1: I am improving my English every day.",
      "Practice sentence 2: Could you please repeat that slowly?",
      "Practice sentence 3: I want to speak clearly and confidently.",
      "Practice sentence 4: Thank you for your patience.",
    ],
    words: [
      "improving = កំពុងកែលម្អ",
      "repeat = និយាយម្តងទៀត",
      "slowly = យឺតៗ",
      "clearly = ច្បាស់",
      "confidently = ដោយមានទំនុកចិត្ត",
      "patience = ការអត់ធ្មត់",
    ],
    homework: [
      "ថតសំឡេងប្រយោគ 4 ខាងលើ។",
      "ស្តាប់ឡើងវិញ ហើយកត់ពាក្យ 2 ដែលមិនទាន់ច្បាស់។",
      "ហាត់ពាក្យទាំងនោះ 10 ដងក្នុងមួយថ្ងៃ។",
    ],
  },
});

Object.entries(englishLongSentenceLessons).forEach(([title, sentences]) => {
  if (!lessonContent[title]) return;
  lessonContent[title] = {
    ...lessonContent[title],
    meta: "25 min · 50+ sentences",
    points: sentences,
    homework: [
      "ជ្រើស 10 ប្រយោគ ហើយអានឲ្យច្បាស់ 3 ដង។",
      "ជ្រើស 10 ប្រយោគទៀត ហើយប្តូរពាក្យឲ្យសមនឹងជីវិតពិតរបស់អ្នក។",
      "ថតសំឡេង 1 នាទី ហើយស្តាប់ពាក្យណាដែលមិនទាន់ច្បាស់។",
      "សរសេរ paragraph ខ្លីមួយដោយប្រើ 8 ប្រយោគពីមេរៀននេះ។",
      "ហាត់ជាមួយមិត្តភក្តិ ម្នាក់សួរ ម្នាក់ឆ្លើយ។",
    ],
  };
});

function getMiniLessonTemplates(title, category) {
  const base = [
    `មេរៀនទី 1: យល់ពីគោលបំណងសំខាន់របស់ "${title}"`,
    "មេរៀនទី 2: កំណត់ថាជំនាញនេះជួយការងារ ឬជីវិតអ្នកយ៉ាងដូចម្តេច",
    "មេរៀនទី 3: រៀនពាក្យគន្លឹះ 3 ដែលប្រើញឹកញាប់",
    "មេរៀនទី 4: មើលឧទាហរណ៍ងាយមួយមុនអនុវត្ត",
    "មេរៀនទី 5: សរសេរឧទាហរណ៍ផ្ទាល់ខ្លួនមួយ",
    "មេរៀនទី 6: ហាត់អាន ឬអនុវត្តជំហានទីមួយយឺតៗ",
    "មេរៀនទី 7: ពិនិត្យកន្លែងដែលអ្នកនៅតែយល់មិនច្បាស់",
    "មេរៀនទី 8: សួរខ្លួនឯងថា តើខ្ញុំអាចប្រើវាថ្ងៃនេះបានឬអត់",
    "មេរៀនទី 9: បំបែកជំនាញនេះជាជំហានតូចៗ 3",
    "មេរៀនទី 10: អនុវត្តជំហានទីមួយរយៈពេល 5 នាទី",
    "មេរៀនទី 11: កត់ត្រាកំហុសមួយដែលអ្នកបានធ្វើ",
    "មេរៀនទី 12: កែសម្រួលកំហុសនោះដោយប្រើឧទាហរណ៍ថ្មី",
    "មេរៀនទី 13: ប្រៀបធៀបការអនុវត្តលើកទីមួយ និងលើកទីពីរ",
    "មេរៀនទី 14: រៀន shortcut ឬរបៀបធ្វើឲ្យលឿនជាងមុន",
    "មេរៀនទី 15: បង្កើត checklist ខ្លីមួយសម្រាប់ប្រើម្ដងទៀត",
    "មេរៀនទី 16: ហាត់ជាមួយស្ថានភាពពិតមួយ",
    "មេរៀនទី 17: សរសេរពាក្យ ឬជំហានដែលអ្នកត្រូវចងចាំ",
    "មេរៀនទី 18: សុំ feedback ពីមិត្ត ឬមិត្តរួមការងារ",
    "មេរៀនទី 19: កែសម្រួលការអនុវត្តតាម feedback",
    "មេរៀនទី 20: សាកល្បងអនុវត្តដោយមិនមើលគំរូ",
    "មេរៀនទី 21: វាស់ពេលវេលាថាអ្នកធ្វើបានលឿនប៉ុន្មាន",
    "មេរៀនទី 22: កំណត់ចំណុចដែលអាចធ្វើឲ្យលឿនជាងមុន",
    "មេរៀនទី 23: រៀបចំ template ឬ script ផ្ទាល់ខ្លួន",
    "មេរៀនទី 24: សាកប្រើ template នោះជាមួយករណីថ្មី",
    "មេរៀនទី 25: រៀនសម្គាល់កំហុសដែលគេធ្វើញឹកញាប់",
    "មេរៀនទី 26: សរសេររបៀបជៀសវាងកំហុសទាំងនោះ",
    "មេរៀនទី 27: អនុវត្តជាភាសាខ្មែរ មុនប្តូរទៅ English ឬការងារពិត",
    "មេរៀនទី 28: ប្តូរឧទាហរណ៍ឲ្យសមនឹងស្ថានភាពរបស់អ្នក",
    "មេរៀនទី 29: បង្កើត scenario ពិបាកមួយសម្រាប់ហាត់",
    "មេរៀនទី 30: ដោះស្រាយ scenario នោះជាជំហានៗ",
    "មេរៀនទី 31: សរសេរចម្លើយ ឬលទ្ធផលចុងក្រោយឲ្យស្អាត",
    "មេរៀនទី 32: ពិនិត្យថាលទ្ធផលច្បាស់ សាមញ្ញ និងមានប្រយោជន៍ឬអត់",
    "មេរៀនទី 33: កាត់ពាក្យដែលមិនចាំបាច់ចេញ",
    "មេរៀនទី 34: បន្ថែមព័ត៌មានដែលអ្នកអាន ឬអ្នកស្តាប់ត្រូវការ",
    "មេរៀនទី 35: ហាត់បង្ហាញលទ្ធផលក្នុង 30 វិនាទី",
    "មេរៀនទី 36: ហាត់បង្ហាញលទ្ធផលក្នុង 1 នាទី",
    "មេរៀនទី 37: បង្កើត version សម្រាប់ beginner",
    "មេរៀនទី 38: បង្កើត version សម្រាប់ការងារ professional",
    "មេរៀនទី 39: ប្រើ AI ឬ tool ណាមួយជួយពិនិត្យលទ្ធផល",
    "មេរៀនទី 40: កែចម្លើយ AI ឲ្យសមនឹងស្ថានភាពពិត",
    "មេរៀនទី 41: កត់ត្រាពាក្យថ្មី ឬគំនិតថ្មី 5",
    "មេរៀនទី 42: ធ្វើ mini test ដោយបិទគំរូ ហើយអនុវត្តឡើងវិញ",
    "មេរៀនទី 43: ពិនិត្យពិន្ទុខ្លួនឯងពី 1 ដល់ 5",
    "មេរៀនទី 44: កំណត់ចំណុចមួយដែលត្រូវកែលម្អថ្ងៃស្អែក",
    "មេរៀនទី 45: បង្កើត habit តូចមួយសម្រាប់រៀនជំនាញនេះរាល់ថ្ងៃ",
    "មេរៀនទី 46: អនុវត្ត habit នោះ 5 នាទី",
    "មេរៀនទី 47: ប្រើជំនាញនេះក្នុងការងារ ឬជីវិតពិតមួយដង",
    "មេរៀនទី 48: កត់លទ្ធផលថាជួយអ្វីបានខ្លះ",
    "មេរៀនទី 49: បង្រៀនមិត្តម្នាក់អំពីអ្វីដែលអ្នកបានរៀន",
    "មេរៀនទី 50: សង្ខេបមេរៀនទាំងមូលជា 5 bullet points",
  ];

  const categoryTips = {
    English: "ផ្តោតលើការនិយាយ ចងចាំប្រយោគ និង pronunciation",
    Excel: "ផ្តោតលើតារាង រូបមន្ត ការត្រងទិន្នន័យ និងរបាយការណ៍",
    AI: "ផ្តោតលើ prompt, context, checking និងការប្រើ AI ដោយមានទំនួលខុសត្រូវ",
    Business: "ផ្តោតលើអតិថិជន ការលក់ តម្លៃ និងការគ្រប់គ្រងអាជីវកម្មតូច",
    Career: "ផ្តោតលើ CV, interview, promotion និង professional behavior",
    Money: "ផ្តោតលើថវិកា សន្សំ បំណុល និងការសម្រេចចិត្តចាយប្រាក់",
    Productivity: "ផ្តោតលើ planning, focus, habit និងការធ្វើការឲ្យលឿន",
    Communication: "ផ្តោតលើការនិយាយ ស្តាប់ សរសេរ និង feedback",
  };

  return base.map((item) => `${item} · ${categoryTips[category] || "អនុវត្តឲ្យសាមញ្ញ និងប្រើបានពិត"}`);
}

function ensureFiftyMiniLessons(title, lesson) {
  const category = getLessonCategory(title, lesson.meta || "");
  const existing = Array.isArray(lesson.points) ? lesson.points : [];
  const needed = Math.max(0, 50 - existing.length);
  if (needed === 0) return lesson;
  const templates = getMiniLessonTemplates(title, category).slice(0, needed);
  return {
    ...lesson,
    meta: category === "English" ? "25 min · 50+ sentences" : "30 min · 50 mini-lessons",
    points: [...existing, ...templates],
    homework: Array.isArray(lesson.homework) && lesson.homework.length > 0
      ? lesson.homework
      : [
          "បញ្ចប់ mini-lessons 10 ដំបូងថ្ងៃនេះ។",
          "ជ្រើស 5 ចំណុចដែលសំខាន់បំផុត ហើយអនុវត្តក្នុងជីវិតពិត។",
          "កត់ចំណុចដែលមិនទាន់យល់ ហើយត្រឡប់មករៀនម្ដងទៀត។",
        ],
  };
}

function fillList(element, items) {
  element.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    element.appendChild(li);
  });
}

function fillParagraphs(element, items) {
  element.innerHTML = "";
  items.forEach((item) => {
    const paragraph = document.createElement("p");
    const [speaker, text] = item.includes(": ") ? item.split(/: (.*)/s) : ["", item];
    if (speaker && text) {
      const strong = document.createElement("strong");
      strong.textContent = `${speaker}: `;
      paragraph.append(strong, text);
    } else {
      paragraph.textContent = item;
    }
    element.appendChild(paragraph);
  });
}

function toggleLessonSection(sectionId, contentId, items, renderer = fillList) {
  const section = document.querySelector(sectionId);
  const content = document.querySelector(contentId);
  const hasItems = Array.isArray(items) && items.length > 0;
  section.classList.toggle("hidden", !hasItems);
  if (hasItems) renderer(content, items);
}

function openLesson(title) {
  const lesson = ensureFiftyMiniLessons(title, lessonContent[title] || fallbackLesson);
  document.querySelector("#lesson-detail-title").textContent = title;
  document.querySelector("#lesson-detail-meta").textContent = lesson.meta;
  document.querySelector("#lesson-detail-plan").textContent = lesson.plan;
  document.querySelector("#lesson-detail-goal").textContent = lesson.goal;
  document.querySelector("#lesson-detail-quiz").textContent = lesson.quiz;
  fillList(document.querySelector("#lesson-detail-points"), lesson.points);
  fillList(document.querySelector("#lesson-detail-practice"), lesson.practice);
  toggleLessonSection("#lesson-example-section", "#lesson-detail-example", lesson.example, fillParagraphs);
  toggleLessonSection("#lesson-words-section", "#lesson-detail-words", lesson.words);
  toggleLessonSection("#lesson-homework-section", "#lesson-detail-homework", lesson.homework);
  showScreen("lesson-detail");
}

document.querySelectorAll("[data-lesson]").forEach((button) => {
  button.addEventListener("click", () => openLesson(button.dataset.lesson));
});

function getLessonCategory(title, meta) {
  const text = `${title} ${meta}`.toLowerCase();
  const normalizedTitle = title.toLowerCase();
  const knownCategories = ["English", "Excel", "AI", "Business", "Career", "Money", "Productivity", "Communication"];
  const explicitCategory = knownCategories.find((category) => normalizedTitle.startsWith(`${category.toLowerCase()}:`));
  if (explicitCategory) return explicitCategory;
  if (normalizedTitle.startsWith("english")) return "English";
  if (text.includes("excel") || text.includes("computer")) return "Excel";
  if (text.includes("ai")) return "AI";
  if (text.includes("career") || text.includes("promotion") || text.includes("interview") || text.includes("cv")) {
    return "Career";
  }
  if (text.includes("money") || text.includes("budget") || text.includes("fund") || text.includes("invoice")) {
    return "Money";
  }
  if (
    text.includes("productivity") ||
    text.includes("habit") ||
    text.includes("goal") ||
    text.includes("planning") ||
    text.includes("problem")
  ) {
    return "Productivity";
  }
  if (text.includes("communication") || text.includes("email") || text.includes("teamwork") || text.includes("phone")) {
    return "Communication";
  }
  if (text.includes("business") || text.includes("marketing") || text.includes("customer") || text.includes("sales")) {
    return "Business";
  }
  return "All";
}

const categoryLessonTopics = {
  English: [
    "Self introduction for beginners",
    "Daily greetings and polite words",
    "Talking about family",
    "Talking about your job",
    "Talking about school",
    "Talking about your hometown",
    "Asking simple questions",
    "Answering simple questions",
    "Speaking with customers",
    "Speaking with coworkers",
    "Phone conversation practice",
    "Asking for directions",
    "Ordering food and drinks",
    "Shopping conversation",
    "Talking about prices",
    "Talking about time",
    "Making appointments",
    "Cancelling appointments politely",
    "Saying sorry professionally",
    "Saying thank you naturally",
    "Giving opinions",
    "Agreeing and disagreeing",
    "Explaining a problem",
    "Asking for help",
    "Giving instructions",
    "Talking about plans",
    "Talking about goals",
    "Interview introduction",
    "Interview experience answers",
    "Interview confidence practice",
    "Writing short messages",
    "Writing work email",
    "Reading simple announcements",
    "Presentation opening",
    "Presentation closing",
    "Meeting vocabulary",
    "Teamwork phrases",
    "Customer complaint phrases",
    "Hotel and travel English",
    "Bank and payment English",
    "Health and appointment English",
    "Pronunciation practice",
    "Listening practice",
    "Shadowing short sentences",
    "Common verbs at work",
    "Common adjectives",
    "Common mistakes Khmer speakers make",
    "Speaking faster with confidence",
    "One-minute speaking challenge",
    "Two-minute speaking challenge",
  ],
  Excel: [
    "Spreadsheet basics",
    "Rows columns and cells",
    "Formatting clean tables",
    "SUM formula",
    "AVERAGE formula",
    "MIN and MAX formula",
    "COUNT and COUNTA",
    "Basic subtraction and multiplication",
    "Percentage calculation",
    "Currency formatting",
    "Date formatting",
    "Sorting data",
    "Filtering data",
    "Freeze panes",
    "Data validation basics",
    "Drop-down list",
    "Conditional formatting",
    "Highlight overdue tasks",
    "Simple sales table",
    "Expense tracker",
    "Monthly budget sheet",
    "Attendance sheet",
    "Inventory list",
    "Customer list",
    "Invoice table",
    "Print setup",
    "Page layout",
    "Export to PDF",
    "Find and replace",
    "Remove duplicates",
    "Text to columns",
    "Basic charts",
    "Bar chart",
    "Pie chart",
    "Line chart",
    "Dashboard basics",
    "IF formula",
    "SUMIF formula",
    "COUNTIF formula",
    "VLOOKUP idea",
    "XLOOKUP idea",
    "Pivot table idea",
    "Protect sheet",
    "Clean messy data",
    "Keyboard shortcuts",
    "Report checklist",
    "Daily task tracker",
    "Weekly work report",
    "Small business sales report",
    "Excel practice test",
  ],
  AI: [
    "What AI can help with",
    "AI safety basics",
    "Writing clear prompts",
    "Adding context to prompts",
    "Asking for step-by-step answers",
    "Checking AI answers",
    "Using AI for English practice",
    "Using AI for email writing",
    "Using AI for Excel help",
    "Using AI for reports",
    "Using AI for business ideas",
    "Using AI for marketing posts",
    "Using AI for customer replies",
    "Using AI for study plans",
    "Using AI for interview practice",
    "Prompt for summaries",
    "Prompt for translation",
    "Prompt for correction",
    "Prompt for brainstorming",
    "Prompt for planning",
    "Prompt for comparing options",
    "Prompt for role play",
    "Prompt for checklist",
    "Prompt for table output",
    "Prompt for Khmer explanation",
    "Prompt for beginner explanation",
    "Prompt for professional tone",
    "AI mistakes to avoid",
    "Private data safety",
    "Do not share passwords",
    "AI for daily productivity",
    "AI for habit tracking",
    "AI for learning faster",
    "AI for small business owners",
    "AI for freelancers",
    "AI for students",
    "AI for office workers",
    "AI for career roadmap",
    "AI coach conversation",
    "AI meeting notes",
    "AI content calendar",
    "AI sales script",
    "AI budget ideas",
    "AI customer FAQ",
    "AI lesson generator",
    "AI image ideas",
    "AI presentation outline",
    "AI resume improvement",
    "AI practice challenge",
    "Future skills with AI",
  ],
  Business: [
    "Business mindset basics",
    "Finding customer problems",
    "Choosing a simple product",
    "Understanding target customers",
    "Writing a value proposition",
    "Pricing basics",
    "Cost and profit",
    "Simple bookkeeping",
    "Daily sales record",
    "Stock management",
    "Supplier communication",
    "Customer service basics",
    "Handling complaints",
    "Building customer trust",
    "Creating Facebook posts",
    "Product photo checklist",
    "Writing captions",
    "Running simple promotions",
    "Discount strategy",
    "Loyal customers",
    "Referral ideas",
    "Delivery planning",
    "Packaging basics",
    "Online order process",
    "Replying to inbox messages",
    "Sales script",
    "Upselling politely",
    "Cross-selling basics",
    "Cash flow basics",
    "Separating personal and business money",
    "Weekly business review",
    "Monthly business goals",
    "Competitor checking",
    "Improving product quality",
    "Service quality checklist",
    "Business habit tracker",
    "Time management for sellers",
    "Small team communication",
    "Hiring first helper",
    "Training staff",
    "Simple SOP",
    "Customer feedback form",
    "Business risk basics",
    "Scam prevention for sellers",
    "Negotiation basics",
    "Business English phrases",
    "Local market research",
    "Basic branding",
    "Growth plan",
    "Business practice test",
  ],
  Career: [
    "Career goal setting",
    "Understanding your current role",
    "Skill gap analysis",
    "Building a learning plan",
    "Writing a strong CV",
    "CV summary",
    "CV experience section",
    "CV skills section",
    "Cover letter basics",
    "Job search strategy",
    "Interview preparation",
    "Tell me about yourself",
    "Strengths and weaknesses",
    "Answering salary questions",
    "Asking questions in interview",
    "Follow-up message after interview",
    "First week at new job",
    "Professional behavior",
    "Workplace communication",
    "Office etiquette",
    "Punctuality habit",
    "Taking responsibility",
    "Receiving feedback",
    "Asking for feedback",
    "Promotion plan",
    "Showing work results",
    "Weekly achievement report",
    "Learning from seniors",
    "Building confidence",
    "Networking basics",
    "LinkedIn profile basics",
    "Personal branding",
    "Freelancer profile",
    "Portfolio basics",
    "Leadership basics",
    "Supervising small teams",
    "Problem solving at work",
    "Decision making",
    "Conflict management",
    "Meeting participation",
    "Presentation skills",
    "Time management at work",
    "Email professionalism",
    "AI for career growth",
    "Career roadmap",
    "Cashier to admin path",
    "Admin to supervisor path",
    "Office worker upgrade",
    "Career review",
    "Career practice test",
  ],
  Money: [
    "Money mindset",
    "Tracking daily spending",
    "Needs and wants",
    "Budget basics",
    "50 30 20 rule",
    "Emergency fund",
    "Saving small amounts",
    "Weekly saving plan",
    "Monthly saving goal",
    "Avoiding impulse buying",
    "Comparing prices",
    "Understanding discounts",
    "Debt basics",
    "Paying debt step by step",
    "Avoiding bad debt",
    "Income and expense sheet",
    "Family budget",
    "Business budget",
    "Cash flow basics",
    "Separating money envelopes",
    "Bank account basics",
    "QR payment safety",
    "Online scam prevention",
    "Planning big purchases",
    "Buying phone wisely",
    "Transport cost planning",
    "Food cost planning",
    "Rent planning",
    "Utility bills planning",
    "Education saving",
    "Health saving",
    "Insurance idea",
    "Extra income ideas",
    "Freelance income",
    "Small business income",
    "Negotiating salary",
    "Promotion and income",
    "Money conversation English",
    "Invoice basics",
    "Receipt basics",
    "Profit calculation",
    "Break-even idea",
    "Investing basics idea",
    "Risk and reward",
    "Financial goals",
    "Monthly money review",
    "Money habit tracker",
    "Money mistakes",
    "Money confidence",
    "Money practice test",
  ],
  Productivity: [
    "Daily planning",
    "Top 3 tasks",
    "Weekly planning",
    "Monthly planning",
    "Focus timer",
    "Pomodoro method",
    "Avoiding distractions",
    "Phone control",
    "Morning routine",
    "Evening review",
    "Habit tracker",
    "Building small habits",
    "Breaking bad habits",
    "Goal setting",
    "90-day plan",
    "Task prioritization",
    "Urgent vs important",
    "Checklist method",
    "Work faster with templates",
    "Keyboard shortcuts",
    "Batching tasks",
    "Reducing repeated work",
    "Clean workspace",
    "Digital file organization",
    "Email management",
    "Meeting preparation",
    "Taking notes",
    "Remembering tasks",
    "Using calendar",
    "Using reminders",
    "Energy management",
    "Rest and recovery",
    "Learning schedule",
    "5-minute learning habit",
    "Deep work basics",
    "Saying no politely",
    "Avoiding procrastination",
    "Starting difficult tasks",
    "Finishing tasks",
    "Reviewing results",
    "Improving process",
    "Problem solving",
    "5 Why method",
    "Decision checklist",
    "AI for productivity",
    "Automating simple work",
    "Work speed challenge",
    "Focus challenge",
    "Weekly productivity review",
    "Productivity practice test",
  ],
  Communication: [
    "Communication basics",
    "Listening carefully",
    "Speaking clearly",
    "Asking good questions",
    "Giving short answers",
    "Explaining problems",
    "Explaining solutions",
    "Polite Khmer workplace words",
    "Polite English workplace words",
    "Customer greetings",
    "Customer complaint response",
    "Phone call etiquette",
    "Email tone",
    "Telegram message etiquette",
    "Meeting communication",
    "Giving updates",
    "Asking for feedback",
    "Giving feedback",
    "Receiving feedback",
    "Saying sorry",
    "Saying thank you",
    "Disagreeing politely",
    "Negotiation basics",
    "Persuasion basics",
    "Sales conversation",
    "Team communication",
    "Conflict resolution",
    "Speaking with manager",
    "Speaking with coworkers",
    "Speaking with customers",
    "Presentation opening",
    "Presentation body",
    "Presentation closing",
    "Body language",
    "Voice confidence",
    "Storytelling basics",
    "Writing clear messages",
    "Writing instructions",
    "Writing reports",
    "Summarizing information",
    "Explaining data",
    "Cross-cultural communication",
    "Interview communication",
    "Networking conversation",
    "Public speaking fear",
    "One-minute speaking",
    "Two-minute speaking",
    "Communication mistakes",
    "Daily communication habit",
    "Communication practice test",
  ],
};

function createGeneratedLessons() {
  const list = document.querySelector(".lesson-list");
  if (!list || list.dataset.generated === "true") return;
  const icons = {
    English: "EN",
    Excel: "EX",
    AI: "AI",
    Business: "BS",
    Career: "CR",
    Money: "$",
    Productivity: "PD",
    Communication: "CM",
  };

  Object.entries(categoryLessonTopics).forEach(([category, topics]) => {
    topics.forEach((topic, index) => {
      const title = `${category}: ${String(index + 1).padStart(2, "0")} ${topic}`;
      if (lessonContent[title]) return;
      lessonContent[title] = {
        meta: category === "English" ? "25 min · 50+ sentences" : "30 min · 50 mini-lessons",
        plan: index < 35 ? "Free" : "Premium",
        goal: `រៀន "${topic}" ក្នុងផ្នែក ${category} ដោយបំបែកជា 50 ចំណុចតូចៗ ងាយយល់ និងអាចអនុវត្តបាន។`,
        points: [],
        practice: [
          "អានចំណុចរៀន 10 ដំបូង ហើយកត់ពាក្យសំខាន់ៗ។",
          "ជ្រើសចំណុច 3 ដែលអ្នកអាចអនុវត្តថ្ងៃនេះបានភ្លាម។",
          "ត្រឡប់មករៀនបន្តនៅថ្ងៃស្អែក ដើម្បីបញ្ចប់ទាំង 50។",
        ],
        quiz: `តើចំណុចណាសំខាន់បំផុតក្នុងមេរៀន ${topic}?`,
      };

      const article = document.createElement("article");
      if (index >= 35) article.className = "locked";
      article.innerHTML = `
        <span>${icons[category]}</span>
        <div>
          <h3>${title}</h3>
          <p>${category === "English" ? "25 min · 50+ sentences" : "30 min · 50 mini-lessons"}</p>
        </div>
      `;
      list.appendChild(article);
    });
  });

  list.dataset.generated = "true";
}

createGeneratedLessons();

document.querySelectorAll(".lesson-list article").forEach((article) => {
  article.setAttribute("role", "button");
  article.setAttribute("tabindex", "0");
  const title = article.querySelector("h3")?.textContent.trim() || "";
  const meta = article.querySelector("p")?.textContent.trim() || "";
  article.dataset.category = getLessonCategory(title, meta);
  const metaElement = article.querySelector("p");
  if (metaElement) {
    metaElement.textContent =
      article.dataset.category === "English" ? "25 min · 50+ sentences" : "30 min · 50 mini-lessons";
  }
  article.addEventListener("click", () => {
    if (title) openLesson(title);
  });
  article.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    article.click();
  });
});

document.querySelectorAll(".lesson-categories button").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.textContent.trim();
    document
      .querySelectorAll(".lesson-categories button")
      .forEach((item) => item.classList.toggle("active", item === button));

    document.querySelector(".lesson-feature").classList.toggle("hidden", category !== "All" && category !== "English");

    document.querySelectorAll(".lesson-list article").forEach((article) => {
      const shouldShow = category === "All" || article.dataset.category === category;
      article.classList.toggle("hidden", !shouldShow);
    });
  });
});

document.querySelector("#complete-lesson").addEventListener("click", () => {
  completeCurrentLesson();
  document.querySelector("#complete-lesson").textContent = "Completed";
  showScreen("progress");
});

const coachPromptGroups = [
  {
    title: "📚 ការសិក្សា",
    prompts: [
      "ជួយធ្វើផែនការរៀន 30 ថ្ងៃ",
      "បង្កើត study schedule ប្រចាំថ្ងៃ",
      "ជួយចងចាំមេរៀននេះ",
      "សង្ខេបមេរៀននេះឲ្យងាយយល់",
      "បង្កើត quiz 10 សំណួរ",
      "បង្រៀនខ្ញុំដូចក្មេងអាយុ 10 ឆ្នាំ",
      "ជួយត្រៀមប្រឡងក្នុង 7 ថ្ងៃ",
      "បង្កើត flashcards មេរៀននេះ",
      "ជួយអានលឿន",
      "បង្រៀនគណិតវិទ្យាជំហានៗ",
      "ជួយសរសេរអត្ថបទ",
      "កែ grammar អង់គ្លេស",
      "បង្រៀន IELTS speaking",
      "បង្កើត vocabulary 20 ពាក្យ",
      "ជួយធ្វើ presentation",
    ],
  },
  {
    title: "💼 ការងារ",
    prompts: [
      "បង្កើត To-do list ថ្ងៃនេះ",
      "ជួយគ្រប់គ្រងពេលវេលា",
      "សរសេរ email professional",
      "បង្កើត CV ទំនើប",
      "ជួយត្រៀម interview",
      "ផ្តល់ idea អាជីវកម្មថ្មី",
      "ជួយ productivity ខ្ញុំ",
      "បង្កើត weekly work plan",
      "ជួយសម្រេចចិត្តរឿងការងារ",
      "រៀបចំ priority tasks",
    ],
  },
  {
    title: "💪 សុខភាព",
    prompts: [
      "បង្កើត workout plan 30 ថ្ងៃ",
      "ផែនការកាត់បន្ថយទម្ងន់",
      "Meal plan សុខភាពល្អ",
      "Morning exercise 15 នាទី",
      "ជួយគេងឲ្យល្អ",
      "Stress relief plan",
      "Meditation 10 នាទី",
      "Habit ផឹកទឹក",
      "Walking challenge 7 ថ្ងៃ",
      "Home workout no equipment",
    ],
  },
  {
    title: "🧠 អភិវឌ្ឍខ្លួន",
    prompts: [
      "បង្កើត discipline plan",
      "ជួយបំបាត់ការខ្ជិល",
      "បង្កើន self-confidence",
      "Positive mindset training",
      "Public speaking practice",
      "Leadership coaching",
      "Habit tracker",
      "Goal setting 2026",
      "Daily motivation",
      "Confidence challenge 7 ថ្ងៃ",
    ],
  },
  {
    title: "💰 ហិរញ្ញវត្ថុ",
    prompts: [
      "បង្កើត budget ខែនេះ",
      "ផែនការសន្សំប្រាក់",
      "គ្រប់គ្រងចំណាយប្រចាំថ្ងៃ",
      "Debt payoff strategy",
      "Side hustle ideas",
      "រកវិធីរកប្រាក់ online",
      "Money habits ល្អ",
      "Emergency fund plan",
      "បែងចែកប្រាក់ខែ",
      "Financial goals 1 ឆ្នាំ",
    ],
  },
  {
    title: "❤️ ទំនាក់ទំនង",
    prompts: [
      "ជួយនិយាយល្អជាមួយគេ",
      "ដោះស្រាយជម្លោះស្នេហា",
      "Tips សម្រាប់ relationship ល្អ",
      "Improve communication skills",
      "Conversation starter ideas",
      "How to apologize properly",
      "Build trust tips",
      "Friendship advice",
      "Better listening skills",
      "Romantic message ideas",
    ],
  },
  {
    title: "🎯 ជីវិតប្រចាំថ្ងៃ",
    prompts: [
      "Daily planner ថ្ងៃនេះ",
      "Cleaning routine ផ្ទះ",
      "Shopping list planner",
      "Travel checklist",
      "Organize room plan",
      "Sunday reset routine",
      "Time blocking ថ្ងៃនេះ",
      "Minimalist lifestyle tips",
      "Better morning routine",
      "Better night routine",
    ],
  },
  {
    title: "📱 Social Media / Content",
    prompts: [
      "TikTok content ideas",
      "Facebook post ideas",
      "Caption ស្អាតៗ",
      "Personal brand strategy",
      "Grow followers tips",
      "YouTube ideas",
      "Viral content ideas",
      "Content calendar 30 ថ្ងៃ",
      "Reel script ideas",
      "Marketing plan online",
    ],
  },
  {
    title: "😌 Mental Health",
    prompts: [
      "Calm anxiety now",
      "Overthinking help",
      "Motivation when sad",
      "Confidence after failure",
      "Heal heartbreak tips",
      "Self-love routine",
      "Relaxing routine tonight",
      "Stop negative thoughts",
      "Burnout recovery plan",
      "Find life purpose prompts",
    ],
  },
  {
    title: "🔥 Success Mode",
    prompts: [
      "Coach me like millionaire",
      "Push me hard today",
      "Make me unstoppable",
      "30-day success challenge",
      "Build my dream life plan",
    ],
  },
];

function renderCoachPrompts() {
  const grid = document.querySelector("#coach-prompt-grid");
  if (!grid || grid.dataset.rendered === "true") return;
  let index = 1;
  coachPromptGroups.forEach((group) => {
    const section = document.createElement("div");
    section.className = "coach-prompt-group";
    const heading = document.createElement("h4");
    heading.textContent = group.title;
    section.appendChild(heading);

    group.prompts.forEach((prompt) => {
      const button = document.createElement("button");
      button.className = "coach-prompt";
      button.type = "button";
      button.innerHTML = `<span>${index}</span><strong>${prompt}</strong>`;
      button.addEventListener("click", () => {
        const input = document.querySelector(".chat-form input");
        document.querySelector("#coach-prompt-library")?.classList.add("hidden");
        input.value = `act as my AI Coach: ${prompt}`;
        input.focus();
      });
      section.appendChild(button);
      index += 1;
    });
    grid.appendChild(section);
  });
  grid.dataset.rendered = "true";
}

renderCoachPrompts();

document.querySelector("#coach-library-toggle").addEventListener("click", () => {
  const library = document.querySelector("#coach-prompt-library");
  const input = document.querySelector(".chat-form input");
  library.classList.toggle("hidden");
  input.value = "act as my AI Coach: ";
  input.focus();
});

function getCoachReply(question) {
  const text = question.toLowerCase();
  const cleanText = text.replace("act as my ai coach:", "").trim();
  const isKhmer = /[\u1780-\u17ff]/.test(question);
  const reply = (km, en) => (isKhmer ? km : en);

  if (cleanText.includes("30 ថ្ងៃ") || cleanText.includes("30-day") || cleanText.includes("30 day")) {
    return reply(
      "ផែនការរៀន 30 ថ្ងៃ៖ ថ្ងៃ 1-5 រៀនមូលដ្ឋាន និងពាក្យសំខាន់ៗ, ថ្ងៃ 6-10 អនុវត្តលំហាត់ខ្លីៗ, ថ្ងៃ 11-15 សង្ខេបមេរៀន និងបង្កើត quiz, ថ្ងៃ 16-20 ហាត់ប្រើក្នុងស្ថានភាពពិត, ថ្ងៃ 21-25 រំលឹកចំណុចខ្សោយ, ថ្ងៃ 26-30 ធ្វើ mini project និងវាស់លទ្ធផល។ រៀន 25 នាទីក្នុងមួយថ្ងៃ។",
      "30-day learning plan: Days 1-5 learn the basics and key terms, Days 6-10 do short exercises, Days 11-15 summarize and create quizzes, Days 16-20 apply it in real situations, Days 21-25 review weak points, and Days 26-30 complete a mini project and measure progress. Study 25 minutes per day."
    );
  }

  if (cleanText.includes("study schedule") || cleanText.includes("schedule ប្រចាំថ្ងៃ")) {
    return reply(
      "Study schedule ប្រចាំថ្ងៃ៖ ព្រឹក 10 នាទីរំលឹកមេរៀនចាស់, ថ្ងៃត្រង់ 15 នាទីរៀនចំណុចថ្មី, ល្ងាច 25 នាទីអនុវត្តលំហាត់, មុនគេង 5 នាទីសង្ខេប។ បើរវល់ សូមរក្សា minimum 5 នាទីក្នុងមួយថ្ងៃ។",
      "Daily study schedule: Morning 10 minutes to review old lessons, lunch time 15 minutes to learn one new point, evening 25 minutes for practice, and before bed 5 minutes to summarize. If busy, keep a minimum of 5 minutes per day."
    );
  }

  if (cleanText.includes("ចងចាំ") || cleanText.includes("remember")) {
    return reply(
      "ដើម្បីចងចាំមេរៀន៖ 1) សង្ខេបជា 5 bullet points 2) បង្កើត flashcards 3) រំលឹកក្រោយ 1 ថ្ងៃ, 3 ថ្ងៃ, 7 ថ្ងៃ 4) បង្រៀនមិត្តម្នាក់ 5) ធ្វើ quiz ខ្លីៗដោយមិនមើលចម្លើយ។",
      "To remember this lesson: 1) Summarize it into 5 bullet points, 2) Create flashcards, 3) Review after 1 day, 3 days, and 7 days, 4) Teach it to a friend, and 5) Take a short quiz without looking at the answers."
    );
  }

  if (cleanText.includes("សង្ខេប") || cleanText.includes("summarize")) {
    return reply(
      "វិធីសង្ខេបងាយយល់៖ សរសេរ 1) មេរៀននេះនិយាយអំពីអ្វី 2) ចំណុចសំខាន់ 3 3) ឧទាហរណ៍មួយ 4) អ្វីដែលត្រូវអនុវត្តថ្ងៃនេះ 5) សំណួរមួយសម្រាប់ពិនិត្យខ្លួនឯង។",
      "Simple summary format: Write 1) What the lesson is about, 2) 3 key points, 3) one example, 4) one action to practice today, and 5) one question to test yourself."
    );
  }

  if (cleanText.includes("quiz 10") || cleanText.includes("10 សំណួរ")) {
    return reply(
      "Quiz 10 សំណួរ៖ 1) មេរៀននេះនិយាយអំពីអ្វី? 2) ចំណុចសំខាន់ទី 1 ជាអ្វី? 3) ចំណុចសំខាន់ទី 2? 4) ចំណុចសំខាន់ទី 3? 5) ឧទាហរណ៍មួយ? 6) កំហុសដែលគួរជៀសវាង? 7) ត្រូវអនុវត្តជំហានណាមុន? 8) ប្រើវានៅទីណា? 9) តើវាជួយអ្វី? 10) ថ្ងៃនេះអ្នកនឹងអនុវត្តអ្វី?",
      "10-question quiz: 1) What is this lesson about? 2) What is key point 1? 3) Key point 2? 4) Key point 3? 5) Give one example. 6) What mistake should you avoid? 7) What step should you do first? 8) Where can you use it? 9) How does it help you? 10) What will you practice today?"
    );
  }

  if (cleanText.includes("ក្មេងអាយុ 10") || cleanText.includes("10 ឆ្នាំ") || cleanText.includes("10 years old")) {
    return reply(
      "ខ្ញុំនឹងពន្យល់ដូចក្មេងអាយុ 10 ឆ្នាំ៖ មេរៀនមួយគឺដូចជាប្រអប់ Lego។ យើងមិនបង្កើតអាគារធំភ្លាមៗទេ។ យើងយកដុំតូចៗមកភ្ជាប់ម្តងមួយ។ រៀនក៏ដូចគ្នា៖ រៀនចំណុចតូច មើលឧទាហរណ៍ ហាត់ធ្វើ ហើយធ្វើម្តងទៀត។",
      "I’ll explain it like you are 10: A lesson is like a box of Lego. You do not build a big house immediately. You connect small pieces one by one. Learning is the same: learn one small point, see an example, practice it, and repeat."
    );
  }

  if (cleanText.includes("7 ថ្ងៃ") || cleanText.includes("7 days")) {
    return reply(
      "ផែនការត្រៀមប្រឡង 7 ថ្ងៃ៖ ថ្ងៃ 1 ស្គេនមេរៀនទាំងអស់, ថ្ងៃ 2-3 រៀនចំណុចខ្សោយ, ថ្ងៃ 4 ធ្វើលំហាត់, ថ្ងៃ 5 ធ្វើ quiz, ថ្ងៃ 6 រំលឹកចំណុចសំខាន់, ថ្ងៃ 7 សម្រាក និងមើល summary ប៉ុណ្ណោះ។",
      "7-day exam plan: Day 1 scan all lessons, Days 2-3 study weak points, Day 4 do exercises, Day 5 take quizzes, Day 6 review key points, Day 7 rest and only read summaries."
    );
  }

  if (cleanText.includes("flashcard")) {
    return reply(
      "Flashcards៖ មុខកាតសរសេរសំណួរ ឬពាក្យថ្មី។ ខាងក្រោយសរសេរចម្លើយ ឧទាហរណ៍ និងបកប្រែ។ រៀន 10 កាតក្នុងមួយថ្ងៃ ហើយរំលឹកកាតចាស់មុនរៀនកាតថ្មី។",
      "Flashcards: On the front, write a question or new word. On the back, write the answer, example, and translation. Study 10 cards per day and review old cards before learning new ones."
    );
  }

  if (cleanText.includes("អានលឿន") || cleanText.includes("read faster")) {
    return reply(
      "ដើម្បីអានលឿន៖ 1) មើល heading មុន 2) អាន paragraph ដំបូង និងចុងក្រោយ 3) គូសពាក្យគន្លឹះ 4) កុំអានពាក្យម្តងមួយ 5) សង្ខេបក្រោយអាន។ ហាត់ 10 នាទីរាល់ថ្ងៃ។",
      "To read faster: 1) Preview headings first, 2) read the first and last paragraph, 3) mark keywords, 4) do not read word by word, and 5) summarize after reading. Practice 10 minutes daily."
    );
  }

  if (cleanText.includes("គណិត") || cleanText.includes("math")) {
    return reply(
      "បង្រៀនគណិតជំហានៗ៖ 1) សរសេរអ្វីដែលសំណួរឲ្យរក 2) សរសេរទិន្នន័យដែលមាន 3) ជ្រើសរូបមន្ត 4) ដាក់លេខចូល 5) គណនា 6) ពិនិត្យថាចម្លើយសមហេតុផលឬអត់។",
      "Step-by-step math method: 1) Write what the question asks, 2) list the given data, 3) choose the formula, 4) put the numbers in, 5) calculate, and 6) check if the answer makes sense."
    );
  }

  if (cleanText.includes("អត្ថបទ") || cleanText.includes("essay")) {
    return reply(
      "របៀបសរសេរអត្ថបទ៖ 1) ជ្រើសប្រធានបទ 2) សរសេរ introduction 3) ដាក់ body 3 paragraphs 4) ក្នុង paragraph នីមួយៗមាន idea, explanation, example 5) បញ្ចប់ដោយ conclusion ខ្លី។",
      "Essay structure: 1) Choose the topic, 2) write an introduction, 3) create 3 body paragraphs, 4) each paragraph should have an idea, explanation, and example, and 5) finish with a short conclusion."
    );
  }

  if (cleanText.includes("grammar")) {
    return reply(
      "សម្រាប់កែ grammar៖ ពិនិត្យ 5 ចំណុច៖ 1) tense 2) subject-verb agreement 3) article a/an/the 4) plural/singular 5) punctuation។ ផ្ញើប្រយោគមក ខ្ញុំនឹងជួយកែជាឧទាហរណ៍។",
      "For grammar correction, check 5 things: 1) tense, 2) subject-verb agreement, 3) articles a/an/the, 4) plural/singular, and 5) punctuation. Send me a sentence and I can correct it as an example."
    );
  }

  if (cleanText.includes("ielts")) {
    return reply(
      "IELTS Speaking practice៖ រៀន 3 ផ្នែក។ Part 1 ឆ្លើយខ្លី 2-3 ប្រយោគ។ Part 2 រៀបចំ story 1-2 នាទី។ Part 3 ផ្តល់ opinion + reason + example។ ហាត់ថតសំឡេងរាល់ថ្ងៃ។",
      "IELTS Speaking practice: Learn 3 parts. Part 1: answer briefly in 2-3 sentences. Part 2: prepare a 1-2 minute story. Part 3: give opinion + reason + example. Record yourself daily."
    );
  }

  if (cleanText.includes("vocabulary") || cleanText.includes("20 ពាក្យ")) {
    return reply(
      "Vocabulary 20 ពាក្យ៖ រៀនជាក្រុម 4 ក្រុម ក្រុមละ 5 ពាក្យ។ សម្រាប់ពាក្យនីមួយៗ សរសេរ meaning, Khmer translation, example sentence, និង pronunciation។ រំលឹកម្តងទៀតថ្ងៃស្អែក។",
      "20-word vocabulary method: Study in 4 groups of 5 words. For each word, write the meaning, Khmer translation, example sentence, and pronunciation. Review again tomorrow."
    );
  }

  if (cleanText.includes("presentation")) {
    return reply(
      "Presentation structure៖ 1) Opening: ប្រាប់ប្រធានបទ 2) Agenda: ចំណុច 3 3) Body: ពន្យល់ចំណុចនីមួយៗជាមួយឧទាហរណ៍ 4) Summary: សង្ខេប 5) Closing: សួរថាមានសំណួរឬអត់។",
      "Presentation structure: 1) Opening: introduce the topic, 2) Agenda: 3 main points, 3) Body: explain each point with examples, 4) Summary: recap, and 5) Closing: ask if there are questions."
    );
  }

  if (cleanText.includes("promotion") || cleanText.includes("promote") || cleanText.includes("ឡើងតំណែង")) {
    return reply(
      "ដើម្បីឡើងតំណែង អ្នកគួរធ្វើ 4 ជំហាន៖ 1) កត់ត្រាលទ្ធផលការងាររាល់សប្តាហ៍ 2) រៀន skill ដែលក្រុមត្រូវការ ដូចជា Excel, English ឬ AI 3) សុំ feedback ពីមេដោយសុភាព 4) បង្ហាញថាអ្នកអាចជួយក្រុមធ្វើការលឿន និងមានគុណភាព។",
      "To get promoted, focus on 4 steps: 1) Track your weekly results, 2) Learn skills your team needs, such as Excel, English, or AI tools, 3) Ask your manager for polite feedback, and 4) Show that you can help the team work faster with better quality."
    );
  }

  if (cleanText.includes("english") || cleanText.includes("ielts") || cleanText.includes("speaking") || cleanText.includes("អង់គ្លេស")) {
    return reply(
      "សម្រាប់រៀន English ឲ្យលឿន សូមធ្វើ daily routine នេះ៖ 1) រៀន vocabulary 10 ពាក្យ 2) អានប្រយោគ 20 ប្រយោគ 3) ថតសំឡេងនិយាយ 1 នាទី 4) ស្តាប់ឡើងវិញ និងកែ pronunciation 5) ប្រើ English ក្នុងស្ថានភាពពិត ដូចជា greeting, phone call, email។",
      "To improve English faster, use this daily routine: 1) Learn 10 vocabulary words, 2) Read 20 useful sentences, 3) Record yourself speaking for 1 minute, 4) Listen again and fix pronunciation, and 5) Use English in real situations like greetings, phone calls, and email."
    );
  }

  if (cleanText.includes("money") || cleanText.includes("budget") || cleanText.includes("save") || cleanText.includes("ប្រាក់") || cleanText.includes("លុយ") || cleanText.includes("ហិរញ្ញវត្ថុ")) {
    return reply(
      "ផែនការលុយសាមញ្ញ៖ 1) កត់ចំណាយរាល់ថ្ងៃ 2) បែងចែកប្រាក់ខែជា ចំណាយចាំបាច់, សន្សំ, និងចំណង់ចំណូលចិត្ត 3) សន្សំ emergency fund មុន 4) កាត់ចំណាយតូចៗដែលមិនចាំបាច់ 5) រក side income តូចមួយដែលសមនឹងជំនាញអ្នក។",
      "A simple money plan: 1) Track daily spending, 2) Split your salary into needs, savings, and wants, 3) Build an emergency fund first, 4) Cut small unnecessary expenses, and 5) Start one small side income idea that matches your skills."
    );
  }

  if (cleanText.includes("business") || cleanText.includes("sales") || cleanText.includes("marketing") || cleanText.includes("អាជីវកម្ម") || cleanText.includes("លក់")) {
    return reply(
      "សម្រាប់អាជីវកម្ម ឬលក់ឲ្យបានល្អ៖ 1) ស្គាល់អតិថិជនគោលដៅ 2) សរសេរ post បង្ហាញបញ្ហា និងដំណោះស្រាយ 3) ឆ្លើយ inbox ឲ្យលឿន និងសុភាព 4) កត់ stock និងចំណូលចំណាយ 5) សុំ feedback ពីអតិថិជនដើម្បីកែលម្អ។",
      "For business or sales, start with 5 steps: 1) Know your target customer, 2) Write posts that show a problem and solution, 3) Reply to inbox messages quickly and politely, 4) Track stock, income, and expenses, and 5) Ask customers for feedback so you can improve."
    );
  }

  if (cleanText.includes("study") || cleanText.includes("exam") || cleanText.includes("quiz") || cleanText.includes("រៀន") || cleanText.includes("ប្រឡង")) {
    return reply(
      "ផែនការសិក្សា៖ 1) បំបែកមេរៀនជា 7 ថ្ងៃ 2) រៀន 25 នាទី សម្រាក 5 នាទី 3) សង្ខេបមេរៀនជា bullet points 4) បង្កើត quiz 10 សំណួរ 5) រំលឹកម្តងទៀតនៅថ្ងៃបន្ទាប់ ដើម្បីចងចាំបានយូរ។",
      "Study plan: 1) Divide the lesson into 7 days, 2) Study for 25 minutes and rest for 5 minutes, 3) Summarize the lesson in bullet points, 4) Create a 10-question quiz, and 5) Review again the next day to remember longer."
    );
  }

  if (cleanText.includes("cv") || cleanText.includes("interview") || cleanText.includes("job") || cleanText.includes("ការងារ")) {
    return reply(
      "សម្រាប់ការងារ៖ 1) កែ CV ឲ្យបង្ហាញលទ្ធផល មិនមែនតែភារកិច្ច 2) រៀបចំ answer សម្រាប់ Tell me about yourself 3) ហាត់និយាយ strengths និង weaknesses 4) រៀន skill ដែល job post ត្រូវការ 5) ផ្ញើ follow-up message បន្ទាប់ពី interview។",
      "For your career: 1) Improve your CV by showing results, not only tasks, 2) Prepare your answer for 'Tell me about yourself,' 3) Practice strengths and weaknesses, 4) Learn the skills required in the job post, and 5) Send a follow-up message after the interview."
    );
  }

  if (cleanText.includes("time") || cleanText.includes("productivity") || cleanText.includes("focus") || cleanText.includes("ពេលវេលា") || cleanText.includes("ខ្ជិល")) {
    return reply(
      "ដើម្បី productivity ល្អជាងមុន៖ 1) ជ្រើស Top 3 tasks សម្រាប់ថ្ងៃនេះ 2) ប្រើ Focus timer 25 នាទី 3) បិទ distraction ពេលធ្វើការ 4) ធ្វើ task ពិបាកមុន 5) ពិនិត្យលទ្ធផលនៅចុងថ្ងៃ ហើយកំណត់អ្វីត្រូវកែលម្អស្អែក។",
      "To improve productivity: 1) Choose your Top 3 tasks for today, 2) Use a 25-minute focus timer, 3) Turn off distractions while working, 4) Do the hardest task first, and 5) Review your results at the end of the day."
    );
  }

  if (cleanText.includes("stress") || cleanText.includes("anxiety") || cleanText.includes("sad") || cleanText.includes("burnout") || cleanText.includes("តានតឹង") || cleanText.includes("ពិបាកចិត្ត")) {
    return reply(
      "បើអ្នកកំពុងតានតឹង សូមធ្វើជំហានខ្លីៗ៖ 1) ដកដង្ហើមជ្រៅ 10 ដង 2) សរសេរអ្វីដែលបារម្ភចេញពីក្បាល 3) ជ្រើសបញ្ហាតែមួយដើម្បីដោះស្រាយឥឡូវ 4) ដើរ 10 នាទី 5) ប្រាប់មនុស្សដែលអ្នកទុកចិត្ត។ បើវាធ្ងន់ធ្ងរ ឬបន្តយូរ គួរពិគ្រោះអ្នកជំនាញ។",
      "If you feel stressed, try this: 1) Take 10 deep breaths, 2) Write down what is worrying you, 3) Choose one problem to handle now, 4) Walk for 10 minutes, and 5) Talk to someone you trust. If it feels serious or lasts a long time, consider speaking with a professional."
    );
  }

  if (cleanText.includes("workout") || cleanText.includes("health") || cleanText.includes("sleep") || cleanText.includes("សុខភាព") || cleanText.includes("គេង")) {
    return reply(
      "ផែនការសុខភាពសាមញ្ញ៖ 1) ដើរ 15 នាទីរាល់ថ្ងៃ 2) ផឹកទឹកឲ្យគ្រប់ 3) គេងពេលវេលាទៀងទាត់ 4) កាត់ផ្អែម និងអាហារច្រើនខ្លាញ់ 5) ធ្វើ exercise ងាយៗ 3 ដងក្នុងមួយសប្តាហ៍។",
      "A simple health plan: 1) Walk 15 minutes every day, 2) Drink enough water, 3) Sleep at a regular time, 4) Reduce sugar and oily food, and 5) Do simple exercise 3 times per week."
    );
  }

  if (cleanText.includes("relationship") || cleanText.includes("friend") || cleanText.includes("apologize") || cleanText.includes("ទំនាក់ទំនង") || cleanText.includes("សុំទោស")) {
    return reply(
      "សម្រាប់ទំនាក់ទំនងល្អ៖ 1) ស្តាប់ឲ្យចប់មុនឆ្លើយ 2) និយាយពីអារម្មណ៍ខ្លួន ដោយមិនបន្ទោស 3) សុំទោសបើធ្វើខុស 4) បញ្ជាក់អ្វីដែលអ្នកនឹងកែ 5) ធ្វើអ្វីតូចៗបង្ហាញថាអ្នកគោរព និងយកចិត្តទុកដាក់។",
      "For better relationships: 1) Listen fully before replying, 2) Talk about your feelings without blaming, 3) Apologize when you are wrong, 4) Explain what you will improve, and 5) Do small actions that show respect and care."
    );
  }

  if (cleanText.includes("content") || cleanText.includes("tiktok") || cleanText.includes("facebook") || cleanText.includes("caption") || cleanText.includes("social")) {
    return reply(
      "សម្រាប់ content៖ 1) ជ្រើស audience មួយ 2) បង្កើត content pillars 3 ដូចជា education, story, offer 3) សរសេរ hook ខ្លីៗ 4) បង្ហោះ consistently 5) ពិនិត្យ post ណាដំណើរការល្អ ហើយធ្វើបន្ត។",
      "For content creation: 1) Choose one target audience, 2) Create 3 content pillars like education, story, and offer, 3) Write short hooks, 4) Post consistently, and 5) Review which posts perform well and repeat what works."
    );
  }

  return reply(
    "ខ្ញុំនឹងឆ្លើយតាមសំណួររបស់អ្នក។ សូមសរសេរឲ្យច្បាស់ថាអ្នកចង់បានអ្វី៖ ផែនការ, ជំហានអនុវត្ត, ឧទាហរណ៍, ឬ template។ ឧទាហរណ៍៖ act as my AI Coach: ជួយធ្វើផែនការរៀន English 30 ថ្ងៃ។",
    "I will answer based on your question. Please tell me clearly what you need: a plan, action steps, examples, or a template. Example: act as my AI Coach: help me create a 30-day English learning plan."
  );
}

document.querySelector(".chat-form button").addEventListener("click", () => {
  const input = document.querySelector(".chat-form input");
  const text = input.value.trim();
  if (!text) return;

  const chat = document.querySelector(".chat-window");
  const userBubble = document.createElement("div");
  userBubble.className = "bubble user";
  userBubble.textContent = text;

  const aiBubble = document.createElement("div");
  aiBubble.className = "bubble ai";
  aiBubble.textContent = getCoachReply(text);

  chat.append(userBubble, aiBubble);
  input.value = "";
  chat.scrollTop = chat.scrollHeight;
});

const focusTime = document.querySelector("#focus-time");
const focusToggle = document.querySelector("#focus-toggle");
let focusSeconds = 24 * 60 + 30;
let focusTimer = null;

function renderFocusTime() {
  const minutes = String(Math.floor(focusSeconds / 60)).padStart(2, "0");
  const seconds = String(focusSeconds % 60).padStart(2, "0");
  focusTime.textContent = `${minutes}:${seconds}`;
}

function stopFocusTimer(label = "Start") {
  clearInterval(focusTimer);
  focusTimer = null;
  focusToggle.textContent = label;
}

focusToggle.addEventListener("click", () => {
  if (focusTimer) {
    stopFocusTimer();
    return;
  }

  focusToggle.textContent = "Pause";
  focusTimer = setInterval(() => {
    focusSeconds -= 1;
    renderFocusTime();

    if (focusSeconds <= 0) {
      focusSeconds = 25 * 60;
      renderFocusTime();
      stopFocusTimer("Done");
    }
  }, 1000);
});
