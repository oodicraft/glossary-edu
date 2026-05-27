export type LessonUnitId =
  | "who-am-i-talking-to"
  | "what-does-it-know"
  | "what-can-it-touch"
  | "why-does-it-fail"
  | "how-do-i-brief-it"
  | "how-do-i-check-it"
  | "how-do-i-continue";

export type ContentStatus = "ai-draft" | "reviewed";

export type LessonUnit = {
  id: LessonUnitId;
  titleZh: string;
  titleEn: string;
};

export type Lesson = {
  slug: string;
  sourceTerm: string;
  unit: LessonUnitId;
  term: string;
  zhExplanation: string;
  plainEnglish: string;
  practiceIntentZh: string;
  recommendedCommand: string;
  selfChecks: string[];
  contentStatus: ContentStatus;
};

export const lessonUnits: LessonUnit[] = [
  {
    id: "who-am-i-talking-to",
    titleZh: "我在和谁说话",
    titleEn: "Who am I talking to?",
  },
  {
    id: "what-does-it-know",
    titleZh: "它现在知道什么",
    titleEn: "What does it know?",
  },
  {
    id: "what-can-it-touch",
    titleZh: "它能动什么",
    titleEn: "What can it touch?",
  },
  {
    id: "why-does-it-fail",
    titleZh: "它为什么会错",
    titleEn: "Why does it fail?",
  },
  {
    id: "how-do-i-brief-it",
    titleZh: "我怎么交代任务",
    titleEn: "How do I brief it?",
  },
  {
    id: "how-do-i-check-it",
    titleZh: "我怎么验收",
    titleEn: "How do I check it?",
  },
  {
    id: "how-do-i-continue",
    titleZh: "我怎么继续",
    titleEn: "How do I continue?",
  },
];

export const lessons: Lesson[] = [
  {
    slug: "model",
    sourceTerm: "Model",
    unit: "who-am-i-talking-to",
    term: "model",
    zhExplanation:
      "模型是负责生成文字的核心参数系统。它会根据已经看到的内容预测下一段输出，但它自己不会读文件、运行命令或修改代码。你真正协作的通常不是裸模型，而是被工具和规则包起来的 agent。",
    plainEnglish:
      "A model is the prediction engine that generates text, but it cannot act on your project by itself.",
    practiceIntentZh:
      "请用英文要求 agent 不要只换模型，而是先检查工具和指令配置。",
    recommendedCommand:
      "Before switching models, check whether the tools and system instructions are configured correctly.",
    selfChecks: [
      "是否区分了 model 和 agent？",
      "是否说明要先检查工具或系统指令？",
      "是否避免把模型当成能直接操作项目的东西？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "agent",
    sourceTerm: "Agent",
    unit: "who-am-i-talking-to",
    term: "agent",
    zhExplanation:
      "Agent 是你实际对话和协作的对象：一个模型，加上系统指令、工具、上下文窗口和交互流程。它能根据你的要求读文件、调用工具、修改项目，但能力边界取决于当前 harness 给它什么。",
    plainEnglish:
      "An agent is a model in motion, wrapped with tools, instructions, and a working context.",
    practiceIntentZh: "请用英文让 agent 先阅读项目文件，再提出修改计划。",
    recommendedCommand:
      "Read the relevant project files first, then propose a plan before making changes.",
    selfChecks: [
      "是否直接对 agent 下达可执行的工作顺序？",
      "是否要求先读取相关文件？",
      "是否把计划放在修改之前？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "session",
    sourceTerm: "Session",
    unit: "who-am-i-talking-to",
    term: "session",
    zhExplanation:
      "Session 是一次有边界的协作过程。它会累积消息、工具结果和读过的文件，直到关闭、清空或压缩。任务太大时，一个 session 会变得拥挤，应该拆分或交接。",
    plainEnglish:
      "A session is one bounded run of work with an agent, accumulating context until it ends or is compacted.",
    practiceIntentZh:
      "请用英文要求 agent 把这个大任务拆成多个 session 可以完成的小部分。",
    recommendedCommand:
      "Split this work into smaller parts that can be completed across separate sessions.",
    selfChecks: [
      "是否表达了任务太大需要拆分？",
      "是否提到了 separate sessions？",
      "是否避免要求在一个 session 里硬做完全部工作？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "turn",
    sourceTerm: "Turn",
    unit: "who-am-i-talking-to",
    term: "turn",
    zhExplanation:
      "Turn 是你发出一条消息后，agent 为回应这条消息所做的全部事情，直到它把控制权交还给你。一个 turn 里可能包含多次工具调用和多次模型请求。",
    plainEnglish:
      "A turn is your message plus everything the agent does before it responds back to you.",
    practiceIntentZh:
      "请用英文要求 agent 在这个 turn 里只做调查，不要修改文件。",
    recommendedCommand:
      "In this turn, only inspect the codebase and do not modify any files.",
    selfChecks: [
      "是否明确限定了 this turn？",
      "是否说明只做调查或 inspect？",
      "是否明确禁止修改文件？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "context",
    sourceTerm: "Context",
    unit: "what-does-it-know",
    term: "context",
    zhExplanation:
      "Context 是 agent 现在真正掌握、并且和任务有关的信息。它不是整个项目，也不是所有历史记录。把文件、错误日志或设计决定读进来，就是让它们进入当前 context。",
    plainEnglish:
      "Context is the relevant information the agent currently has for the task.",
    practiceIntentZh:
      "请用英文要求 agent 在修改 API handler 前先把 schema 文件读进 context。",
    recommendedCommand:
      "Load the schema file into context before editing the API handler.",
    selfChecks: [
      "是否说明要加载什么信息？",
      "是否说明加载发生在修改之前？",
      "是否把 context 当作当前任务相关信息，而不是长期记忆？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "context-window",
    sourceTerm: "Context window",
    unit: "what-does-it-know",
    term: "context window",
    zhExplanation:
      "Context window 是模型每次请求时能看到的全部内容容量。它是有限的，不等于永久记忆。内容塞得太多时，重要信息可能被挤远，agent 的判断会变差。",
    plainEnglish:
      "A context window is the finite amount of information the model can see in one request.",
    practiceIntentZh:
      "请用英文要求 agent 不要粘贴整个仓库，只读取当前任务需要的文件。",
    recommendedCommand:
      "Do not load the whole repository; read only the files needed for this task.",
    selfChecks: [
      "是否体现 context window 是有限的？",
      "是否要求选择相关文件？",
      "是否避免把整个仓库一次性塞进去？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "system-prompt",
    sourceTerm: "System prompt",
    unit: "what-does-it-know",
    term: "system prompt",
    zhExplanation:
      "System prompt 是 harness 给 agent 的长期工作说明，通常每次请求都会带上。它决定 agent 的身份、行为规则、可用工具和项目约定，比你的一条普通消息更靠前。",
    plainEnglish:
      "A system prompt is the standing instruction that shapes how the agent behaves.",
    practiceIntentZh: "请用英文要求 agent 遵守项目里的 AGENTS.md 指令。",
    recommendedCommand:
      "Follow the instructions in AGENTS.md while working on this project.",
    selfChecks: [
      "是否把规则来源说清楚？",
      "是否要求 agent 按项目约定工作？",
      "是否没有把 system prompt 误写成普通聊天建议？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "tool",
    sourceTerm: "Tool",
    unit: "what-can-it-touch",
    term: "tool",
    zhExplanation:
      "Tool 是 harness 暴露给 agent 的函数，比如读文件、搜索、运行命令。Agent 不能凭空看见或改变环境，它必须通过工具获得结果，再根据结果决定下一步。",
    plainEnglish:
      "A tool is a function the agent can call to inspect or change its environment.",
    practiceIntentZh:
      "请用英文要求 agent 使用搜索工具找到相关文件，而不是猜文件位置。",
    recommendedCommand:
      "Use the search tool to find the relevant files instead of guessing where they are.",
    selfChecks: [
      "是否要求使用具体工具能力？",
      "是否避免让 agent 靠猜？",
      "是否体现工具是 agent 接触环境的方式？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "tool-call",
    sourceTerm: "Tool call",
    unit: "what-can-it-touch",
    term: "tool call",
    zhExplanation:
      "Tool call 是模型输出的一段结构化请求，说明要调用哪个工具以及参数是什么。模型说“我会运行测试”不等于真的运行了，必须看到 harness 执行了对应工具调用。",
    plainEnglish:
      "A tool call is the structured request an agent makes for the harness to run a tool.",
    practiceIntentZh:
      "请用英文要求 agent 真正运行测试，而不是只描述它会运行测试。",
    recommendedCommand:
      "Actually run the test command and show me the tool result, not just a description.",
    selfChecks: [
      "是否要求实际运行命令？",
      "是否区分描述和 tool call？",
      "是否要求看到结果？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "tool-result",
    sourceTerm: "Tool result",
    unit: "what-can-it-touch",
    term: "tool result",
    zhExplanation:
      "Tool result 是工具执行后返回给 agent 的内容，可能是文件内容、命令输出或错误。Agent 对环境的判断只能基于这些结果；如果结果是权限错误，它看到的也只有错误。",
    plainEnglish:
      "A tool result is the output or error returned after a tool call runs.",
    practiceIntentZh:
      "请用英文要求 agent 根据测试输出继续修复，不要忽略失败结果。",
    recommendedCommand:
      "Use the test output from the tool result to guide the next fix.",
    selfChecks: [
      "是否要求根据 tool result 行动？",
      "是否说明结果来自测试输出？",
      "是否避免忽略错误信息？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "filesystem",
    sourceTerm: "Filesystem",
    unit: "what-can-it-touch",
    term: "filesystem",
    zhExplanation:
      "Filesystem 是 agent 工作时面对的文件和目录树。源码、配置、脚本和项目说明都在里面。Agent 是否能读到正确文件，取决于它当前连接的是哪个 filesystem 和项目根目录。",
    plainEnglish:
      "A filesystem is the tree of files and directories the coding agent can read and edit.",
    practiceIntentZh: "请用英文要求 agent 确认自己在正确的项目根目录下工作。",
    recommendedCommand:
      "Confirm that you are working from the correct project root before reading or editing files.",
    selfChecks: [
      "是否要求确认项目根目录？",
      "是否把读写文件和 filesystem 联系起来？",
      "是否避免在错误目录里开始修改？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "sandbox",
    sourceTerm: "Sandbox",
    unit: "what-can-it-touch",
    term: "sandbox",
    zhExplanation:
      "Sandbox 是隔离的运行环境，用来限制 agent 行为的影响范围。即使 agent 运行了危险命令，伤害也被限制在容器、虚拟机或受限文件系统里。",
    plainEnglish:
      "A sandbox is an isolated environment that limits what agent actions can damage.",
    practiceIntentZh:
      "请用英文要求 agent 只在 sandbox 中运行可能有风险的命令。",
    recommendedCommand:
      "Run risky commands only inside the sandbox, with no production credentials available.",
    selfChecks: [
      "是否说明命令有风险？",
      "是否要求在 sandbox 内运行？",
      "是否提到不要暴露生产凭据？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "permission-request",
    sourceTerm: "Permission request",
    unit: "what-can-it-touch",
    term: "permission request",
    zhExplanation:
      "Permission request 是 harness 在执行未预先批准的工具调用前向人类发出的确认。它让高风险操作停下来等待你判断，批准才执行，拒绝则把拒绝结果交回 agent。",
    plainEnglish:
      "A permission request is a human approval step before a risky or unapproved tool call runs.",
    practiceIntentZh: "请用英文要求 agent 在删除文件或安装依赖前先请求权限。",
    recommendedCommand:
      "Ask for permission before deleting files or installing new dependencies.",
    selfChecks: [
      "是否列出了需要审批的风险动作？",
      "是否明确要求 ask for permission？",
      "是否体现人类在环的控制点？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "hallucination",
    sourceTerm: "Hallucination",
    unit: "why-does-it-fail",
    term: "hallucination",
    zhExplanation:
      "Hallucination 是模型自信但错误的输出。它可能编造不存在的事实，也可能在已有 context 里漂移。解决方式不是单纯责备模型，而是补正确资料、缩短任务或重新整理 context。",
    plainEnglish: "A hallucination is a confident but wrong model output.",
    practiceIntentZh:
      "请用英文要求 agent 不要猜 API，而是先读取官方文档或本地类型定义。",
    recommendedCommand:
      "Do not guess the API; read the official docs or local type definitions first.",
    selfChecks: [
      "是否明确禁止猜测？",
      "是否指定可靠资料来源？",
      "是否把错误风险和缺少 context 联系起来？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "knowledge-cutoff",
    sourceTerm: "Knowledge cutoff",
    unit: "why-does-it-fail",
    term: "knowledge cutoff",
    zhExplanation:
      "Knowledge cutoff 是模型训练知识停止更新的时间点。这个日期之后的新库、新 API 或新事件，模型可能不知道，容易根据旧知识编造。你需要把最新文档加载进 context。",
    plainEnglish:
      "A knowledge cutoff is the date after which the model has no built-in knowledge.",
    practiceIntentZh:
      "请用英文要求 agent 在使用新版 SDK 前先读取当前版本文档。",
    recommendedCommand:
      "Before using this SDK, read the documentation for the current version.",
    selfChecks: [
      "是否提到 current version？",
      "是否要求先读文档？",
      "是否避免依赖模型旧知识？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "spec",
    sourceTerm: "Spec",
    unit: "how-do-i-brief-it",
    term: "spec",
    zhExplanation:
      "Spec 是描述一项较大工作的交接文档，说明要构建什么、边界是什么、可以拆成哪些 ticket。它不是每一步的详细操作，而是让多个 session 能围绕同一目标工作。",
    plainEnglish:
      "A spec is a shared description of what should be built across multiple sessions or tickets.",
    practiceIntentZh:
      "请用英文要求 agent 先写一份 spec，再把工作拆成 tickets。",
    recommendedCommand:
      "Write a spec for this feature first, then break the work into tickets.",
    selfChecks: [
      "是否先要求 spec？",
      "是否说明要拆成 tickets？",
      "是否把 spec 当作目标和边界，而不是代码实现细节？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "progressive-disclosure",
    sourceTerm: "Progressive disclosure",
    unit: "how-do-i-brief-it",
    term: "progressive disclosure",
    zhExplanation:
      "Progressive disclosure 是只给 agent 当前步骤需要的 context，同时留下指向其他资料的线索。这样可以减少无关信息占用窗口，让 agent 在需要时再读取更多内容。",
    plainEnglish:
      "Progressive disclosure means giving the agent only the context it needs now, with pointers to more.",
    practiceIntentZh:
      "请用英文要求 agent 先读取当前任务相关文件，之后需要时再打开完整设计文档。",
    recommendedCommand:
      "Read the files needed for this task first, and open the full design doc only if you need it.",
    selfChecks: [
      "是否先限制当前需要的 context？",
      "是否保留后续读取更多资料的入口？",
      "是否避免一次性加载全部材料？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "automated-check",
    sourceTerm: "Automated check",
    unit: "how-do-i-check-it",
    term: "automated check",
    zhExplanation:
      "Automated check 是能在环境里自动运行并给出通过或失败结果的验证，比如测试、类型检查、lint 或 build。它不负责审美和判断，但能让 agent 根据明确失败信号自我修复。",
    plainEnglish:
      "An automated check is a deterministic pass-or-fail verification such as tests, lint, or build.",
    practiceIntentZh: "请用英文要求 agent 修改后运行测试、类型检查和 lint。",
    recommendedCommand:
      "After making the change, run the tests, typecheck, and lint.",
    selfChecks: [
      "是否列出具体 automated checks？",
      "是否放在修改之后？",
      "是否要求运行而不是只说明应该运行？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "human-review",
    sourceTerm: "Human review",
    unit: "how-do-i-check-it",
    term: "human review",
    zhExplanation:
      "Human review 是人类亲自阅读 agent 产出的代码或 diff，并形成判断。只看 agent 的总结不算 review，因为真正的工件是代码变化本身，不是它对变化的描述。",
    plainEnglish:
      "Human review means a person reads the produced code or diff and judges it directly.",
    practiceIntentZh:
      "请用英文要求 agent 修改完成后展示 diff，方便你人工 review。",
    recommendedCommand:
      "After the changes are done, show me the diff so I can review it myself.",
    selfChecks: [
      "是否要求展示 diff？",
      "是否说明由我自己 review？",
      "是否避免只依赖 agent summary？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "vibe-coding",
    sourceTerm: "Vibe coding",
    unit: "how-do-i-check-it",
    term: "vibe coding",
    zhExplanation:
      "Vibe coding 是接受 agent 的代码但不人工阅读 diff 的工作方式。它不必然代表低质量，但表示你把代码内部当成黑箱，只检查程序行为或自动检查结果。",
    plainEnglish:
      "Vibe coding means accepting agent-written code without human review of the diff.",
    practiceIntentZh:
      "请用英文要求 agent 不要让你 vibe code 这个安全相关改动，而是提供 diff 供 review。",
    recommendedCommand:
      "Do not let me vibe code this security-related change; show me the diff for review.",
    selfChecks: [
      "是否说明这是安全相关改动？",
      "是否明确不要 vibe code？",
      "是否要求 diff review？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "handoff",
    sourceTerm: "Handoff",
    unit: "how-do-i-continue",
    term: "handoff",
    zhExplanation:
      "Handoff 是把一个 session 中重要的 context 转交给另一个 session。它通常通过文档、总结或工件完成，目的是让新 session 接上工作，而不是从头摸索。",
    plainEnglish:
      "A handoff transfers important context from one session to another so work can continue.",
    practiceIntentZh:
      "请用英文要求 agent 写一份 handoff，总结已完成内容、关键决定和下一步。",
    recommendedCommand:
      "Write a handoff summarizing what is done, the key decisions, and the next steps.",
    selfChecks: [
      "是否包含已完成内容？",
      "是否包含关键决定？",
      "是否包含下一步？",
    ],
    contentStatus: "ai-draft",
  },
  {
    slug: "compaction",
    sourceTerm: "Compaction",
    unit: "how-do-i-continue",
    term: "compaction",
    zhExplanation:
      "Compaction 是一种在内存里的 handoff：把旧 session 的历史压缩成摘要，用来开启新的 session。它会丢失细节，但能换回 context window 空间。",
    plainEnglish:
      "Compaction is a lossy summary handoff that starts a fresh session with more context room.",
    practiceIntentZh:
      "请用英文要求 agent 在压缩前把关键决定和未完成事项写进摘要。",
    recommendedCommand:
      "Before compacting, include the key decisions and unfinished tasks in the summary.",
    selfChecks: [
      "是否说明发生在 compacting 之前？",
      "是否要求保留关键决定？",
      "是否要求记录未完成事项？",
    ],
    contentStatus: "ai-draft",
  },
];

export const lessonBySlug = new Map(
  lessons.map((lesson) => [lesson.slug, lesson])
);
