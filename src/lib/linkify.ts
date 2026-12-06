import { resources } from "../data/plan";

export type Segment = { text: string; href?: string };

type Rule = { phrase: string; href: string };

/** LeetCode problem titles as they appear in the plan, longest phrases first at match time. */
const PROBLEMS: [string, string][] = [
  ["Construct Binary Tree from Preorder and Inorder Traversal", "construct-binary-tree-from-preorder-and-inorder-traversal"],
  ["Lowest Common Ancestor of a BST", "lowest-common-ancestor-of-a-binary-search-tree"],
  ["Design Add and Search Words Data Structure", "design-add-and-search-words-data-structure"],
  ["Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters"],
  ["Number of Connected Components", "number-of-connected-components-in-an-undirected-graph"],
  ["Serialize and Deserialize Binary Tree", "serialize-and-deserialize-binary-tree"],
  ["Longest Repeating Character Replacement", "longest-repeating-character-replacement"],
  ["Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array"],
  ["Binary Tree Level Order Traversal", "binary-tree-level-order-traversal"],
  ["Letter Combinations of a Phone Number", "letter-combinations-of-a-phone-number"],
  ["Remove Nth Node From End of List", "remove-nth-node-from-end-of-list"],
  ["Longest Increasing Path in a Matrix", "longest-increasing-path-in-a-matrix"],
  ["Kth Smallest Element in a BST", "kth-smallest-element-in-a-bst"],
  ["Cheapest Flights Within K Stops", "cheapest-flights-within-k-stops"],
  ["Find Median from Data Stream", "find-median-from-data-stream"],
  ["Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum"],
  ["Count Good Nodes in Binary Tree", "count-good-nodes-in-binary-tree"],
  ["Kth Largest Element in a Stream", "kth-largest-element-in-a-stream"],
  ["Kth Largest Element in an Array", "kth-largest-element-in-an-array"],
  ["Longest Palindromic Substring", "longest-palindromic-substring"],
  ["Search in Rotated Sorted Array", "search-in-rotated-sorted-array"],
  ["Copy List with Random Pointer", "copy-list-with-random-pointer"],
  ["Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation"],
  ["Longest Increasing Subsequence", "longest-increasing-subsequence"],
  ["Pacific Atlantic Water Flow", "pacific-atlantic-water-flow"],
  ["Time Based Key-Value Store", "time-based-key-value-store"],
  ["Min Cost to Connect All Points", "min-cost-to-connect-all-points"],
  ["Container With Most Water", "container-with-most-water"],
  ["Longest Consecutive Sequence", "longest-consecutive-sequence"],
  ["Partition Equal Subset Sum", "partition-equal-subset-sum"],
  ["Product of Array Except Self", "product-of-array-except-self"],
  ["Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock"],
  ["Top K Frequent Elements", "top-k-frequent-elements"],
  ["Minimum Window Substring", "minimum-window-substring"],
  ["K Closest Points to Origin", "k-closest-points-to-origin"],
  ["Largest Rectangle in Histogram", "largest-rectangle-in-histogram"],
  ["Median of Two Sorted Arrays", "median-of-two-sorted-arrays"],
  ["Sliding Window Maximum", "sliding-window-maximum"],
  ["Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree"],
  ["Binary Tree Right Side View", "binary-tree-right-side-view"],
  ["Find the Duplicate Number", "find-the-duplicate-number"],
  ["Longest Common Subsequence", "longest-common-subsequence"],
  ["Non-overlapping Intervals", "non-overlapping-intervals"],
  ["Subtree of Another Tree", "subtree-of-another-tree"],
  ["Encode and Decode Strings", "encode-and-decode-strings"],
  ["Maximum Product Subarray", "maximum-product-subarray"],
  ["Palindrome Partitioning", "palindrome-partitioning"],
  ["Validate Binary Search Tree", "validate-binary-search-tree"],
  ["Min Cost Climbing Stairs", "min-cost-climbing-stairs"],
  ["Merge Two Sorted Lists", "merge-two-sorted-lists"],
  ["Trapping Rain Water", "trapping-rain-water"],
  ["Diameter of Binary Tree", "diameter-of-binary-tree"],
  ["Balanced Binary Tree", "balanced-binary-tree"],
  ["Level Order Traversal", "binary-tree-level-order-traversal"],
  ["Koko Eating Bananas", "koko-eating-bananas"],
  ["Permutation in String", "permutation-in-string"],
  ["Generate Parentheses", "generate-parentheses"],
  ["Daily Temperatures", "daily-temperatures"],
  ["Reverse Linked List", "reverse-linked-list"],
  ["Linked List Cycle", "linked-list-cycle"],
  ["Network Delay Time", "network-delay-time"],
  ["Merge k Sorted Lists", "merge-k-sorted-lists"],
  ["Maximum Subarray", "maximum-subarray"],
  ["Meeting Rooms II", "meeting-rooms-ii"],
  ["Partition Labels", "partition-labels"],
  ["Hand of Straights", "hand-of-straights"],
  ["Graph Valid Tree", "graph-valid-tree"],
  ["Surrounded Regions", "surrounded-regions"],
  ["Combination Sum II", "combination-sum-ii"],
  ["Max Area of Island", "max-area-of-island"],
  ["Number of Islands", "number-of-islands"],
  ["Course Schedule II", "course-schedule-ii"],
  ["Redundant Connection", "redundant-connection"],
  ["Reconstruct Itinerary", "reconstruct-itinerary"],
  ["Swim in Rising Water", "swim-in-rising-water"],
  ["Word Search II", "word-search-ii"],
  ["House Robber II", "house-robber-ii"],
  ["Invert Binary Tree", "invert-binary-tree"],
  ["Search a 2D Matrix", "search-a-2d-matrix"],
  ["Valid Parentheses", "valid-parentheses"],
  ["Implement Trie", "implement-trie-prefix-tree"],
  ["Last Stone Weight", "last-stone-weight"],
  ["Rotting Oranges", "rotting-oranges"],
  ["Coin Change II", "coin-change-ii"],
  ["Jump Game II", "jump-game-ii"],
  ["Subsets II", "subsets-ii"],
  ["Two Sum II", "two-sum-ii-input-array-is-sorted"],
  ["Design Twitter", "design-twitter"],
  ["Task Scheduler", "task-scheduler"],
  ["Valid Palindrome", "valid-palindrome"],
  ["Valid Anagram", "valid-anagram"],
  ["Valid Sudoku", "valid-sudoku"],
  ["Group Anagrams", "group-anagrams"],
  ["Contains Duplicate", "contains-duplicate"],
  ["Add Two Numbers", "add-two-numbers"],
  ["Reorder List", "reorder-list"],
  ["Course Schedule", "course-schedule"],
  ["Clone Graph", "clone-graph"],
  ["Word Ladder", "word-ladder"],
  ["Climbing Stairs", "climbing-stairs"],
  ["House Robber", "house-robber"],
  ["Decode Ways", "decode-ways"],
  ["Coin Change", "coin-change"],
  ["Word Break", "word-break"],
  ["Unique Paths", "unique-paths"],
  ["Target Sum", "target-sum"],
  ["Edit Distance", "edit-distance"],
  ["Insert Interval", "insert-interval"],
  ["Merge Intervals", "merge-intervals"],
  ["Gas Station", "gas-station"],
  ["Jump Game", "jump-game"],
  ["Combination Sum", "combination-sum"],
  ["Word Search", "word-search"],
  ["Binary Search", "binary-search"],
  ["Validate BST", "validate-binary-search-tree"],
  ["Same Tree", "same-tree"],
  ["Min Stack", "min-stack"],
  ["LRU Cache", "lru-cache"],
  ["Car Fleet", "car-fleet"],
  ["N-Queens", "n-queens"],
  ["Subsets", "subsets"],
  ["Permutations", "permutations"],
  ["Two Sum", "two-sum"],
  ["3Sum", "3sum"],
  ["Koko", "koko-eating-bananas"],
];

function resource(title: string): string {
  const found = resources.find((item) => item.title === title);
  if (!found) throw new Error(`Missing resource: ${title}`);
  return found.href;
}

function resourceRules(): Rule[] {
  const R = resource;
  const phrases: [string, string][] = [
    ["docs.python.org/3/tutorial", R("Python tutorial")],
    ["A Gentle Introduction to Machine Learning", R("A Gentle Introduction to Machine Learning")],
    ["3Blue1Brown Deep Learning ch 1", R("But what is a neural network? (ch 1)")],
    ["3Blue1Brown ch 5", R("Transformers (ch 5)")],
    ["3Blue1Brown ch 6", R("Attention in transformers (ch 6)")],
    ["ch 3", R("Backpropagation, intuitively (ch 3)")],
    ["Google ML Crash Course", R("Machine Learning Crash Course")],
    ["Machine Learning Crash Course", R("Machine Learning Crash Course")],
    ["Regularization Part 1", R("Regularization Part 1: Ridge (L2)")],
    ["Chip Huyen's ML Interviews Book", R("ML Interviews Book")],
    ["Chip Huyen ML Interviews Book", R("ML Interviews Book")],
    ["ML Interviews Book", R("ML Interviews Book")],
    ["CS231n's optimization-2 notes", R("CS231n backprop notes")],
    ["CS231n", R("CS231n backprop notes")],
    ["The Illustrated Transformer", R("The Illustrated Transformer")],
    ["Attention Is All You Need", R("Attention Is All You Need")],
    ["Let's build the GPT Tokenizer", R("Let's build the GPT Tokenizer")],
    ["Let's build GPT", R("Let's build GPT")],
    ["Intro to Large Language Models", R("Intro to Large Language Models")],
    ["Karpathy's recipe", R("A Recipe for Training Neural Networks")],
    ["Deep Neural Networks for YouTube Recommendations", R("Deep Neural Networks for YouTube Recommendations")],
    ["Hello Interview ML System Design in a Hurry", R("ML System Design in a Hurry")],
    ["Hello Interview System Design in a Hurry", R("System Design in a Hurry")],
    ["Hello Interview", R("System Design in a Hurry")],
    ["Anthropic Building Effective Agents", R("Building Effective Agents")],
    ["Building Effective Agents", R("Building Effective Agents")],
    ["Anthropic Contextual Retrieval", R("Contextual Retrieval")],
    ["Contextual Retrieval", R("Contextual Retrieval")],
    ["Judging LLM-as-a-Judge", R("Judging LLM-as-a-Judge")],
    ["Your AI Product Needs Evals", R("Your AI Product Needs Evals")],
    ["Lost in the Middle", R("Lost in the Middle")],
    ["Hugging Face PEFT blog", R("PEFT blog")],
    ["Hugging Face RLHF blog", R("Illustrating RLHF")],
    ["Eugene Yan's LLM patterns", R("Patterns for LLM systems")],
    ["Pinecone FAISS", R("Faiss: the missing manual")],
    ["OpenAI evals guide", R("Evals guide")],
    ["Amazon Leadership Principles", R("Amazon Leadership Principles")],
    ["Amazon Leadership Principle", R("Amazon Leadership Principles")],
    ["Leadership Principles", R("Amazon Leadership Principles")],
    ["Anthropic's values", R("Anthropic careers and values")],
    ["OpenAI Charter", R("OpenAI Charter")],
    ["Python tutorial", R("Python tutorial")],
    ["Hamel Husain", R("Your AI Product Needs Evals")],
    ["Lilian Weng", R("LLM Powered Autonomous Agents")],
    ["PagedAttention", R("PagedAttention (vLLM)")],
    ["FlashAttention", R("FlashAttention")],
    ["InstructGPT", R("InstructGPT (RLHF)")],
    ["HNSW paper", R("HNSW")],
    ["RAG paper", R("Retrieval-Augmented Generation")],
    ["LoRA paper", R("LoRA")],
    ["DPO paper", R("Direct Preference Optimization")],
    ["ReAct paper", R("ReAct")],
    ["MCP docs", R("Model Context Protocol docs")],
    ["Python SDK", "https://github.com/modelcontextprotocol/python-sdk"],
    ["FastMCP", "https://github.com/PrefectHQ/fastmcp"],
    ["inspect_ai", "https://github.com/UKGovernmentBEIS/inspect_ai"],
    ["deepeval", "https://github.com/confident-ai/deepeval"],
    ["micrograd", R("Building micrograd")],
    ["makemore", R("Building makemore")],
    ["StatQuest", R("StatQuest with Josh Starmer")],
    ["interviewing.io", R("interviewing.io")],
    ["d2l.ai", R("Dive into Deep Learning")],
    ["SBERT", R("SBERT docs")],
    ["ISLP", R("ISLP: An Introduction to Statistical Learning")],
    ["PEFT", R("PEFT blog")],
    ["Pramp", R("Pramp peer mocks")],
    ["NeetCode", R("NeetCode practice (NeetCode 150)")],
    ["DDIA", R("Designing Data-Intensive Applications")],
    ["Aced", R("Aced (formerly Exponent)")],
    ["LoRA", R("LoRA")],
    ["DPO", R("Direct Preference Optimization")],
    ["RLHF", R("Illustrating RLHF")],
    ["ReAct", R("ReAct")],
    ["MCP", R("Model Context Protocol docs")],
    ["RAG", R("Retrieval-Augmented Generation")],
  ];
  return phrases.map(([phrase, href]) => ({ phrase, href }));
}

let cached: Rule[] | null = null;

function rules(): Rule[] {
  if (cached) return cached;
  const list: Rule[] = [
    ...resourceRules(),
    ...PROBLEMS.map(([phrase, slug]) => ({ phrase, href: `https://leetcode.com/problems/${slug}/` })),
  ];
  list.sort((a, b) => b.phrase.length - a.phrase.length || a.phrase.localeCompare(b.phrase));
  cached = list;
  return list;
}

function isWord(char: string | undefined): boolean {
  return char !== undefined && /[A-Za-z0-9]/.test(char);
}

/** Turn known resources and problem names inside a task into links. */
export function linkify(text: string): Segment[] {
  const occupied = new Array<boolean>(text.length).fill(false);
  const hits: { start: number; end: number; href: string }[] = [];

  for (const rule of rules()) {
    let from = 0;
    while (from < text.length) {
      const start = text.indexOf(rule.phrase, from);
      if (start < 0) break;
      const end = start + rule.phrase.length;
      const boundary = !isWord(text[start - 1]) && !isWord(text[end]);
      let free = boundary;
      for (let index = start; free && index < end; index += 1) {
        if (occupied[index]) free = false;
      }
      if (free) {
        for (let index = start; index < end; index += 1) occupied[index] = true;
        hits.push({ start, end, href: rule.href });
      }
      from = start + rule.phrase.length;
    }
  }

  const urlRe = /https?:\/\/[^\s)]+/g;
  for (const match of text.matchAll(urlRe)) {
    const start = match.index ?? 0;
    const end = start + match[0].length;
    let free = true;
    for (let index = start; index < end; index += 1) {
      if (occupied[index]) free = false;
    }
    if (!free) continue;
    for (let index = start; index < end; index += 1) occupied[index] = true;
    hits.push({ start, end, href: match[0] });
  }

  hits.sort((a, b) => a.start - b.start);
  const segments: Segment[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.start > cursor) segments.push({ text: text.slice(cursor, hit.start) });
    segments.push({ text: text.slice(hit.start, hit.end), href: hit.href });
    cursor = hit.end;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments;
}
