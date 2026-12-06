/** Plan material that is not the day-by-day list. Strings match the source plan. */
export const library = {
  meta: {
    person: "Fardeen Shaikh",
    nickname: "Faddo",
    title: "Faddo's 16-week interview prep plan",
    summary:
      "Every day from Mon Dec 7, 2026 to Sun Mar 28, 2027: what to study, what to solve, and what to build, sized to 1.5 h on weekdays and 4 h on weekends, ending in mocks and the first application batches.",
    timezone: "America/Chicago",
    start: "2026-12-07",
    end: "2027-03-28",
    weekdayHours: 1.5,
    weekendHours: 4,
    sourceNote:
      "Extracted in full from the 16-week interview prep plan. Every day is present; nothing was summarized or dropped.",
    statusAsOf: "2026-12-06",
    statusNote: "Status as of Dec 6, 2026: no days done yet.",
    jobPlanReport:
      "https://cursor.com/canvas/store-046f0795-2221-4d30-8c9c-1c839b56d1cc/4b32bd41-24c8-4fe3-b838-8ff82d0041b2",
  },
  guide: {
    calloutLead: "Rebuild first, then speed up.",
    calloutBody:
      "Weeks 1–4 are gentle and done without AI, so your confidence comes back with the basics. Weeks 5–10 cover the deep material. Week 11 is a buffer and starts mocks in mid-February. Weeks 12–14 are design and mocks, and weeks 15–16 send applications in mid-March, matching the job plan report.",
    rhythms: [
      {
        title: "Weekly time",
        detail:
          "5 × 1.5 h weekdays plus 2 × 4 h weekends = 15.5 h. Christmas and New Year's weeks are lighter, and two whole days are off.",
      },
      {
        title: "Weekday shape",
        detail:
          "10 min spaced-repetition warm-up (redo one problem from 3 or 7 days ago in your log), 50 min main topic, 30 min second topic.",
      },
      {
        title: "Weekend shape",
        detail:
          "A deep block for DSA, ML or LLM work, a build block for open source or the portfolio, a story block, and the Sunday checkpoint.",
      },
      {
        title: "Sunday checkpoint",
        detail:
          "30 min: count problems solved, note what felt hard, list what slipped, and move it into the next buffer slot.",
      },
    ],
    noAi: [
      "No Copilot, autocomplete or chat while practicing; plain editor only.",
      "Say the approach out loud before typing, as in a real interview.",
      "Write the code by hand first, then run it.",
      "Stuck for 25 min: read a hint, not the solution. At 45 min: read it, close it, retype from memory.",
      "Explain each new ML idea in 2 minutes without notes before marking the day done.",
    ],
    spacedRepetition: [
      "Log every problem with its date and pattern in log.md.",
      "Redo it from a blank file at +1, +3, +7 and +21 days.",
      "If a redo takes over 20 min, reset its schedule.",
      "SR tasks in the plan name the key ones; the daily warm-up covers the rest.",
      "Buffer weeks 11 and 16 clear anything that slipped.",
    ],
    progressNote:
      "Bars show planned hours per track across the 16 weeks, with the hours done so far. DSA gets the most time because the coding round is your biggest gap.",
    repoNote:
      "All five were pushed to in the past week (checked Dec 6, 2026). At that check, python-sdk had 6 open good first issues, llama_index 14 and inspect_ai 10. FastMCP has no such label, and deepeval had none open, so browse their issue lists.",
  },
  repos: [
    {
      label: "modelcontextprotocol/python-sdk (25k stars)",
      why: "The official MCP Python SDK; matches your marketplace work exactly.",
      start: "github.com/modelcontextprotocol/python-sdk/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
      href: "https://github.com/modelcontextprotocol/python-sdk",
      issues:
        "https://github.com/modelcontextprotocol/python-sdk/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
    },
    {
      label: "PrefectHQ/fastmcp (29k stars)",
      why: "The most popular framework for building MCP servers; you can use it for the portfolio too.",
      start: "github.com/PrefectHQ/fastmcp/issues",
      href: "https://github.com/PrefectHQ/fastmcp",
      issues: "https://github.com/PrefectHQ/fastmcp/issues",
    },
    {
      label: "run-llama/llama_index (53k stars)",
      why: "Retrieval and indexing; ties to your custom indexer and has many good first issues.",
      start: "github.com/run-llama/llama_index/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
      href: "https://github.com/run-llama/llama_index",
      issues:
        "https://github.com/run-llama/llama_index/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
    },
    {
      label: "UKGovernmentBEIS/inspect_ai (3k stars)",
      why: "The UK AI Security Institute's eval framework; builds your evals story.",
      start: "github.com/UKGovernmentBEIS/inspect_ai/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
      href: "https://github.com/UKGovernmentBEIS/inspect_ai",
      issues:
        "https://github.com/UKGovernmentBEIS/inspect_ai/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22",
    },
    {
      label: "confident-ai/deepeval (20k stars)",
      why: "LLM eval framework with LLM-as-judge metrics; easy to add a metric or docs fix.",
      start: "github.com/confident-ai/deepeval/issues",
      href: "https://github.com/confident-ai/deepeval",
      issues: "https://github.com/confident-ai/deepeval/issues",
    },
  ],
  portfolio: [
    {
      title: "Portfolio project: json-agent-index",
      detail:
        "An open-source MCP server that lets agents query huge JSON files, built on your public knowledge only, not Pella code.",
    },
    {
      title: "Week 6: spec and streaming index",
      detail: "README spec; stream-parse a 1 GB public JSON dataset with ijson into a path index.",
    },
    {
      title: "Week 8: hybrid search",
      detail: "BM25 plus embeddings over JSON paths and values; measure latency.",
    },
    {
      title: "Week 9: MCP tools",
      detail:
        "search_paths, get_node and aggregate tools via FastMCP or the Python SDK; test with MCP Inspector.",
    },
    {
      title: "Week 10: eval harness",
      detail:
        "50-question golden set, exact match plus LLM judge, your index vs naive chunk-and-embed RAG.",
    },
    {
      title: "Weeks 11–13: write up and publish",
      detail:
        "Results table, blog post, LinkedIn feature. This becomes your agent-design talking point in interviews.",
    },
  ],
  stories: [
    {
      id: "s1",
      code: "S1",
      title: "Custom indexer over huge JSON",
      questions: "Most complex project; a technical decision you made",
      principles: "Invent and Simplify, Dive Deep",
    },
    {
      id: "s2",
      code: "S2",
      title: "MCP and tools marketplace for non-technical staff",
      questions: "Biggest impact; built something others use",
      principles: "Customer Obsession, Think Big",
    },
    {
      id: "s3",
      code: "S3",
      title: "An agent failure you caught and fixed",
      questions: "A mistake; a quality bar you held",
      principles: "Ownership, Insist on the Highest Standards",
    },
    {
      id: "s4",
      code: "S4",
      title: "Winning over non-technical teams",
      questions: "Influence without authority",
      principles: "Earn Trust",
    },
    {
      id: "s5",
      code: "S5",
      title: "A disagreement on approach",
      questions: "Conflict; pushing back",
      principles: "Have Backbone; Disagree and Commit",
    },
    {
      id: "s6",
      code: "S6",
      title: "Tight deadline with an unclear spec",
      questions: "Ambiguity; speed vs quality",
      principles: "Bias for Action, Deliver Results",
    },
    {
      id: "s7",
      code: "S7",
      title: "A data scientist project with measured impact",
      questions: "Data-driven decision",
      principles: "Are Right, A Lot; Deliver Results",
    },
    {
      id: "s8",
      code: "S8",
      title: "Intern to AI Engineer in about 18 months",
      questions: "Learning something fast",
      principles: "Learn and Be Curious",
    },
    {
      id: "s9",
      code: "S9",
      title: "TA work or mentoring a colleague",
      questions: "Helping others grow",
      principles: "Hire and Develop the Best",
    },
    {
      id: "s10",
      code: "S10",
      title: "Cutting LLM cost or picking the simpler design",
      questions: "Doing more with less",
      principles: "Frugality",
    },
  ],
  starTemplate: `STORY: S_ — title
Situation (2 sentences): team, system, scale, why it mattered.
Task: what YOU owned.
Action (3–5 bullets, "I" not "we"): the decisions, trade-offs, what you tried that failed.
Result: numbers (before → after), who used it, what changed after.
Second layer: what did you do beyond your job? What would you do differently?
Maps to: [questions] · [Amazon LPs] · [Googleyness trait] · [Anthropic/OpenAI value]
Length check: 2 minutes out loud.`,
  metricPrompts: [
    "Indexer: data size and record counts? Query latency before and after? Accuracy or answer-rate change? Cost per query?",
    "Marketplace: how many tools and MCP servers, users, teams? Time to build a new agent before and after? Weekly usage?",
    "Agents: what share of tasks succeed? Worst failure, and how you found it? Hours saved per week for users?",
    "Data science work: which model, what metric moved, what business decision it changed, and dollar or time impact?",
    "If you can't find a number, use a defensible estimate and say how you estimated it.",
  ],
  mocks: [
    { id: "m1", number: 1, iso: "2027-02-20", label: "Sat Feb 20", type: "Coding", platform: "Pramp (free peer mocks)" },
    { id: "m2", number: 2, iso: "2027-02-21", label: "Sun Feb 21", type: "Behavioral, Amazon LPs", platform: "Friend or former classmate" },
    { id: "m3", number: 3, iso: "2027-02-27", label: "Sat Feb 27", type: "ML system design", platform: "Aced (formerly Exponent) peer mocks or interviewing.io" },
    { id: "m4", number: 4, iso: "2027-02-28", label: "Sun Feb 28", type: "Coding", platform: "Pramp" },
    { id: "m5", number: 5, iso: "2027-03-06", label: "Sat Mar 6", type: "System design", platform: "interviewing.io or Aced" },
    { id: "m6", number: 6, iso: "2027-03-06", label: "Sat Mar 6", type: "Behavioral, Googleyness and mission", platform: "Peer" },
    { id: "m7", number: 7, iso: "2027-03-13", label: "Sat Mar 13", type: "Coding with a FAANG interviewer", platform: "interviewing.io (paid)" },
    { id: "m8", number: 8, iso: "2027-03-13", label: "Sat Mar 13", type: "ML design", platform: "Peer" },
    { id: "m9", number: 9, iso: "2027-03-14", label: "Sun Mar 14", type: "Mini loop: coding and behavioral", platform: "Peer" },
    { id: "m10", number: 10, iso: "2027-03-20", label: "Sat Mar 20", type: "ML or LLM design", platform: "Aced or interviewing.io" },
    { id: "m11", number: 11, iso: "2027-03-20", label: "Sat Mar 20", type: "Coding", platform: "Peer" },
    { id: "m12", number: 12, iso: "2027-03-21", label: "Sun Mar 21", type: "Behavioral, recorded", platform: "Self-review" },
    { id: "m13", number: 13, iso: "2027-03-27", label: "Sat Mar 27", type: "Final full loop", platform: "Peer or interviewing.io" },
  ],
  referral: {
    template:
      "Hi [name] — I'm an AI Engineer at Pella (Iowa State MS in AI, [shared connection]). I build production agents over very large JSON data and co-built an internal MCP/tools marketplace used by [N] non-technical employees. I'm applying to [role, job ID] on [team] and think my agent and eval work fits well. Would you be open to referring me? Resume and a 3-line summary attached; happy to make it easy.",
    steps: [
      { title: "Mar 7: referral map", detail: "2–3 people per target from Iowa State, VIT, Danske and your research lab." },
      { title: "Mar 8–9: 10 messages", detail: "Always name a specific job ID." },
      { title: "Mar 13: practice batch", detail: "4–6 companies you'd accept but rank lower." },
      {
        title: "Mar 15–20: batch 1",
        detail:
          "Google, Microsoft, Amazon, Anthropic, OpenAI, Meta, Databricks, NVIDIA, Apple, all inside one week so the loops overlap.",
      },
      { title: "Mar 23: batch 2", detail: "Remaining targets. Raise the H-1B transfer on every first recruiter call." },
    ],
  },
  resources: [
    { title: "Job plan report (the earlier Page)", site: "Grok Bot", href: "https://cursor.com/canvas/store-046f0795-2221-4d30-8c9c-1c839b56d1cc/4b32bd41-24c8-4fe3-b838-8ff82d0041b2" },
    { title: "NeetCode practice (NeetCode 150)", site: "neetcode.io", href: "https://neetcode.io/practice" },
    { title: "NeetCode roadmap", site: "neetcode.io", href: "https://neetcode.io/roadmap" },
    { title: "Python tutorial", site: "docs.python.org", href: "https://docs.python.org/3/tutorial/" },
    { title: "ISLP: An Introduction to Statistical Learning", site: "statlearning.com", href: "https://www.statlearning.com" },
    { title: "StatQuest with Josh Starmer", site: "YouTube", href: "https://www.youtube.com/@statquest" },
    { title: "A Gentle Introduction to Machine Learning", site: "YouTube · StatQuest", href: "https://www.youtube.com/watch?v=Gv9_4yMHFhI" },
    { title: "Regularization Part 1: Ridge (L2)", site: "YouTube · StatQuest", href: "https://www.youtube.com/watch?v=Q81RR3yKn30" },
    { title: "Machine Learning Crash Course", site: "Google", href: "https://developers.google.com/machine-learning/crash-course" },
    { title: "ML Interviews Book", site: "Chip Huyen", href: "https://huyenchip.com/ml-interviews-book/" },
    { title: "CS231n backprop notes", site: "Stanford", href: "https://cs231n.github.io/optimization-2/" },
    { title: "Dive into Deep Learning", site: "d2l.ai", href: "https://d2l.ai" },
    { title: "A Recipe for Training Neural Networks", site: "Andrej Karpathy", href: "https://karpathy.github.io/2019/04/25/recipe/" },
    { title: "Building micrograd", site: "YouTube · Karpathy", href: "https://www.youtube.com/watch?v=VMj-3S1tku0" },
    { title: "Building makemore", site: "YouTube · Karpathy", href: "https://www.youtube.com/watch?v=PaCmpygFfXo" },
    { title: "Let's build GPT", site: "YouTube · Karpathy", href: "https://www.youtube.com/watch?v=kCc8FmEb1nY" },
    { title: "Let's build the GPT Tokenizer", site: "YouTube · Karpathy", href: "https://www.youtube.com/watch?v=zduSFxRajkE" },
    { title: "Intro to Large Language Models", site: "YouTube · Karpathy", href: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
    { title: "Neural Networks: Zero to Hero", site: "karpathy.ai", href: "https://karpathy.ai/zero-to-hero.html" },
    { title: "But what is a neural network? (ch 1)", site: "YouTube · 3Blue1Brown", href: "https://www.youtube.com/watch?v=aircAruvnKk" },
    { title: "Backpropagation, intuitively (ch 3)", site: "YouTube · 3Blue1Brown", href: "https://www.youtube.com/watch?v=Ilg3gGewQ5U" },
    { title: "Transformers (ch 5)", site: "YouTube · 3Blue1Brown", href: "https://www.youtube.com/watch?v=wjZofJX0v4M" },
    { title: "Attention in transformers (ch 6)", site: "YouTube · 3Blue1Brown", href: "https://www.youtube.com/watch?v=eMlx5fFNoYc" },
    { title: "The Illustrated Transformer", site: "Jay Alammar", href: "https://jalammar.github.io/illustrated-transformer/" },
    { title: "Attention Is All You Need", site: "arXiv", href: "https://arxiv.org/abs/1706.03762" },
    { title: "LoRA", site: "arXiv", href: "https://arxiv.org/abs/2106.09685" },
    { title: "PEFT blog", site: "Hugging Face", href: "https://huggingface.co/blog/peft" },
    { title: "InstructGPT (RLHF)", site: "arXiv", href: "https://arxiv.org/abs/2203.02155" },
    { title: "Illustrating RLHF", site: "Hugging Face", href: "https://huggingface.co/blog/rlhf" },
    { title: "Direct Preference Optimization", site: "arXiv", href: "https://arxiv.org/abs/2305.18290" },
    { title: "PagedAttention (vLLM)", site: "arXiv", href: "https://arxiv.org/abs/2309.06180" },
    { title: "FlashAttention", site: "arXiv", href: "https://arxiv.org/abs/2205.14135" },
    { title: "Retrieval-Augmented Generation", site: "arXiv", href: "https://arxiv.org/abs/2005.11401" },
    { title: "SBERT docs", site: "sbert.net", href: "https://www.sbert.net" },
    { title: "Faiss: the missing manual", site: "Pinecone", href: "https://www.pinecone.io/learn/series/faiss/" },
    { title: "HNSW", site: "arXiv", href: "https://arxiv.org/abs/1603.09320" },
    { title: "Contextual Retrieval", site: "Anthropic", href: "https://www.anthropic.com/news/contextual-retrieval" },
    { title: "Lost in the Middle", site: "arXiv", href: "https://arxiv.org/abs/2307.03172" },
    { title: "Patterns for LLM systems", site: "Eugene Yan", href: "https://eugeneyan.com/writing/llm-patterns/" },
    { title: "Building Effective Agents", site: "Anthropic", href: "https://www.anthropic.com/engineering/building-effective-agents" },
    { title: "ReAct", site: "arXiv", href: "https://arxiv.org/abs/2210.03629" },
    { title: "LLM Powered Autonomous Agents", site: "Lilian Weng", href: "https://lilianweng.github.io/posts/2023-06-23-agent/" },
    { title: "Model Context Protocol docs", site: "modelcontextprotocol.io", href: "https://modelcontextprotocol.io" },
    { title: "Your AI Product Needs Evals", site: "Hamel Husain", href: "https://hamel.dev/blog/posts/evals/" },
    { title: "Judging LLM-as-a-Judge", site: "arXiv", href: "https://arxiv.org/abs/2306.05685" },
    { title: "Evals guide", site: "OpenAI", href: "https://platform.openai.com/docs/guides/evals" },
    { title: "System Design in a Hurry", site: "Hello Interview", href: "https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction" },
    { title: "ML System Design in a Hurry", site: "Hello Interview", href: "https://www.hellointerview.com/learn/ml-system-design/in-a-hurry/introduction" },
    { title: "System Design Primer", site: "GitHub", href: "https://github.com/donnemartin/system-design-primer" },
    { title: "Designing Data-Intensive Applications", site: "dataintensive.net", href: "https://dataintensive.net" },
    { title: "Deep Neural Networks for YouTube Recommendations", site: "Google Research", href: "https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/" },
    { title: "Behavioral interview guide", site: "Tech Interview Handbook", href: "https://www.techinterviewhandbook.org/behavioral-interview/" },
    { title: "Amazon Leadership Principles", site: "Amazon", href: "https://www.amazon.jobs/content/en/our-workplace/leadership-principles" },
    { title: "Anthropic careers and values", site: "Anthropic", href: "https://www.anthropic.com/careers" },
    { title: "OpenAI Charter", site: "OpenAI", href: "https://openai.com/charter" },
    { title: "Pramp peer mocks", site: "pramp.com", href: "https://www.pramp.com" },
    { title: "interviewing.io", site: "interviewing.io", href: "https://interviewing.io" },
    { title: "Aced (formerly Exponent)", site: "aced.io", href: "https://www.aced.io" },
  ],
};

export const SHORT = {
  py: "Python",
  dsa: "DSA",
  ml: "ML",
  dl: "DL",
  llm: "LLM",
  rag: "RAG",
  agents: "Agents",
  evals: "Evals",
  design: "Design",
  behav: "Stories",
  oss: "OSS",
  mock: "Mock",
  career: "Career",
  review: "Review",
};
