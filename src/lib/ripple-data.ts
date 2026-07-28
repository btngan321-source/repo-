export interface RplUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  online: boolean;
}

export interface RplChat {
  id: string;
  userId: string;
  lastMessage: string;
  time: string;
  unread?: number;
}

export interface RplReaction {
  emoji: string;
  userIds: string[];
}

export interface RplMessage {
  id: string;
  chatId: string;
  authorId: string;
  text?: string;
  image?: string;
  kind: "text" | "image" | "voice" | "sticker" | "file";
  time: string;
  replyTo?: string;
  reactions?: RplReaction[];
  replyPreview?: { authorId: string; text?: string; kind: string; image?: string };
}

export const currentUser: RplUser = {
  id: "me", name: "أحمد المنصور", username: "ahmad",
  avatar: "", online: true,
};

export const users: RplUser[] = [
  { id: "u1", name: "ليلى سليم", username: "laila", avatar: "", online: true },
  { id: "u2", name: "يوسف علي", username: "yousef", avatar: "", online: true },
  { id: "u3", name: "سارة محمود", username: "sara", avatar: "", online: false },
  { id: "u4", name: "نورة", username: "nora", avatar: "", online: true },
  { id: "u5", name: "خالد المنصور", username: "khaled", avatar: "", online: false },
  { id: "u6", name: "منى حسن", username: "mona", avatar: "", online: true },
];

export const chats: RplChat[] = [
  { id: "c1", userId: "u1", lastMessage: "شكراً لك 🌸", time: "12:45", unread: 2 },
  { id: "c2", userId: "u2", lastMessage: "متى الاجتماع القادم؟", time: "10:05" },
  { id: "c3", userId: "u3", lastMessage: "تم رفع الملف", time: "أمس", unread: 1 },
  { id: "c4", userId: "u4", lastMessage: "أرسلت لك الملف", time: "الاثنين" },
  { id: "c5", userId: "u5", lastMessage: "بالتوفيق!", time: "الاثنين" },
  { id: "c6", userId: "u6", lastMessage: "تم التحديث", time: "الأحد" },
];

export function getUser(id: string): RplUser | undefined {
  if (id === "me") return currentUser;
  return users.find((u) => u.id === id);
}

export const notificationsList: { id: string; text: string; time: string; read: boolean }[] = [
  { id: "n1", text: "ليلى سليم: ذكرتك في # التصميم", time: "قبل 5د", read: false },
  { id: "n2", text: "يوسف علي: أرسل رسالة خاصة", time: "قبل 20د", read: false },
  { id: "n3", text: "منى حسن: أرسلت طلب صداقة", time: "قبل ساعة", read: false },
  { id: "n4", text: "فريق التصميم: 12 رسالة جديدة", time: "أمس", read: true },
  { id: "n5", text: "خالد المنصور: قبل طلب الصداقة", time: "الاثنين", read: true },
];

export const eventsList: { id: string; title: string; when: string; where: string; members: number; tag: string }[] = [
  { id: "e1", title: "ورشة تصميم الواجهات الحديثة", when: "اليوم · 6:00 م", where: "أونلاين", members: 24, tag: "ورشة" },
  { id: "e2", title: "اجتماع فريق التطوير", when: "غداً · 10:00 ص", where: "قناة صوتية", members: 12, tag: "اجتماع" },
  { id: "e3", title: "لقاء رواد الأعمال الشهري", when: "الخميس · 8:00 م", where: "غرفة نقاش", members: 87, tag: "لقاء" },
  { id: "e4", title: "مؤتمر التقنية العربي", when: "15 يوليو · 9:00 ص", where: "دبي", members: 340, tag: "مؤتمر" },
];

export const friendsList = [
  { name: "ليلى سليم", handle: "@laila", status: "متصلة الآن", online: true, mutual: 12, bio: "مطورة واجهات أمامية", avatarBg: "bg-pink-500", lastSeen: "", category: "مفضلة" as const },
  { name: "يوسف علي", handle: "@yousef", status: "في مكالمة", online: true, mutual: 8, bio: "مصمم جرافيك", avatarBg: "bg-blue-500", lastSeen: "", category: "أصدقاء" as const },
  { name: "سارة محمود", handle: "@sara", status: "آخر ظهور قبل ساعة", online: false, mutual: 5, bio: "طالبة طب", avatarBg: "bg-emerald-500", lastSeen: "منذ ساعة", category: "أصدقاء" as const },
  { name: "خالد المنصور", handle: "@khaled", status: "متصل الآن", online: true, mutual: 14, bio: "مطور Full Stack", avatarBg: "bg-amber-500", lastSeen: "", category: "مفضلة" as const },
  { name: "منى حسن", handle: "@mona", status: "آخر ظهور أمس", online: false, mutual: 3, bio: "مهندسة برمجيات", avatarBg: "bg-purple-500", lastSeen: "أمس", category: "مقربون" as const },
  { name: "أحمد الراشد", handle: "@ahmed", status: "متصل الآن", online: true, mutual: 7, bio: "محتوى تقني", avatarBg: "bg-rose-500", lastSeen: "", category: "أصدقاء" as const },
  { name: "نورة السالم", handle: "@noura", status: "آخر ظهور قبل 3 ساعات", online: false, mutual: 9, bio: "مديرة مشاريع", avatarBg: "bg-cyan-500", lastSeen: "منذ 3 ساعات", category: "مفضلة" as const },
  { name: "فهد العتيبي", handle: "@fahad", status: "متصل الآن", online: true, mutual: 6, bio: "مهتم بالذكاء الاصطناعي", avatarBg: "bg-indigo-500", lastSeen: "", category: "أصدقاء" as const },
];

export const communitiesList = [
  { id: "c1", name: "مطوّرو الويب العربي", members: "12,430", tag: "تقنية", desc: "مجتمع لمطوّري الواجهات والخوادم في العالم العربي.", trending: true },
  { id: "c2", name: "مصممو UX/UI", members: "8,120", tag: "تصميم", desc: "مساحة للمصممين لمشاركة الأعمال والنقاش المهني." },
  { id: "c3", name: "رواد الأعمال العرب", members: "5,640", tag: "أعمال", desc: "شبكة لرواد الأعمال والمستثمرين." },
  { id: "c4", name: "صنّاع المحتوى", members: "9,875", tag: "إعلام", desc: "لصنّاع الفيديو والبودكاست والمحتوى المكتوب.", trending: true },
  { id: "c5", name: "معلّمو البرمجة", members: "3,210", tag: "تعليم", desc: "منصة تبادل الخبرات لمعلمي البرمجة." },
  { id: "c6", name: "الفنون الرقمية", members: "6,780", tag: "فنون", desc: "للفنانين الرقميين، رسّامين، ومصوّري 3D." },
];

export type RplChannel = { id: string; name: string; type: "text" | "voice"; group: string; unread?: number };

export type RplCommunity = { name: string; icon: string; members: number; channels: RplChannel[]; onlineMembers: number };

export const communityData: Record<string, RplCommunity> = {
  c1: { name: "مطوّرو الويب العربي", icon: "م", members: 12430, onlineMembers: 342,
    channels: [
      { id: "ch-welcome", name: "مرحباً", type: "text", group: "معلومات" },
      { id: "ch-general", name: "عام", type: "text", group: "تواصل" },
      { id: "ch-devs", name: "تطوير", type: "text", group: "تواصل", unread: 5 },
      { id: "ch-design", name: "تصميم", type: "text", group: "تواصل", unread: 2 },
      { id: "ch-jobs", name: "عروض عمل", type: "text", group: "فرص" },
      { id: "vc-lounge", name: "روم الاستراحة", type: "voice", group: "صوتي" },
      { id: "vc-meet", name: "الاجتماعات", type: "voice", group: "صوتي" },
    ] },
  c2: { name: "مصممو UX/UI", icon: "ص", members: 8120, onlineMembers: 187,
    channels: [
      { id: "chw2", name: "مرحباً", type: "text", group: "معلومات" },
      { id: "chg2", name: "عام", type: "text", group: "تواصل", unread: 3 },
      { id: "chp2", name: "معرض الأعمال", type: "text", group: "تواصل" },
      { id: "chf2", name: "ملاحظات", type: "text", group: "فرص" },
      { id: "vc2", name: "النقاش الصوتي", type: "voice", group: "صوتي" },
    ] },
  c3: { name: "رواد الأعمال العرب", icon: "ر", members: 5640, onlineMembers: 98,
    channels: [
      { id: "chw3", name: "مرحباً", type: "text", group: "معلومات" },
      { id: "chg3", name: "عام", type: "text", group: "تواصل" },
      { id: "ch-inv", name: "فرص استثمارية", type: "text", group: "فرص", unread: 2 },
      { id: "ch-adv", name: "استشارات", type: "text", group: "فرص" },
      { id: "vc3", name: "غرفة الاجتماعات", type: "voice", group: "صوتي" },
    ] },
  c4: { name: "صنّاع المحتوى", icon: "ص", members: 9875, onlineMembers: 254,
    channels: [
      { id: "chw4", name: "مرحباً", type: "text", group: "معلومات" },
      { id: "chg4", name: "عام", type: "text", group: "تواصل", unread: 7 },
      { id: "ch-yt", name: "يوتيوب", type: "text", group: "منصات" },
      { id: "ch-pod", name: "بودكاست", type: "text", group: "منصات" },
      { id: "ch-written", name: "كتابة", type: "text", group: "منصات" },
      { id: "vc4", name: "نقاشات صوتية", type: "voice", group: "صوتي" },
    ] },
  c5: { name: "معلّمو البرمجة", icon: "م", members: 3210, onlineMembers: 76,
    channels: [
      { id: "chw5", name: "مرحباً", type: "text", group: "معلومات" },
      { id: "chg5", name: "عام", type: "text", group: "تواصل" },
      { id: "ch-res", name: "مصادر تعليمية", type: "text", group: "محتوى" },
      { id: "ch-q", name: "أسئلة ونقاش", type: "text", group: "محتوى" },
      { id: "vc5", name: "غرفة التدريس", type: "voice", group: "صوتي" },
    ] },
  c6: { name: "الفنون الرقمية", icon: "ف", members: 6780, onlineMembers: 143,
    channels: [
      { id: "chw6", name: "مرحباً", type: "text", group: "معلومات" },
      { id: "chg6", name: "عام", type: "text", group: "تواصل", unread: 1 },
      { id: "ch-gal", name: "معرض الأعمال", type: "text", group: "أعمال" },
      { id: "ch-3d", name: "3D مودلينغ", type: "text", group: "أعمال" },
      { id: "vc6", name: "النقاش الفني", type: "voice", group: "صوتي" },
    ] },
};

export const restoredCommunities: Set<string> = new Set();
export const restoredChannels: Set<string> = new Set();

export function addCommunityEntry(id: string, name: string) {
  const chId = "ch-" + id;
  communityData[id] = {
    name, icon: name.charAt(0), members: 0, onlineMembers: 0,
    channels: [
      { id: chId + "-welcome", name: "مرحباً", type: "text", group: "معلومات" },
      { id: chId + "-general", name: "عام", type: "text", group: "تواصل" },
    ],
  };
}

/* ── Post Types for Feed ── */

export type RplPost = {
  id: string;
  community: string;
  communityName: string;
  author: string;
  time: string;
  title: string;
  preview: string;
  image?: string;
  tags: string[];
  votes: number;
  comments: number;
};

export const feedPosts: RplPost[] = [
  {
    id: "p1", community: "design", communityName: "التصميم",
    author: "ليلى الحسن", time: "منذ ساعتين",
    title: "أنظمة التصميم في 2026: ما الذي تغير فعلاً؟",
    preview: "بعد ثلاث سنوات من العمل على أنظمة تصميم في شركات مختلفة، لاحظت تحولاً واضحاً نحو الرموز الدلالية وابتعاداً عن المكونات الصلبة.",
    tags: ["تصميم", "أنظمة", "UX"], votes: 342, comments: 58,
  },
  {
    id: "p2", community: "ai", communityName: "الذكاء الاصطناعي",
    author: "خالد المطيري", time: "منذ 4 ساعات",
    title: "نماذج اللغة الصغيرة تتفوق على العملاقة في مهام محددة",
    preview: "دراسة جديدة تظهر أن النماذج المدربة بدقة على مجالات ضيقة قد تتفوق على النماذج الكبيرة العامة بنسبة تصل إلى 40٪...",
    image: "gradient", tags: ["AI", "بحث", "نماذج"], votes: 1245, comments: 213,
  },
  {
    id: "p3", community: "startups", communityName: "الشركات الناشئة",
    author: "نور العتيبي", time: "منذ 6 ساعات",
    title: "لماذا فشلت شركتي الأولى — وكيف نجحت الثانية",
    preview: "قصة صادقة عن ثلاث سنوات من التعلم المؤلم. المشكلة لم تكن في المنتج، بل في فهم السوق.",
    tags: ["ريادة", "قصص", "نمو"], votes: 892, comments: 147,
  },
  {
    id: "p4", community: "tech", communityName: "التكنولوجيا",
    author: "أحمد الشمري", time: "منذ يوم",
    title: "Bun 2.0 وأداء JavaScript على الحافة",
    preview: "قياسات أداء حقيقية بين Bun و Node و Deno على أعباء عمل الحافة. النتائج مفاجئة في بعض الحالات...",
    tags: ["JavaScript", "أداء", "Bun"], votes: 512, comments: 89,
  },
  {
    id: "p5", community: "writing", communityName: "الكتابة",
    author: "سارة الفهد", time: "منذ يومين",
    title: "الكتابة اليومية غيّرت طريقة تفكيري كلياً",
    preview: "بدأت التحدي منذ عام. 500 كلمة يومياً، بلا استثناءات. إليكم ما حدث لعقلي ولإنتاجيتي...",
    tags: ["كتابة", "عادات", "إنتاجية"], votes: 267, comments: 42,
  },
];

/* ── Forum Types & Data ── */

export type ForumComment = {
  id: string;
  postId: string;
  authorId: string;
  text: string;
  time: string;
  upvotes: number;
  downvotes: number;
  replies: ForumComment[];
};

export type RplFile = {
  name: string;
  size: string;
  icon: string;
};

export type ForumPost = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  community: string;
  communityIcon: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  time: string;
  tags: string[];
  images?: string[];
  files?: RplFile[];
};

export const forumPosts: ForumPost[] = [
  { id: "fp1", title: "💡 فكرة: هاكاثون تطوير تطبيقات ويب", content: "اقترح ننظم هاكاثون افتراضي لبناء تطبيقات ويب خلال 48 ساعة. الفائز يحصل على فرصة تدريب في شركة تقنية. شاركونا آراءكم!", authorId: "u1", community: "مطوري الويب", communityIcon: "🌐", upvotes: 24, downvotes: 2, commentCount: 15, time: "منذ 3 ساعات", tags: ["فكرة", "فعاليات"], images: ["https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop"] },
  { id: "fp2", title: "🚀 أعلنوا عن إطار عمل عربي مفتوح المصدر!", content: "فريق من المطورين العرب أطلق إطار عمل جديد للـ Node.js باللغة العربية. الهدف تسهيل البرمجة للناطقين بالعربية. رأيكم؟", authorId: "u3", community: "أخبار تقنية", communityIcon: "📰", upvotes: 42, downvotes: 1, commentCount: 28, time: "منذ 7 ساعات", tags: ["أخبار", "Open Source"] },
  { id: "fp3", title: "❓ سؤال: أفضل طريقة لتعلم React في 2026؟", content: "أنا جديد في عالم الويب وأبي نصيحة عن أفضل المصادر لتعلم React. هل تنصحوني أبدأ بـ Next.js ولا أتعلم React أولاً؟", authorId: "u5", community: "مطوري الويب", communityIcon: "🌐", upvotes: 18, downvotes: 0, commentCount: 34, time: "منذ يوم", tags: ["سؤال", "تعلم"] },
  { id: "fp4", title: "📊 استطلاع: ما هي قاعدة البيانات المفضلة لديك؟", content: "PostgreSQL vs MongoDB vs SQLite — win? 🤔", authorId: "u2", community: "قواعد البيانات", communityIcon: "🗄️", upvotes: 31, downvotes: 3, commentCount: 42, time: "منذ يومين", tags: ["استطلاع", "قواعد بيانات"] },
  { id: "fp5", title: "🎯 تحدي: اكتب أداة CLI بالـ Rust في أسبوع", content: "مسابقة صغيرة: كل مشارك يبني أداة سطر أوامر بـ Rust. الأفضل من حيث الأداء والتصميم يفوز باشتراك سنة في GitHub Copilot!", authorId: "me", community: "لغة Rust", communityIcon: "🦀", upvotes: 56, downvotes: 1, commentCount: 22, time: "منذ 3 أيام", tags: ["تحدي", "Rust"] },
  { id: "fp6", title: "📝 دليل شامل: رفع ملقّ ذاتي بأقل من 10 دولار شهرياً", content: "شرحت بالتفصيل كيف ترفع تطبيق Next.js كامل مع قاعدة بيانات فوق VPS رخيص. الرابط بالمقال.", authorId: "u4", community: "DevOps", communityIcon: "⚙️", upvotes: 67, downvotes: 0, commentCount: 19, time: "منذ 4 أيام", tags: ["دليل", "DevOps"], files: [{ name: "deploy-guide.pdf", size: "2.4 MB", icon: "📄" }, { name: "server-config.zip", size: "1.1 MB", icon: "📦" }] },
  { id: "fp7", title: "🎨 معرض: تصاميم واجهات مستخدم عربية 2026", content: "مجموعة من أفضل تصاميم UI/UX باللغة العربية لعام 2026. كل تصميم يحوي مميزات فريدة. شاركوني رأيكم!", authorId: "u3", community: "تصميم", communityIcon: "🎨", upvotes: 39, downvotes: 2, commentCount: 17, time: "منذ 5 أيام", tags: ["تصميم", "UI/UX"], images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&h=300&fit=crop"] },
  { id: "fp8", title: "💻 أعلن عن وظيفة: Senior Frontend Developer", content: "شركة ناشئة في الرياض تبحث عن مطور Frontend Senior خبرة 3+ سنوات. دوام عن بعد. المرتب: 12-15 ألف ريال.", authorId: "u6", community: "وظائف", communityIcon: "💼", upvotes: 48, downvotes: 5, commentCount: 31, time: "منذ أسبوع", tags: ["وظائف", "Frontend"] },
  { id: "fp9", title: "🤔 نقاش: هل الذكاء الاصطناعي راح يستبدل المبرمجين؟", content: "مع التطور السريع في AI و ChatGPT و Copilot، كيف تشوفون مستقبل البرمجة؟ هل راح تصير البرمجة مهارة أساسية مثل القراءة والكتابة؟", authorId: "u5", community: "نقاشات", communityIcon: "💬", upvotes: 73, downvotes: 8, commentCount: 89, time: "منذ أسبوع", tags: ["نقاش", "AI"] },
  { id: "fp10", title: "🔐 دليل: تأمين API الخاص بك بأفضل الممارسات", content: "شرح متكامل عن كيفية تأمين REST API باستخدام JWT, Rate Limiting, CORS, و Helmet. مع أمثلة عملية في Node.js.", authorId: "u2", community: "أمان", communityIcon: "🔒", upvotes: 55, downvotes: 1, commentCount: 14, time: "منذ أسبوعين", tags: ["دليل", "API", "أمان"], files: [{ name: "api-security-checklist.pdf", size: "856 KB", icon: "📄" }] },
];

export const forumComments: Record<string, ForumComment[]> = {
  fp1: [
    { id: "fc1", postId: "fp1", authorId: "u2", text: "فكرة رائعة! أنا معكم. نقدر نستخدم Discord و GitHub للتنظيم.", time: "منذ 3 ساعات", upvotes: 12, downvotes: 1, replies: [
      { id: "fc1r1", postId: "fp1", authorId: "me", text: "بالضبط! عندي سيرفر جاهز نقدر نستخدمه.", time: "منذ ساعتين", upvotes: 5, downvotes: 0, replies: [] },
      { id: "fc1r2", postId: "fp1", authorId: "u1", text: "أنا بقترح نستخدم Notion للتخطيط.", time: "منذ ساعة", upvotes: 3, downvotes: 0, replies: [] },
    ]},
    { id: "fc2", postId: "fp1", authorId: "u4", text: "متى الموعد المقترح؟", time: "منذ ساعتين", upvotes: 8, downvotes: 0, replies: [
      { id: "fc2r1", postId: "fp1", authorId: "u1", text: "نقترح آخر أسبوع من الشهر الجاي عشان الكل يكون فاضي.", time: "منذ ساعة", upvotes: 6, downvotes: 0, replies: [] },
    ]},
    { id: "fc3", postId: "fp1", authorId: "u3", text: "حلو! أنا مهتمة جدا 🚀", time: "منذ ساعة", upvotes: 4, downvotes: 0, replies: [] },
  ],
  fp9: [
    { id: "fc9", postId: "fp9", authorId: "u1", text: "أنا أشوف AI راح يكون أداة مساعدة مو بديل. المبرمجين اللي يتقنون استخدامه هم اللي راح يتفوقون.", time: "منذ 6 أيام", upvotes: 45, downvotes: 2, replies: [
      { id: "fc9r1", postId: "fp9", authorId: "u2", text: "أتوقع البرمجة راح تصير أقل تعقيداً لكن الإبداع والتفكير النقدي راح يزيد أهميته.", time: "منذ 5 أيام", upvotes: 23, downvotes: 1, replies: [] },
      { id: "fc9r2", postId: "fp9", authorId: "me", text: "أتفق! AI يكتب كود لكنه ما يفهم business requirements", time: "منذ 4 أيام", upvotes: 31, downvotes: 0, replies: [] },
    ]},
    { id: "fc10", postId: "fp9", authorId: "u4", text: "أنا استخدم Copilot يومياً و إنتاجيتي زادت ٣٠٪ على الأقل. ما أتخيل أرجع للشفا وراه 😂", time: "منذ 5 أيام", upvotes: 34, downvotes: 1, replies: [] },
    { id: "fc11", postId: "fp9", authorId: "u6", text: "الذكاء الاصطناعي بيغير طبيعة الوظيفة مو يلغيها. المبرمجين راح يصيرون مخرجين أكثر.", time: "منذ 4 أيام", upvotes: 28, downvotes: 3, replies: [] },
  ],
};