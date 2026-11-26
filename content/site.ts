/**
 * Centralized, editable site content.
 * Every user-facing string is bilingual: { en, ja }.
 * Placeholders (null hrefs, empty arrays) are rendered as clearly labelled
 * "to be supplied" states — replace them when original assets are ready.
 */

export type Locale = 'en' | 'ja'
export type L = { en: string; ja: string }

export const links = {
  github: 'https://github.com/sach7742',
  linkedin: 'https://www.linkedin.com/in/sach127/',
  publications: 'https://www.emdustrial.net/category/dx-digital/',
}

export const profile = {
  name: { en: 'Sachin Sharma', ja: 'サチン・シャルマ' } as L,
  concept: { en: 'Engineering Beyond Boundaries.', ja: '境界を越える、エンジニアリング。' } as L,
  headline: {
    en: 'From physical machines to intelligent systems.',
    ja: '物理的な機械から、知能を持つシステムへ。',
  } as L,
  disciplines: [
    { en: 'AI & Machine Learning', ja: 'AI・機械学習' },
    { en: 'Robotics', ja: 'ロボティクス' },
    { en: 'Software Engineering', ja: 'ソフトウェア工学' },
    { en: 'Digital Transformation', ja: 'DX推進' },
  ] as L[],
  intro: {
    en: 'A multidisciplinary engineering student based in Japan, connecting mechanical engineering, robotics, software and artificial intelligence to explore intelligent systems and solve real-world engineering problems.',
    ja: '日本を拠点に、機械工学・ロボティクス・ソフトウェア・人工知能を横断して学ぶエンジニアリング学生です。分野をつなぎ、知能システムの探究と現実の工学課題の解決に取り組んでいます。',
  } as L,
  location: { en: 'Based in Japan', ja: '日本在住' } as L,
  role: { en: 'Information Mechatronics undergraduate', ja: '情報メカトロニクス学科 学部生' } as L,
  institution: { en: 'Institute of Technologists, Japan', ja: 'ものつくり大学' } as L,
  graduation: { en: 'Expected graduation: March 2028', ja: '2028年3月 卒業見込み' } as L,
  achievements: [
    {
      title: { en: 'Japanese Government MEXT Scholarship', ja: '国費外国人留学生（文部科学省奨学金）' },
      meta: { en: '2022 – 2026', ja: '2022 – 2026年' },
    },
    {
      title: { en: 'AWS AI/ML Scholarship', ja: 'AWS AI/ML スカラーシップ' },
      meta: { en: 'Recipient', ja: '受給者' },
    },
    {
      title: { en: 'GCI World, University of Tokyo', ja: '東京大学 GCI World' },
      meta: { en: 'Matsuo-Iwasawa Lab · Completed', ja: '松尾・岩澤研究室・修了' },
    },
    {
      title: { en: 'Institute of Technologists', ja: 'ものつくり大学' },
      meta: { en: 'Expected graduation · March 2028', ja: '2028年3月 卒業見込み' },
    },
  ] as { title: L; meta: L }[],
  highlights: [
    { label: { en: 'MEXT Scholar', ja: '国費外国人留学生' }, value: '2022–2026' },
    { label: { en: 'Multidisciplinary Engineering', ja: '分野横断型エンジニアリング' }, value: '' },
    { label: { en: 'India → Japan', ja: 'インドから日本へ' }, value: '' },
    { label: { en: 'Expected Graduation', ja: '卒業見込み' }, value: '2028' },
  ] as { label: L; value: string }[],
  languages: [
    { label: { en: 'Japanese', ja: '日本語' }, value: 'JLPT N2' },
    { label: { en: 'English', ja: '英語' }, value: 'TOEIC 890' },
  ] as { label: L; value: string }[],
}

export type SectionId =
  | 'home'
  | 'recruiter'
  | 'journey'
  | 'ecosystem'
  | 'projects'
  | 'research'
  | 'future-research'
  | 'experience'
  | 'publications'
  | 'credentials'
  | 'contact'

export const navItems: { id: SectionId; label: L }[] = [
  { id: 'home', label: { en: 'Home', ja: 'ホーム' } },
  { id: 'journey', label: { en: 'Journey', ja: '歩み' } },
  { id: 'projects', label: { en: 'Projects', ja: 'プロジェクト' } },
  { id: 'research', label: { en: 'Research', ja: '研究' } },
  { id: 'experience', label: { en: 'Experience', ja: '職務経験' } },
  { id: 'publications', label: { en: 'Publications', ja: '執筆記事' } },
  { id: 'credentials', label: { en: 'Credentials', ja: '資格・実績' } },
  { id: 'contact', label: { en: 'Contact', ja: 'お問い合わせ' } },
]

export const extraSections: { id: SectionId; label: L }[] = [
  { id: 'recruiter', label: { en: 'Recruiter Mode', ja: '採用担当者向けビュー' } },
  { id: 'ecosystem', label: { en: 'Engineering Ecosystem', ja: 'エンジニアリング領域マップ' } },
  { id: 'future-research', label: { en: 'Planned Research', ja: '計画中の研究' } },
]

/* ------------------------------------------------------------------ */
/* Section headers                                                     */
/* ------------------------------------------------------------------ */

export const sections = {
  recruiter: {
    index: '01',
    label: { en: 'Recruiter Mode', ja: '採用担当者向けビュー' },
    title: { en: 'The 30-second profile.', ja: '30秒でわかる、プロフィール。' },
    intro: {
      en: 'Select a role to see the projects, skills, education and credentials most relevant to it. Everything shown is factual and links to its source.',
      ja: '職種を選択すると、その職種に関連するプロジェクト・スキル・学歴・資格を表示します。掲載情報はすべて事実に基づいています。',
    },
  },
  journey: {
    index: '02',
    label: { en: 'Journey', ja: '歩み' },
    title: { en: 'Seven chapters, two countries, one direction.', ja: '七つの章、二つの国、ひとつの方向。' },
    intro: {
      en: 'From science classrooms in India to robotics labs in Japan — a path that moved steadily from physical systems toward intelligent ones.',
      ja: 'インドの理学教育から、日本のロボティクス研究へ。物理的なシステムから知能システムへと、着実に歩みを進めてきました。',
    },
  },
  ecosystem: {
    index: '03',
    label: { en: 'Engineering Ecosystem', ja: 'エンジニアリング領域マップ' },
    title: { en: 'Six disciplines. One connected practice.', ja: '六つの領域を、ひとつにつなぐ。' },
    intro: {
      en: 'Select a discipline to see its technologies — separated into applied, academic and currently learning — alongside related projects and experience.',
      ja: '領域を選択すると、技術を「実践」「学術」「学習中」に分けて表示し、関連するプロジェクトと経験も確認できます。',
    },
  },
  projects: {
    index: '04',
    label: { en: 'Featured Projects', ja: '主なプロジェクト' },
    title: { en: 'Selected engineering work.', ja: '選りすぐりのエンジニアリング。' },
    intro: {
      en: 'Three machine learning projects spanning language, retrieval and vision. Each is presented through its architecture and documented results.',
      ja: '自然言語処理・情報検索・画像認識にわたる三つの機械学習プロジェクト。アーキテクチャと記録された結果をもとに紹介します。',
    },
  },
  research: {
    index: '05',
    label: { en: 'Robotics Research', ja: 'ロボティクス研究' },
    title: { en: 'A crawler robot that finds its way back.', ja: '出発点へ帰ってくる、クローラロボット。' },
    intro: {
      en: 'Undergraduate research on a crawler robot and autonomous movement at Oshima National College of Maritime Technology.',
      ja: '大島商船高等専門学校で取り組んだ、クローラロボットと自律移動に関する研究。',
    },
  },
  futureResearch: {
    index: '06',
    label: { en: 'Planned Research', ja: '計画中の研究' },
    title: {
      en: 'Predicting where an aircraft will be — when the data is imperfect.',
      ja: '不完全なデータから、航空機の次の位置を予測する。',
    },
    intro: {
      en: 'Planned graduation research at the Institute of Technologists, Uehara Laboratory (2027–2028). No experiments have been completed and no results are claimed.',
      ja: 'ものつくり大学 上原研究室にて計画中の卒業研究（2027–2028年）。実験は未実施であり、研究成果を示すものではありません。',
    },
  },
  experience: {
    index: '07',
    label: { en: 'Experience', ja: '職務経験' },
    title: { en: 'Engineering in the real world.', ja: '現場で磨く、エンジニアリング。' },
    intro: {
      en: 'A long-term IT/DX internship alongside short-term internships with leading Japanese organizations.',
      ja: '長期IT/DXインターンシップに加え、日本を代表する企業・研究機関での短期インターンシップを経験しました。',
    },
  },
  publications: {
    index: '08',
    label: { en: 'Publications', ja: '執筆記事' },
    title: { en: 'Technical writing, published.', ja: '公開された技術記事。' },
    intro: {
      en: 'Professional articles on IoT, robotics, sensing and industrial digital transformation, published on Emdustrial.',
      ja: 'IoT・ロボティクス・センサー技術・産業DXをテーマに、Emdustrialで技術記事を執筆しています。',
    },
  },
  credentials: {
    index: '09',
    label: { en: 'Credentials', ja: '資格・実績' },
    title: { en: 'Scholarships, certificates and languages.', ja: '奨学金、修了証、語学。' },
    intro: {
      en: 'Verifiable achievements. Certificate images will be added as originals are supplied; verification links are live.',
      ja: '検証可能な実績を掲載しています。修了証の画像は後日掲載予定です。認証リンクは現在ご利用いただけます。',
    },
  },
  contact: {
    index: '10',
    label: { en: 'Contact', ja: 'お問い合わせ' },
    title: { en: "Let's build intelligent systems together.", ja: '知能システムを、共につくりましょう。' },
    intro: {
      en: 'Open to internship, research and new-graduate opportunities in AI, robotics, software and digital transformation.',
      ja: 'AI・ロボティクス・ソフトウェア・DX領域でのインターンシップ、研究、新卒採用のご相談をお待ちしています。',
    },
  },
}

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

export type ChapterStatus = 'concluded' | 'current' | 'planned'

export type Chapter = {
  number: string
  period: string
  place: L
  title: L
  body: L
  tags?: L[]
  status: ChapterStatus
}

export const chapters: Chapter[] = [
  {
    number: '01',
    period: '2019 — 2022',
    place: { en: 'India', ja: 'インド' },
    title: { en: 'Where It Began', ja: '原点' },
    body: {
      en: 'Began B.Sc. Honours studies at Sri Balaji PG Mahavidhyalaya, building a foundation in science. Studies were discontinued before graduation to pursue education in Japan.',
      ja: 'Sri Balaji PG Mahavidhyalayaにて理学士（優等）課程に進学し、科学の基礎を築きました。日本での進学を選択したため、卒業前に退学しています。',
    },
    status: 'concluded',
  },
  {
    number: '02',
    period: '2022 — 2023',
    place: { en: 'Tokyo, Japan', ja: '東京' },
    title: { en: 'Crossing Borders', ja: '国境を越えて' },
    body: {
      en: 'Received the Japanese Government (MEXT) Scholarship and moved to Japan. Studied Japanese language and academic preparation at the Tokyo Japanese Language Education Center, JASSO.',
      ja: '国費外国人留学生（文部科学省奨学金）として来日。日本学生支援機構（JASSO）東京日本語教育センターにて、日本語と進学に向けた予備教育を受けました。',
    },
    status: 'concluded',
  },
  {
    number: '03',
    period: '2023 — 2026',
    place: { en: 'Yamaguchi, Japan', ja: '山口' },
    title: { en: 'Building Physical Systems', ja: '物理システムを学ぶ' },
    body: {
      en: 'Studied Electronic and Mechanical Engineering at Oshima National College of Maritime Technology — a broad, hands-on grounding in how physical systems are designed, built and controlled.',
      ja: '大島商船高等専門学校 電子機械工学科にて、物理システムの設計・製作・制御を実践的かつ幅広く学びました。',
    },
    tags: [
      { en: 'Robotics', ja: 'ロボット工学' },
      { en: 'Mechanical engineering', ja: '機械工学' },
      { en: 'Electronics', ja: '電子工学' },
      { en: 'Information engineering', ja: '情報工学' },
      { en: 'Control engineering', ja: '制御工学' },
      { en: 'Manufacturing engineering', ja: '生産工学' },
      { en: 'Mechanical design', ja: '機械設計' },
      { en: 'Embedded systems', ja: '組込みシステム' },
    ],
    status: 'concluded',
  },
  {
    number: '04',
    period: '2025 — 2026',
    place: { en: 'Oshima College', ja: '大島商船高専' },
    title: { en: 'Engineering in Motion', ja: '動くものをつくる' },
    body: {
      en: 'Conducted crawler robot research spanning mechanical systems, embedded programming and autonomous movement.',
      ja: '機械システム、組込みプログラミング、自律移動を横断するクローラロボットの研究に取り組みました。',
    },
    status: 'concluded',
  },
  {
    number: '05',
    period: '2026 — 2028',
    place: { en: 'Institute of Technologists', ja: 'ものつくり大学' },
    title: { en: 'From Machines to Intelligence', ja: '機械から、知能へ' },
    body: {
      en: 'Department of Information Mechatronics, Uehara Laboratory. A growing focus on artificial intelligence, machine learning, data science and intelligent systems. Expected graduation: March 2028.',
      ja: '情報メカトロニクス学科 上原研究室に所属。人工知能・機械学習・データサイエンス・知能システムへと関心を深めています。2028年3月卒業見込み。',
    },
    status: 'current',
  },
  {
    number: '06',
    period: '2026 — Present',
    place: { en: 'Industry', ja: '産業界' },
    title: { en: 'Engineering in the Real World', ja: '現場のエンジニアリング' },
    body: {
      en: 'Professional IT/DX internship: technical research, published technical articles and corporate technology training.',
      ja: 'IT/DX領域の長期インターンシップにて、技術調査、技術記事の執筆・公開、社内向け技術研修に携わっています。',
    },
    status: 'current',
  },
  {
    number: '07',
    period: '2027 — 2028',
    place: { en: 'Uehara Laboratory', ja: '上原研究室' },
    title: { en: 'The Next Frontier', ja: '次のフロンティアへ' },
    body: {
      en: 'Planned graduation research: quality-aware machine learning for short-term aircraft position prediction.',
      ja: '卒業研究として、データ品質を考慮した機械学習による航空機の短期位置予測に取り組む予定です。',
    },
    status: 'planned',
  },
]

export const statusLabels: Record<ChapterStatus, L> = {
  concluded: { en: 'Concluded', ja: '完了' },
  current: { en: 'In progress', ja: '進行中' },
  planned: { en: 'Planned', ja: '予定' },
}

/* ------------------------------------------------------------------ */
/* Engineering ecosystem                                               */
/* ------------------------------------------------------------------ */

export type Discipline = {
  id: string
  code: string
  title: L
  summary: L
  applied: string[]
  academic: string[]
  learning: string[]
  projects: { label: L; href: string }[]
  experience: L[]
}

export const disciplines: Discipline[] = [
  {
    id: 'ai',
    code: 'AI/ML',
    title: { en: 'Artificial Intelligence & Machine Learning', ja: '人工知能・機械学習' },
    summary: {
      en: 'Deep learning for language, vision and retrieval — implemented in PyTorch.',
      ja: 'PyTorchで実装する、言語・画像・検索のための深層学習。',
    },
    applied: ['Python', 'PyTorch', 'CNN', 'Transformer', 'RAG', 'Sentence Transformers'],
    academic: [],
    learning: ['scikit-learn'],
    projects: [
      { label: { en: 'SentimentScope', ja: 'SentimentScope' }, href: '/projects/sentimentscope' },
      { label: { en: 'Mini RAG Engine', ja: 'Mini RAG Engine' }, href: '/projects/mini-rag-engine' },
      { label: { en: 'Dog Breed Classifier', ja: 'Dog Breed Classifier' }, href: '/projects/dog-breed-classifier' },
    ],
    experience: [
      { en: 'Future AWS AI Programmer Nanodegree (Udacity)', ja: 'Future AWS AI Programmer Nanodegree（Udacity）' },
      { en: 'AWS AI/ML Scholarship recipient', ja: 'AWS AI/MLスカラーシップ受給' },
    ],
  },
  {
    id: 'software',
    code: 'SWE',
    title: { en: 'Software Engineering', ja: 'ソフトウェア工学' },
    summary: {
      en: 'Programming across systems and application languages, with version control as a habit.',
      ja: 'システム言語からアプリケーション言語まで。バージョン管理を基本とした開発。',
    },
    applied: ['Python', 'C++', 'Git', 'GitHub'],
    academic: ['C', 'Java', 'Linux'],
    learning: ['SQL', 'Docker'],
    projects: [
      { label: { en: 'Mini RAG Engine', ja: 'Mini RAG Engine' }, href: '/projects/mini-rag-engine' },
      { label: { en: 'Crawler robot firmware', ja: 'クローラロボット制御プログラム' }, href: '/#research' },
    ],
    experience: [
      { en: 'Embedded C++ programming in crawler robot research', ja: 'クローラロボット研究における組込みC++開発' },
      { en: 'Information engineering coursework, Oshima College', ja: '大島商船高専における情報工学の授業' },
    ],
  },
  {
    id: 'robotics',
    code: 'ROB',
    title: { en: 'Robotics & Embedded Systems', ja: 'ロボティクス・組込みシステム' },
    summary: {
      en: 'Microcontroller-based control and autonomous movement for physical robots.',
      ja: 'マイコンによる制御と、実機ロボットの自律移動。',
    },
    applied: ['Arduino', 'Embedded control'],
    academic: ['ROS', 'RViz', 'Raspberry Pi', 'Sensors'],
    learning: [],
    projects: [{ label: { en: 'Crawler robot research', ja: 'クローラロボット研究' }, href: '/#research' }],
    experience: [
      { en: 'Crawler robot research, May 2025 – Feb 2026', ja: 'クローラロボット研究（2025年5月 – 2026年2月）' },
      { en: 'IoT and robotics research during IT/DX internship', ja: 'IT/DXインターンシップでのIoT・ロボティクス調査' },
    ],
  },
  {
    id: 'mechanical',
    code: 'MECH',
    title: { en: 'Mechanical & Electronic Engineering', ja: '機械・電子工学' },
    summary: {
      en: 'Design, drafting and manufacturing fundamentals from a national college of technology.',
      ja: '高専で培った、設計・製図・生産の基礎。',
    },
    applied: ['Mechanical design'],
    academic: ['SolidWorks', 'AutoCAD', 'Jw_cad', 'Manufacturing engineering', 'Electronics'],
    learning: [],
    projects: [{ label: { en: 'Crawler robot research', ja: 'クローラロボット研究' }, href: '/#research' }],
    experience: [
      {
        en: 'Electronic and Mechanical Engineering, Oshima College (2023–2026)',
        ja: '大島商船高専 電子機械工学科（2023–2026年）',
      },
    ],
  },
  {
    id: 'data',
    code: 'DATA',
    title: { en: 'Data Science', ja: 'データサイエンス' },
    summary: {
      en: 'Numerical computing, data handling and visualization for engineering problems.',
      ja: '工学課題のための数値計算、データ処理、可視化。',
    },
    applied: ['NumPy'],
    academic: ['pandas', 'MATLAB', 'Data visualization'],
    learning: ['SQL', 'scikit-learn'],
    projects: [
      { label: { en: 'Mini RAG Engine', ja: 'Mini RAG Engine' }, href: '/projects/mini-rag-engine' },
      { label: { en: 'Planned aircraft prediction research', ja: '航空機位置予測（計画中）' }, href: '/#future-research' },
    ],
    experience: [
      { en: 'GCI World, University of Tokyo Matsuo-Iwasawa Lab', ja: '東京大学 松尾・岩澤研究室 GCI World' },
      { en: 'IBM Python 101 for Data Science', ja: 'IBM Python 101 for Data Science' },
    ],
  },
  {
    id: 'dx',
    code: 'DX',
    title: { en: 'Industrial Digital Transformation', ja: '産業DX' },
    summary: {
      en: 'Low-code platforms and AI assistants applied to real business operations.',
      ja: 'ローコード基盤とAIアシスタントを、実際の業務に活かす。',
    },
    applied: ['Google Workspace', 'AppSheet', 'Microsoft Power Platform', 'Copilot'],
    academic: [],
    learning: [],
    projects: [{ label: { en: 'Technical publications', ja: '技術記事' }, href: '/#publications' }],
    experience: [
      { en: 'Long-term IT/DX internship, May 2026 – Present', ja: '長期IT/DXインターンシップ（2026年5月 – 現在）' },
      { en: 'Corporate training material development', ja: '社内研修資料の作成' },
    ],
  },
]

export const ecosystemLabels = {
  center: { en: 'Multidisciplinary Engineering', ja: '分野横断型エンジニアリング' } as L,
  applied: { en: 'Applied — projects & work', ja: '実践 — プロジェクト・業務' } as L,
  academic: { en: 'Academic — coursework & study', ja: '学術 — 授業・学習' } as L,
  learning: { en: 'Currently learning', ja: '学習中' } as L,
  projects: { en: 'Related work', ja: '関連する取り組み' } as L,
  experience: { en: 'Experience', ja: '経験' } as L,
  none: { en: '—', ja: '—' } as L,
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string
  number: string
  title: string
  tagline: L
  category: L
  devType: L
  tech: string[]
  repo: string
  metricLabel?: L
  overview: L
  problem: L
  implementation: L
  results: L
  contribution: L
  limitations: L
  lessons: L | null
}

export const projects: Project[] = [
  {
    slug: 'sentimentscope',
    number: 'P—01',
    title: 'SentimentScope',
    tagline: {
      en: 'Transformer-based sentiment analysis of IMDB movie reviews.',
      ja: 'Transformerを用いたIMDB映画レビューの感情分析。',
    },
    category: { en: 'Natural Language Processing · Deep Learning', ja: '自然言語処理・深層学習' },
    devType: { en: 'AWS AI Programmer Nanodegree project', ja: 'AWS AI Programmer Nanodegree 課題' },
    tech: ['Python', 'PyTorch', 'Transformer', 'Hugging Face tokenizer'],
    repo: 'https://github.com/sach7742/IMDB-Sentiment-Analysis-Transformer',
    metricLabel: { en: 'Reported validation accuracy', ja: '検証データでの正解率（報告値）' },
    overview: {
      en: 'A binary sentiment classifier that reads IMDB movie reviews and predicts whether each is positive or negative, built with a Transformer architecture in PyTorch.',
      ja: 'IMDBの映画レビューを読み取り、肯定的か否定的かを判定する二値分類モデル。PyTorchでTransformerアーキテクチャを用いて構築しました。',
    },
    problem: {
      en: 'Movie reviews are long, informal and context-dependent — sentiment often hinges on phrasing rather than individual keywords, which makes simple word-count approaches unreliable.',
      ja: '映画レビューは長文かつ口語的で、文脈に強く依存します。感情は単語単体ではなく言い回しに表れることが多く、単純な単語頻度による手法では判定が難しくなります。',
    },
    implementation: {
      en: 'Reviews are tokenized with a Hugging Face tokenizer, converted to embeddings and processed by a Transformer-based model in PyTorch, followed by a classification head that outputs the sentiment label.',
      ja: 'Hugging Faceのトークナイザでレビューをトークン化し、埋め込み表現に変換したうえで、PyTorchのTransformerベースのモデルで処理します。最後に分類層で感情ラベルを出力します。',
    },
    results: {
      en: 'Reported validation accuracy of 76.52% on the project’s validation split.',
      ja: 'プロジェクトの検証データにおいて、正解率76.52%（報告値）。',
    },
    contribution: {
      en: 'Individual project completed within the AWS AI Programmer Nanodegree curriculum.',
      ja: 'AWS AI Programmer Nanodegreeのカリキュラム内で、個人で取り組んだ課題です。',
    },
    limitations: {
      en: 'The accuracy figure is reported on the project’s own validation split and has not been independently benchmarked against other models or datasets.',
      ja: '正解率はプロジェクト独自の検証データでの報告値であり、他のモデルやデータセットとの独立したベンチマーク比較は行っていません。',
    },
    lessons: null,
  },
  {
    slug: 'mini-rag-engine',
    number: 'P—02',
    title: 'Mini RAG Engine',
    tagline: {
      en: 'A local retrieval-augmented generation system, from documents to answers.',
      ja: 'ドキュメントから回答までをローカルで完結する、RAGシステム。',
    },
    category: { en: 'Generative AI · Information Retrieval', ja: '生成AI・情報検索' },
    devType: {
      en: 'Personal learning project, developed with AI assistance',
      ja: '個人学習プロジェクト（AIアシスタントを活用して開発）',
    },
    tech: ['Python', 'NumPy', 'Sentence Transformers', 'Ollama', 'Llama 3.2'],
    repo: 'https://github.com/sach7742/mini-rag-engine',
    overview: {
      en: 'A minimal retrieval-augmented generation pipeline that runs entirely on a local machine: documents are chunked and embedded, relevant passages are retrieved by similarity, and a local Llama 3.2 model generates the response.',
      ja: 'ローカル環境のみで動作する最小構成のRAGパイプライン。ドキュメントを分割・埋め込みし、類似度により関連箇所を検索したうえで、ローカルのLlama 3.2が回答を生成します。',
    },
    problem: {
      en: 'Language models answer from what they were trained on. Grounding them in a specific document set — without sending data to an external service — requires a retrieval step built from first principles.',
      ja: '言語モデルは学習済みの知識から回答します。外部サービスにデータを送らずに特定の文書群に基づいた回答を得るには、検索の仕組みを一から組み立てる必要があります。',
    },
    implementation: {
      en: 'Documents are ingested and split into chunks, encoded with Sentence Transformers, and stored as vectors. At query time, NumPy computes similarity between the query and chunk embeddings; the top passages are passed as context to Llama 3.2 served via Ollama.',
      ja: 'ドキュメントを取り込んでチャンクに分割し、Sentence Transformersでベクトル化します。質問時にはNumPyで質問とチャンクの類似度を計算し、上位の文章を文脈としてOllama上のLlama 3.2へ渡します。',
    },
    results: {
      en: 'A working end-to-end local pipeline. No quantitative retrieval or answer-quality evaluation has been reported.',
      ja: 'ローカルで一貫して動作するパイプラインを実装。検索精度や回答品質の定量評価は報告していません。',
    },
    contribution: {
      en: 'Personal learning project, developed with the assistance of AI coding tools.',
      ja: 'AIコーディングツールの支援を受けながら、個人の学習として開発しました。',
    },
    limitations: {
      en: 'Designed for learning rather than scale: no persistent vector database, no formal evaluation, and response quality is bound by the local model.',
      ja: '規模よりも学習を目的とした設計です。永続的なベクトルデータベースや正式な評価は含まれず、回答品質はローカルモデルの性能に依存します。',
    },
    lessons: null,
  },
  {
    slug: 'dog-breed-classifier',
    number: 'P—03',
    title: 'Dog Breed Classifier',
    tagline: {
      en: 'Comparative evaluation of pretrained CNN architectures for image classification.',
      ja: '学習済みCNNアーキテクチャの比較評価による、犬種分類。',
    },
    category: { en: 'Computer Vision · Deep Learning', ja: 'コンピュータビジョン・深層学習' },
    devType: { en: 'AWS AI Programmer Nanodegree project', ja: 'AWS AI Programmer Nanodegree 課題' },
    tech: ['Python', 'PyTorch', 'Torchvision'],
    repo: 'https://github.com/sach7742/dog-breed-classifier-cnn',
    metricLabel: { en: 'Reported breed classification accuracy', ja: '犬種分類の正解率（報告値）' },
    overview: {
      en: 'An evaluation of three pretrained convolutional neural networks — VGG16, ResNet18 and AlexNet — on identifying dog breeds from images, comparing how each architecture performs on the same task.',
      ja: 'VGG16・ResNet18・AlexNetの三つの学習済み畳み込みニューラルネットワークを用いて、画像から犬種を識別する性能を同一条件で比較しました。',
    },
    problem: {
      en: 'Choosing a model architecture is a trade-off. Evaluating several pretrained CNNs on the same images shows how architectural differences translate into classification accuracy.',
      ja: 'モデル選定にはトレードオフが伴います。同じ画像で複数の学習済みCNNを評価することで、アーキテクチャの違いが分類精度にどう表れるかを確認しました。',
    },
    implementation: {
      en: 'Images are preprocessed and passed through pretrained Torchvision models. Their predictions are compared against labels to measure breed classification accuracy for each architecture. The models were not trained from scratch.',
      ja: '画像を前処理し、Torchvisionの学習済みモデルに入力します。予測結果を正解ラベルと照合し、アーキテクチャごとの犬種分類の正解率を算出しました。モデルをゼロから学習したものではありません。',
    },
    results: {
      en: 'Reported breed classification accuracy: VGG16 93.3%, ResNet18 90%, AlexNet 80%.',
      ja: '犬種分類の正解率（報告値）：VGG16 93.3%、ResNet18 90%、AlexNet 80%。',
    },
    contribution: {
      en: 'Individual project completed within the AWS AI Programmer Nanodegree curriculum.',
      ja: 'AWS AI Programmer Nanodegreeのカリキュラム内で、個人で取り組んだ課題です。',
    },
    limitations: {
      en: 'Results reflect pretrained models evaluated on the project’s image set; they are not independently verified benchmarks.',
      ja: '結果は学習済みモデルをプロジェクトの画像セットで評価したものであり、独立に検証されたベンチマークではありません。',
    },
    lessons: null,
  },
]

export const dogBreedResults = [
  { model: 'VGG16', accuracy: 93.3 },
  { model: 'ResNet18', accuracy: 90 },
  { model: 'AlexNet', accuracy: 80 },
]

export const sentimentResult = 76.52

/* ------------------------------------------------------------------ */
/* Robotics research                                                   */
/* ------------------------------------------------------------------ */

export const robotics = {
  period: { en: 'May 2025 — February 2026', ja: '2025年5月 — 2026年2月' } as L,
  institution: { en: 'Oshima National College of Maritime Technology', ja: '大島商船高等専門学校' } as L,
  area: { en: 'Crawler robot · Autonomous movement', ja: 'クローラロボット・自律移動' } as L,
  tech: ['Arduino', 'C++', 'Mechanical design', 'Embedded control'],
  overview: {
    en: 'This research explored how a tracked (crawler) robot can move autonomously: leaving its starting position and returning to it. The work brought together mechanical design, embedded programming and control.',
    ja: '本研究では、クローラ（履帯）型ロボットが出発位置から移動し、再び元の位置へ戻る自律移動に取り組みました。機械設計・組込みプログラミング・制御を統合した研究です。',
  } as L,
  experiment: {
    en: 'The documented experiment shows the crawler robot moving autonomously from its starting position and returning to its initial position.',
    ja: '記録した実験では、クローラロボットが出発位置から自律的に移動し、初期位置へ戻る様子を確認できます。',
  } as L,
  architecture: [
    { code: 'M', title: { en: 'Mechanical platform', ja: '機械構造' }, body: { en: 'Crawler chassis and drive mechanism', ja: 'クローラ車体と駆動機構' } },
    { code: 'E', title: { en: 'Embedded controller', ja: '組込みコントローラ' }, body: { en: 'Arduino microcontroller', ja: 'Arduinoマイコン' } },
    { code: 'S', title: { en: 'Control software', ja: '制御ソフトウェア' }, body: { en: 'Movement logic written in C++', ja: 'C++による移動制御ロジック' } },
    { code: 'A', title: { en: 'Autonomous behaviour', ja: '自律動作' }, body: { en: 'Depart and return to origin', ja: '出発して原点へ帰還' } },
  ] as { code: string; title: L; body: L }[],
  process: [
    { title: { en: 'Mechanical design', ja: '機械設計' } },
    { title: { en: 'Fabrication & assembly', ja: '製作・組立' } },
    { title: { en: 'Embedded programming', ja: '組込みプログラミング' } },
    { title: { en: 'Experiment & iteration', ja: '実験・改良' } },
  ] as { title: L }[],
  contribution: {
    en: 'A detailed account of personal contribution — design decisions, code and experimental work — will be added here.',
    ja: '担当範囲（設計判断・プログラム・実験）の詳細は、後日こちらに掲載します。',
  } as L,
  photo: null as string | null,
  video: '/media/crawler-experiment.mp4' as string | null,
}

/* ------------------------------------------------------------------ */
/* Planned research                                                    */
/* ------------------------------------------------------------------ */

export const futureResearch = {
  theme: {
    en: 'Quality-aware Machine Learning for Short-term Aircraft Position Prediction Using Aircraft Surveillance Data',
    ja: '航空機監視データを用いた、データ品質を考慮した機械学習による航空機の短期位置予測',
  } as L,
  institution: { en: 'Institute of Technologists · Uehara Laboratory', ja: 'ものつくり大学 上原研究室' } as L,
  period: '2027 — 2028',
  interests: [
    { en: 'Missing observations', ja: '観測値の欠損' },
    { en: 'Delayed observations', ja: '観測値の遅延' },
    { en: 'Aircraft trajectory prediction', ja: '航空機の軌道予測' },
    { en: 'Data quality-aware machine learning', ja: 'データ品質を考慮した機械学習' },
    { en: 'Mathematical baseline models', ja: '数理的ベースラインモデル' },
    { en: 'Prediction accuracy', ja: '予測精度' },
    { en: 'Computational efficiency', ja: '計算効率' },
  ] as L[],
  disclaimer: {
    en: 'Conceptual illustration using synthetic geometry. No aircraft surveillance data is displayed, and no experiments or results are claimed.',
    ja: '合成した図形による概念図です。実際の航空機監視データは表示しておらず、実験や研究成果を示すものではありません。',
  } as L,
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const currentRole = {
  company: '株式会社ジャパン・エンダストリアル',
  companyEn: 'Japan Industrial Company',
  role: { en: 'Long-term IT/DX Intern', ja: 'IT/DX 長期インターン' } as L,
  period: { en: 'May 2026 — Present', ja: '2026年5月 — 現在' } as L,
  groups: [
    {
      title: { en: 'Research & writing', ja: '調査・執筆' },
      items: [
        { en: 'Technical research', ja: '技術調査' },
        { en: 'Published technical article writing', ja: '技術記事の執筆・公開' },
        { en: 'IoT and robotics research', ja: 'IoT・ロボティクス分野の調査' },
        { en: 'Technical documentation', ja: '技術ドキュメントの作成' },
      ],
    },
    {
      title: { en: 'Digital transformation', ja: 'DX推進' },
      items: [
        { en: 'Industrial digital transformation', ja: '産業分野のデジタルトランスフォーメーション' },
        { en: 'Google Workspace', ja: 'Google Workspace' },
        { en: 'AppSheet', ja: 'AppSheet' },
        { en: 'Microsoft Power Platform', ja: 'Microsoft Power Platform' },
        { en: 'Copilot', ja: 'Copilot' },
      ],
    },
    {
      title: { en: 'Training', ja: '研修' },
      items: [
        { en: 'Corporate training material development', ja: '社内研修資料の作成' },
        { en: 'Training support', ja: '研修の運営サポート' },
        { en: 'Lesson planning, presentation design and revision after feedback', ja: '研修構成の設計・スライド作成・レビュー後の修正' },
        { en: 'Beginner-friendly examples and workflow diagrams', ja: '初心者向けの操作例・業務フロー図の作成' },
      ],
    },
  ] as { title: L; items: L[] }[],
}

export const previousInternships: { org: L; type: L; details: L | null }[] = [
  {
    org: { en: 'Deloitte Tohmatsu', ja: 'デロイト トーマツ' },
    type: { en: 'Short-term internship', ja: '短期インターンシップ' },
    details: { en: '3-day internship', ja: '3日間のインターンシップ' },
  },
  {
    org: { en: 'Mitsubishi Heavy Industries Machinery Systems', ja: '三菱重工機械システム' },
    type: { en: 'Short-term internship', ja: '短期インターンシップ' },
    details: { en: '2024 · 5 days', ja: '2024年・5日間' },
  },
  {
    org: { en: 'Tohoku University', ja: '東北大学' },
    type: { en: 'Short-term internship', ja: '短期インターンシップ' },
    details: { en: '2024 · 5 days', ja: '2024年・5日間' },
  },
  {
    org: { en: 'Hitachi High-Tech Fielding', ja: '日立ハイテクフィールディング' },
    type: { en: 'Short-term internship', ja: '短期インターンシップ' },
    details: { en: '2024 · 5 days', ja: '2024年・5日間' },
  },
]

/* ------------------------------------------------------------------ */
/* Publications                                                        */
/* ------------------------------------------------------------------ */

export const publicationCategories: { id: string; label: L }[] = [
  { id: 'iot', label: { en: 'IoT', ja: 'IoT' } },
  { id: 'robotics', label: { en: 'Robotics', ja: 'ロボティクス' } },
  { id: 'sensors', label: { en: 'Sensor Technology', ja: 'センサー技術' } },
  { id: 'automation', label: { en: 'Industrial Automation', ja: '産業オートメーション' } },
  { id: 'data', label: { en: 'Data Processing', ja: 'データ処理' } },
  { id: 'dx', label: { en: 'Digital Transformation', ja: 'デジタルトランスフォーメーション' } },
  { id: 'power-platform', label: { en: 'Microsoft Power Platform', ja: 'Microsoft Power Platform' } },
]

export type Article = {
  title: L
  url: string
  date: string
  category: string
  excerpt?: L
  thumbnail?: string
}

/** Add real articles here — title, direct URL, date and category id. */
export const articles: Article[] = [
  {
    "title": {
      "en": "Society 5.0: an implementation roadmap for manufacturing",
      "ja": "次世代製造業（Society 5.0）に向けた実装ロードマップ"
    },
    "url": "https://www.emdustrial.net/2026/11/05/society-5-0/",
    "date": "2026-11-05",
    "category": "dx",
    "excerpt": {
      "en": "Integrating sensing, automation and organizational change.",
      "ja": "センサー・自動化・組織改善を統合する導入の考え方。"
    }
  },
  {
    "title": {
      "en": "IoT-enabled predictive maintenance",
      "ja": "IoT連携による予兆保全 (PdM) とダウンタイム削減"
    },
    "url": "https://www.emdustrial.net/2026/11/05/iot-pdm-downtime/",
    "date": "2026-11-05",
    "category": "iot",
    "excerpt": {
      "en": "Condition monitoring and maintenance decisions.",
      "ja": "設備の状態監視と保全判断の考え方。"
    }
  },
  {
    "title": {
      "en": "IoT network infrastructure for smart factories",
      "ja": "スマート工場におけるIoTネットワーク基盤の構築"
    },
    "url": "https://www.emdustrial.net/2026/10/19/smart-factory/",
    "date": "2026-10-19",
    "category": "iot",
    "excerpt": {
      "en": "Connecting industrial devices and data systems.",
      "ja": "産業機器とデータ基盤の接続。"
    }
  },
  {
    "title": {
      "en": "Integrating the three elements of robot development",
      "ja": "ロボット開発を構成する3大要素の統合"
    },
    "url": "https://www.emdustrial.net/2026/10/19/mechatronics-integration/",
    "date": "2026-10-19",
    "category": "robotics",
    "excerpt": {
      "en": "Mechanical, electronic and information engineering integration.",
      "ja": "機械・電子・情報の統合。"
    }
  },
  {
    "title": {
      "en": "Reducing development costs with ROS and Arduino",
      "ja": "オープンソース（ROS／Arduino）を活用した開発コストの抑制策"
    },
    "url": "https://www.emdustrial.net/2026/07/23/open-source/",
    "date": "2026-07-23",
    "category": "robotics",
    "excerpt": {
      "en": "Open-source tools for robotics development.",
      "ja": "ロボット開発におけるオープンソースの活用。"
    }
  }
]

/* ------------------------------------------------------------------ */
/* Credentials                                                         */
/* ------------------------------------------------------------------ */

export type Credential = {
  id: string
  title: L
  issuer: L
  date: L
  detail?: L
  verifyUrl?: string
  /** true = certificate image expected (placeholder until supplied); false = no image exists */
  hasCertificate: boolean
  certificateImage?: string | null
  kind: 'scholarship' | 'certificate'
}

export const credentials: Credential[] = [
  {
    id: 'mext',
    kind: 'scholarship',
    title: { en: 'Japanese Government (MEXT) Scholarship', ja: '国費外国人留学生（文部科学省奨学金）' },
    issuer: { en: 'Ministry of Education, Culture, Sports, Science and Technology', ja: '文部科学省' },
    date: { en: 'April 2022 — March 2026', ja: '2022年4月 — 2026年3月' },
    hasCertificate: false,
  },
  {
    id: 'aws-scholarship',
    kind: 'scholarship',
    title: { en: 'AWS AI/ML Scholarship', ja: 'AWS AI/ML スカラーシップ' },
    issuer: { en: 'Amazon Web Services', ja: 'Amazon Web Services' },
    date: { en: 'Scholarship recipient', ja: 'スカラーシップ受給' },
    hasCertificate: false,
  },
  {
    id: 'gci',
    kind: 'certificate',
    title: { en: 'GCI World — April 2026', ja: 'GCI World（2026年4月期）' },
    issuer: { en: 'University of Tokyo · Matsuo-Iwasawa Laboratory', ja: '東京大学 松尾・岩澤研究室' },
    date: { en: 'Issued August 31, 2026', ja: '2026年8月31日 発行' },
    detail: {
      en: 'Data science fundamentals and implementation. Final assessment passed.',
      ja: 'データサイエンスの基礎と実装。最終課題合格。',
    },
    hasCertificate: true,
    certificateImage: null,
  },
  {
    id: 'udacity',
    kind: 'certificate',
    title: { en: 'Future AWS AI Programmer Nanodegree', ja: 'Future AWS AI Programmer Nanodegree' },
    issuer: { en: 'AWS · Udacity', ja: 'AWS・Udacity' },
    date: { en: 'Completed September 29, 2026', ja: '2026年9月29日 修了' },
    verifyUrl: 'https://www.udacity.com/certificate/e/d12b3c04-900d-11f1-8c14-37e32a7c4aea',
    hasCertificate: true,
    certificateImage: null,
  },
  {
    id: 'ibm',
    kind: 'certificate',
    title: { en: 'Python 101 for Data Science', ja: 'Python 101 for Data Science' },
    issuer: { en: 'IBM · Cognitive Class', ja: 'IBM・Cognitive Class' },
    date: { en: 'Issued March 1, 2026', ja: '2026年3月1日 発行' },
    verifyUrl: 'https://courses.cognitiveclass.ai/certificates/660ed27dbb7040a598ab1aad044a2be8',
    hasCertificate: true,
    certificateImage: null,
  },
]

/* ------------------------------------------------------------------ */
/* Recruiter mode                                                      */
/* ------------------------------------------------------------------ */

export type RecruiterRole = {
  id: string
  title: L
  summary: L
  skills: string[]
  work: { label: L; href: string; note: L }[]
  education: L[]
  experience: L[]
  credentials: string[]
}

const eduIoT: L = {
  en: 'Institute of Technologists — Information Mechatronics, Uehara Lab (exp. Mar 2028)',
  ja: 'ものつくり大学 情報メカトロニクス学科 上原研究室（2028年3月卒業見込み）',
}
const eduOshima: L = {
  en: 'Oshima College — Electronic & Mechanical Engineering (2023–2026)',
  ja: '大島商船高専 電子機械工学科（2023–2026年）',
}
const expIntern: L = {
  en: 'IT/DX intern, 株式会社ジャパン・エンダストリアル (May 2026 – Present)',
  ja: '株式会社ジャパン・エンダストリアル IT/DX長期インターン（2026年5月 – 現在）',
}

export const recruiterRoles: RecruiterRole[] = [
  {
    id: 'ai',
    title: { en: 'AI / ML Engineer', ja: 'AI・機械学習エンジニア' },
    summary: {
      en: 'Hands-on PyTorch experience across NLP, computer vision and retrieval-augmented generation, supported by the AWS AI Programmer Nanodegree and University of Tokyo GCI data science training. Planned graduation research applies ML to aircraft trajectory prediction.',
      ja: 'PyTorchを用いた自然言語処理・画像認識・RAGの実装経験があり、AWS AI Programmer Nanodegreeおよび東京大学GCIでデータサイエンスを修得。卒業研究では機械学習による航空機の軌道予測に取り組む予定です。',
    },
    skills: ['Python', 'PyTorch', 'Transformer', 'CNN', 'RAG', 'Sentence Transformers', 'NumPy'],
    work: [
      { label: { en: 'SentimentScope', ja: 'SentimentScope' }, href: '/projects/sentimentscope', note: { en: 'Transformer NLP · 76.52% reported', ja: 'Transformer NLP・報告値76.52%' } },
      { label: { en: 'Dog Breed Classifier', ja: 'Dog Breed Classifier' }, href: '/projects/dog-breed-classifier', note: { en: 'Pretrained CNN comparison', ja: '学習済みCNNの比較' } },
      { label: { en: 'Mini RAG Engine', ja: 'Mini RAG Engine' }, href: '/projects/mini-rag-engine', note: { en: 'Local RAG with Llama 3.2', ja: 'Llama 3.2によるローカルRAG' } },
    ],
    education: [eduIoT],
    experience: [expIntern],
    credentials: ['udacity', 'aws-scholarship', 'gci', 'ibm'],
  },
  {
    id: 'robotics',
    title: { en: 'Robotics Engineer', ja: 'ロボットエンジニア' },
    summary: {
      en: 'Three years of electronic and mechanical engineering at a Japanese national college of technology, culminating in crawler robot research on autonomous movement with Arduino and embedded C++. Now extending into intelligent systems through information mechatronics.',
      ja: '高専の電子機械工学科で3年間学び、ArduinoとC++を用いたクローラロボットの自律移動研究に取り組みました。現在は情報メカトロニクスを通じて知能システムへと領域を広げています。',
    },
    skills: ['Arduino', 'C++', 'Embedded control', 'ROS', 'RViz', 'Raspberry Pi', 'SolidWorks', 'AutoCAD'],
    work: [
      { label: { en: 'Crawler robot research', ja: 'クローラロボット研究' }, href: '/#research', note: { en: 'Autonomous depart-and-return', ja: '出発・帰還の自律移動' } },
    ],
    education: [eduIoT, eduOshima],
    experience: [
      expIntern,
      { en: 'Short-term internship, Mitsubishi Heavy Industries Machinery Systems', ja: '三菱重工機械システム 短期インターンシップ' },
    ],
    credentials: ['mext'],
  },
  {
    id: 'software',
    title: { en: 'Software Engineer', ja: 'ソフトウェアエンジニア' },
    summary: {
      en: 'Builds working software from embedded C++ on microcontrollers to Python ML pipelines, with Git-based workflows and public repositories. Learning SQL and Docker to round out production fundamentals.',
      ja: 'マイコン上の組込みC++からPythonの機械学習パイプラインまで、動くソフトウェアを開発。Gitによる開発フローで成果を公開しています。現在はSQLとDockerを学習中です。',
    },
    skills: ['Python', 'C', 'C++', 'Java', 'Git', 'GitHub', 'Linux'],
    work: [
      { label: { en: 'Mini RAG Engine', ja: 'Mini RAG Engine' }, href: '/projects/mini-rag-engine', note: { en: 'End-to-end local pipeline', ja: 'ローカルで完結するパイプライン' } },
      { label: { en: 'SentimentScope', ja: 'SentimentScope' }, href: '/projects/sentimentscope', note: { en: 'PyTorch model implementation', ja: 'PyTorchによるモデル実装' } },
      { label: { en: 'Crawler robot firmware', ja: 'クローラロボット制御' }, href: '/#research', note: { en: 'Embedded C++', ja: '組込みC++' } },
    ],
    education: [eduIoT, eduOshima],
    experience: [expIntern],
    credentials: ['ibm', 'udacity'],
  },
  {
    id: 'dx',
    title: { en: 'IT / DX Engineer', ja: 'IT・DXエンジニア' },
    summary: {
      en: 'Currently driving industrial digital transformation as a long-term intern: researching IoT and robotics, publishing technical articles, and developing corporate training with Google Workspace, AppSheet, Power Platform and Copilot. Business-level Japanese (JLPT N2).',
      ja: '長期インターンとして産業DXに携わり、IoT・ロボティクスの調査、技術記事の執筆、Google Workspace・AppSheet・Power Platform・Copilotを活用した社内研修の作成を担当。日本語能力試験N2。',
    },
    skills: ['Google Workspace', 'AppSheet', 'Microsoft Power Platform', 'Copilot', 'Python'],
    work: [
      { label: { en: 'Technical publications', ja: '技術記事' }, href: '/#publications', note: { en: 'Published on Emdustrial', ja: 'Emdustrialにて公開' } },
      { label: { en: 'Training material development', ja: '研修資料の作成' }, href: '/#experience', note: { en: 'Corporate technology training', ja: '社内向け技術研修' } },
    ],
    education: [eduIoT],
    experience: [
      expIntern,
      { en: 'Short-term internship, Deloitte Tohmatsu', ja: 'デロイト トーマツ 短期インターンシップ' },
      { en: 'Short-term internship, Hitachi High-Tech Fielding', ja: '日立ハイテクフィールディング 短期インターンシップ' },
    ],
    credentials: ['gci', 'ibm'],
  },
]

/* ------------------------------------------------------------------ */
/* Contact & documents                                                 */
/* ------------------------------------------------------------------ */

export const documents: { title: L; format: string; href: string | null }[] = [
  { title: { en: 'Curriculum Vitae (English)', ja: '英文CV' }, format: 'PDF', href: '/documents/cv-en.pdf' },
  { title: { en: 'Japanese Resume (履歴書)', ja: '履歴書' }, format: 'PDF', href: '/documents/resume-ja.pdf' },
]

/* ------------------------------------------------------------------ */
/* UI strings                                                          */
/* ------------------------------------------------------------------ */

export const ui = {
  skip: { en: 'Skip to content', ja: '本文へスキップ' },
  search: { en: 'Search', ja: '検索' },
  searchPlaceholder: { en: 'Search sections, projects, actions…', ja: 'セクション・プロジェクト・操作を検索…' },
  noResults: { en: 'No results found.', ja: '該当する項目がありません。' },
  groupSections: { en: 'Sections', ja: 'セクション' },
  groupProjects: { en: 'Case studies', ja: 'ケーススタディ' },
  groupActions: { en: 'Actions', ja: '操作' },
  groupLinks: { en: 'Links', ja: 'リンク' },
  toggleTheme: { en: 'Toggle light / dark theme', ja: 'ライト／ダークを切り替え' },
  switchLanguage: { en: 'Switch to 日本語', ja: 'Switch to English' },
  openMenu: { en: 'Open menu', ja: 'メニューを開く' },
  closeMenu: { en: 'Close menu', ja: 'メニューを閉じる' },
  close: { en: 'Close', ja: '閉じる' },
  mainNav: { en: 'Main navigation', ja: 'メインナビゲーション' },
  ctaWork: { en: 'Explore My Work', ja: '制作実績を見る' },
  ctaJourney: { en: 'Discover My Journey', ja: '歩みをたどる' },
  reported: { en: 'Reported project result', ja: 'プロジェクト報告値' },
  reportedNote: {
    en: 'Figures are as reported in each project, not independently verified benchmarks.',
    ja: '数値は各プロジェクトでの報告値であり、第三者が検証したベンチマークではありません。',
  },
  readCase: { en: 'Read case study', ja: 'ケーススタディを読む' },
  repository: { en: 'Repository', ja: 'リポジトリ' },
  viewOnGitHub: { en: 'View on GitHub', ja: 'GitHubで見る' },
  category: { en: 'Category', ja: 'カテゴリ' },
  devType: { en: 'Development', ja: '開発形態' },
  stack: { en: 'Technologies', ja: '使用技術' },
  architecture: { en: 'Simplified architecture', ja: 'アーキテクチャ概要' },
  placeholder: { en: 'Placeholder', ja: 'プレースホルダー' },
  originalPhoto: { en: 'Original photograph — to be supplied', ja: 'オリジナル写真 — 後日掲載' },
  originalVideo: { en: 'Original experiment video — to be supplied', ja: 'オリジナル実験動画 — 後日掲載' },
  originalCert: { en: 'Original certificate — to be supplied', ja: '修了証の原本画像 — 後日掲載' },
  viewFullscreen: { en: 'View full screen', ja: '全画面で表示' },
  playVideo: { en: 'Play experiment video', ja: '実験動画を再生' },
  conceptual: { en: 'Conceptual visualization — not measured data', ja: '概念図 — 計測データではありません' },
  overview: { en: 'Overview', ja: '概要' },
  problem: { en: 'Problem', ja: '課題' },
  implementation: { en: 'Implementation', ja: '実装' },
  results: { en: 'Results', ja: '結果' },
  contribution: { en: 'Personal contribution', ja: '担当範囲' },
  limitations: { en: 'Limitations', ja: '制約・限界' },
  lessons: { en: 'Lessons learned', ja: '学び' },
  toBeAdded: { en: 'To be written — details will be added.', ja: '準備中 — 後日追記します。' },
  techArchitecture: { en: 'Technical architecture', ja: '技術構成' },
  process: { en: 'Development process', ja: '開発プロセス' },
  experiment: { en: 'Experiment', ja: '実験' },
  period: { en: 'Period', ja: '期間' },
  institution: { en: 'Institution', ja: '所属' },
  area: { en: 'Research area', ja: '研究領域' },
  researchInterests: { en: 'Research interests', ja: '研究テーマの関心' },
  current: { en: 'Current', ja: '現在' },
  previous: { en: 'Previous internships', ja: 'これまでのインターンシップ' },
  detailsTBA: { en: 'Details will be added.', ja: '詳細は後日掲載します。' },
  showDetails: { en: 'Show details', ja: '詳細を表示' },
  all: { en: 'All', ja: 'すべて' },
  articlesEmpty: {
    en: 'Article titles and direct links are being curated. Browse all published articles at the original source.',
    ja: '記事タイトルと個別リンクは現在整理中です。公開済みの記事は掲載元でご覧いただけます。',
  },
  visitSource: { en: 'Browse articles on Emdustrial', ja: 'Emdustrialで記事を見る' },
  verify: { en: 'Verify credential', ja: '認証を確認' },
  viewCertificate: { en: 'View certificate', ja: '修了証を表示' },
  noCertificate: { en: 'Achievement — no certificate image', ja: '実績（証書画像なし）' },
  scholarships: { en: 'Scholarships', ja: '奨学金' },
  certificates: { en: 'Certificates', ja: '修了証' },
  languages: { en: 'Languages', ja: '語学' },
  documents: { en: 'Professional documents', ja: '応募書類' },
  availableSoon: { en: 'Available soon', ja: '準備中' },
  download: { en: 'Download', ja: 'ダウンロード' },
  privacy: {
    en: 'Personal details such as address, date of birth and phone number are shared only on request.',
    ja: '住所・生年月日・電話番号などの個人情報は、ご依頼に応じて個別にお伝えします。',
  },
  focus: { en: 'Profile summary', ja: 'プロフィール概要' },
  keySkills: { en: 'Key skills', ja: '主なスキル' },
  relevantWork: { en: 'Relevant work', ja: '関連する取り組み' },
  education: { en: 'Education', ja: '学歴' },
  relevantCredentials: { en: 'Credentials', ja: '資格・実績' },
  selectRole: { en: 'Select a role', ja: '職種を選択' },
  backHome: { en: 'Back to portfolio', ja: 'ポートフォリオへ戻る' },
  nextProject: { en: 'Next project', ja: '次のプロジェクト' },
  print: { en: 'Print portfolio', ja: 'ポートフォリオを印刷' },
  footerNote: {
    en: 'Designed and engineered with care. All results shown are as reported; nothing here is fabricated.',
    ja: '丁寧に設計・実装しています。掲載している結果はすべて報告値であり、誇張や創作はありません。',
  },
  backToTop: { en: 'Back to top', ja: 'ページ上部へ' },
} satisfies Record<string, L>
