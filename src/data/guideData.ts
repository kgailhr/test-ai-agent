import heroImage from '../assets/images/hero_ai_geometry_1797661716478.jpg';
import memoryImage from '../assets/images/pillar_memory_context_1797661717482.jpg';
import reasoningImage from '../assets/images/pillar_reasoning_core_1797661716318.jpg';
import toolsImage from '../assets/images/pillar_tools_action_1797661716592.jpg';

export interface ComparisonDimension {
  label: string;
  aiAnalogy: string;
  aiTechnical: string;
  agentAnalogy: string;
  agentTechnical: string;
}

export interface LoopStage {
  id: 'perceive' | 'plan' | 'act' | 'reflect';
  index: string;
  title: string;
  shortDesc: string;
}

export interface ScenarioStepDetail {
  summary: string;
  inputOrOutputLabel: string;
  inputOrOutput: string;
  humanNote: string;
}

export interface AgentScenario {
  id: 'trip' | 'inbox' | 'code';
  label: string;
  goal: string;
  stages: Record<LoopStage['id'], ScenarioStepDetail>;
}

export interface BuildingBlock {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  figureCaption: string;
  image?: string;
  imageAlt?: string;
  keyTakeaway: string;
}

export type ExampleCategory = 'All' | 'Work' | 'Daily Life' | 'Research';

export interface PracticalExample {
  id: string;
  title: string;
  category: Exclude<ExampleCategory, 'All'>;
  kind: 'Standard AI' | 'AI Agent';
  readSummary: string;
  goal: string;
  whatItReads: string;
  toolsUsed: string;
  humanCheckpoint: string;
}

export const IMAGES = {
  hero: heroImage,
  reasoning: reasoningImage,
  tools: toolsImage,
  memory: memoryImage,
} as const;

export const HERO_INDEX = [
  {
    index: '01',
    title: 'Foundations',
    summary: 'How models learn patterns and answer prompts.',
  },
  {
    index: '02',
    title: 'Autonomy',
    summary: 'How agents plan steps, use tools, and check results.',
  },
  {
    index: '03',
    title: 'Oversight',
    summary: 'Where guardrails and human judgment remain essential.',
  },
] as const;

export const COMPARISON_DIMENSIONS: ComparisonDimension[] = [
  {
    label: 'Primary role',
    aiAnalogy: 'A knowledgeable reference desk that answers whatever you ask.',
    aiTechnical: 'Single-turn or chat-based inference mapping prompts to generated text, code, or media.',
    agentAnalogy: 'A careful assistant you can hand a finished goal to, not just a single question.',
    agentTechnical: 'Goal-directed control loop orchestrating reasoning, tool invocation, and state updates.',
  },
  {
    label: 'How it runs',
    aiAnalogy: 'You ask once, it replies once, and then it waits for your next message.',
    aiTechnical: 'Stateless request-response cycle bounded by the current context window.',
    agentAnalogy: 'It drafts a plan, tries a step, looks at the result, and adjusts until done.',
    agentTechnical: 'Iterative observe-plan-act-reflect loop terminating when a stop condition is met.',
  },
  {
    label: 'Outside access',
    aiAnalogy: 'Works strictly with what it remembers and what you paste into the chat.',
    aiTechnical: 'No external side effects unless the user manually copies output into another tool.',
    agentAnalogy: 'Uses approved tools—like a calendar, search bar, or file folder—to gather facts.',
    agentTechnical: 'Calls structured APIs, databases, browsers, or code sandboxes via schemas.',
  },
  {
    label: 'Best used for',
    aiAnalogy: 'Brainstorming, summarizing an article, translating, or explaining a topic.',
    aiTechnical: 'Synthesis, drafting, classification, extraction, and conversational Q&A.',
    agentAnalogy: 'Multi-step errands such as researching flights, sorting tickets, or testing code.',
    agentTechnical: 'Workflow automation requiring branching logic, verification, and external actions.',
  },
];

export const LOOP_STAGES: LoopStage[] = [
  {
    id: 'perceive',
    index: '01',
    title: 'Perceive',
    shortDesc: 'Read the goal, inspect available files, and gather current context.',
  },
  {
    id: 'plan',
    index: '02',
    title: 'Plan',
    shortDesc: 'Break the broad objective into smaller, ordered, verifiable steps.',
  },
  {
    id: 'act',
    index: '03',
    title: 'Act',
    shortDesc: 'Invoke an approved tool, write a draft, or query external data.',
  },
  {
    id: 'reflect',
    index: '04',
    title: 'Reflect',
    shortDesc: 'Check the outcome against the goal and decide whether to revise or stop.',
  },
];

export const AGENT_SCENARIOS: AgentScenario[] = [
  {
    id: 'trip',
    label: 'Trip Planner',
    goal: 'Plan a quiet three-day rail trip to Kyoto under a set budget.',
    stages: {
      perceive: {
        summary: 'Collects travel dates, budget cap, departure station, and seat preferences from your request and calendar.',
        inputOrOutputLabel: 'Captured context',
        inputOrOutput: 'Dates: May 14–16 · Budget: $950 · Preference: Walkable hotels near transit',
        humanNote: 'You confirm travel dates and maximum budget before any search begins.',
      },
      plan: {
        summary: 'Orders the tasks so dependent decisions happen first: rail timetable, lodging near the station, then daily routes.',
        inputOrOutputLabel: 'Action plan',
        inputOrOutput: '1. Check morning trains  2. Compare 3 neighborhoods  3. Draft 3-day itinerary',
        humanNote: 'You can add constraints like museum hours or accessibility needs.',
      },
      act: {
        summary: 'Queries live rail schedules, checks hotel nightly rates, and computes walking times between neighborhoods.',
        inputOrOutputLabel: 'Tool action',
        inputOrOutput: 'search_trains(route, date) -> compare_lodging(area, max_price)',
        humanNote: 'Read-only lookups run freely; booking and payment remain locked.',
      },
      reflect: {
        summary: 'Notices total cost is $80 over budget, swaps one hotel option to a closer guesthouse, and presents a final summary.',
        inputOrOutputLabel: 'Verified result',
        inputOrOutput: 'Revised total: $910 · Includes morning rail pass and two backup options',
        humanNote: 'You approve the itinerary and click book yourself.',
      },
    },
  },
  {
    id: 'inbox',
    label: 'Inbox Triage',
    goal: 'Summarize urgent client notes and draft replies without sending them.',
    stages: {
      perceive: {
        summary: 'Scans unread threads from the past 24 hours, tagging sender importance, deadlines, and open questions.',
        inputOrOutputLabel: 'Captured context',
        inputOrOutput: '18 unread messages · 3 marked time-sensitive · 6 newsletters',
        humanNote: 'Scope is restricted to a single folder and never deletes mail.',
      },
      plan: {
        summary: 'Separates informational updates from requests needing a decision, then pulls related meeting notes for accuracy.',
        inputOrOutputLabel: 'Action plan',
        inputOrOutput: '1. Group threads by project  2. Check prior agreements  3. Draft replies',
        humanNote: 'Sensitive legal or billing threads are flagged for direct review.',
      },
      act: {
        summary: 'Reads past project PDFs to confirm dates and saves polite, concise reply drafts directly inside the Drafts folder.',
        inputOrOutputLabel: 'Tool action',
        inputOrOutput: 'read_notes(project_id) -> create_email_draft(thread_id, body)',
        humanNote: 'Sending permissions are disabled so nothing leaves without consent.',
      },
      reflect: {
        summary: 'Checks every draft for missing dates, tone consistency, and accurate sender names, then surfaces a 3-item brief.',
        inputOrOutputLabel: 'Verified result',
        inputOrOutput: '3 drafts ready · 1 question highlighted where context was ambiguous',
        humanNote: 'You skim, edit any wording, and press Send.',
      },
    },
  },
  {
    id: 'code',
    label: 'Code Fixer',
    goal: 'Find why a date-formatting test fails and propose a minimal patch.',
    stages: {
      perceive: {
        summary: 'Reads the failing test output, inspects the formatting helper, and checks the repository timezone assumptions.',
        inputOrOutputLabel: 'Captured context',
        inputOrOutput: 'Failing test: formats ISO date in UTC · Actual output shifted back 1 day',
        humanNote: 'Runs inside an isolated workspace with no production credentials.',
      },
      plan: {
        summary: 'Forms a focused hypothesis around local timezone parsing instead of rewriting unrelated date utilities.',
        inputOrOutputLabel: 'Action plan',
        inputOrOutput: '1. Reproduce failure  2. Inspect parser  3. Apply small fix  4. Re-run tests',
        humanNote: 'Developer reviews the plan if the bug touches shared schemas.',
      },
      act: {
        summary: 'Updates the parser to read year, month, and day directly in UTC and executes the unit test suite in the sandbox.',
        inputOrOutputLabel: 'Tool action',
        inputOrOutput: 'edit_file("formatDate.ts") -> run_tests("date.test.ts")',
        humanNote: 'Changes stay on a local draft branch awaiting pull-request review.',
      },
      reflect: {
        summary: 'Confirms all 14 date tests pass, adds one edge-case check for leap years, and prepares a plain-English diff note.',
        inputOrOutputLabel: 'Verified result',
        inputOrOutput: '14 of 14 tests passing · 6 lines changed · No unrelated edits',
        humanNote: 'A human engineer approves and merges the change.',
      },
    },
  },
];

export const BUILDING_BLOCKS: BuildingBlock[] = [
  {
    id: 'model',
    index: '01',
    title: 'Reasoning Core',
    subtitle: 'Language model',
    description:
      'A trained model interprets intent, weighs trade-offs, and turns messy goals into structured instructions. On its own, it predicts helpful text; inside an agent, it acts as the planner.',
    figureCaption: 'Fig. 1 — Layered optical lenses representing pattern synthesis.',
    image: IMAGES.reasoning,
    imageAlt: 'Concentric frosted optical glass lenses with a deep blue glass core on a pale plaster plinth',
    keyTakeaway: 'Understands goals and drafts decisions',
  },
  {
    id: 'tools',
    index: '02',
    title: 'Tools & Interfaces',
    subtitle: 'Approved actions',
    description:
      'Agents become useful when connected to clearly defined instruments: search indexes, calendars, spreadsheets, or code runners. Each tool exposes explicit inputs and safe boundaries.',
    figureCaption: 'Fig. 2 — Precision drafting tools arranged for repeatable tasks.',
    image: IMAGES.tools,
    imageAlt: 'Overhead arrangement of precision steel compasses, modular aluminum blocks, and ceramic tiles',
    keyTakeaway: 'Connects reasoning to real software',
  },
  {
    id: 'memory',
    index: '03',
    title: 'Memory & Context',
    subtitle: 'Continuity across steps',
    description:
      'Short-term memory tracks the current task and intermediate outputs. Long-term notes store verified facts, formatting preferences, and prior decisions so you rarely repeat yourself.',
    figureCaption: 'Fig. 3 — Indexed archival folios separated by clear dividers.',
    image: IMAGES.memory,
    imageAlt: 'Neatly stacked ivory archival folios with clear acrylic dividers and a cobalt blue bookmark',
    keyTakeaway: 'Remembers relevant facts and preferences',
  },
  {
    id: 'guardrails',
    index: '04',
    title: 'Guardrails & Review',
    subtitle: 'Boundaries and oversight',
    description:
      'Reliable agents know when to pause. Clear permissions, step limits, audit trails, and human sign-off keep small mistakes from turning into irreversible actions.',
    figureCaption: 'Fig. 4 — Approval gate separating automated steps from final action.',
    keyTakeaway: 'Keeps people in control of final actions',
  },
];

export const EXAMPLE_CATEGORIES: ExampleCategory[] = ['All', 'Work', 'Daily Life', 'Research'];

export const PRACTICAL_EXAMPLES: PracticalExample[] = [
  {
    id: 'meeting-notes',
    title: 'Meeting Transcript Summary',
    category: 'Work',
    kind: 'Standard AI',
    readSummary: 'Turns an hour-long call transcript into decisions and open questions.',
    goal: 'Condense a raw transcript into a crisp one-page brief.',
    whatItReads: 'The uploaded transcript text from a single meeting.',
    toolsUsed: 'None — operates purely on the provided text.',
    humanCheckpoint: 'Review owner names and deadlines before sharing with the team.',
  },
  {
    id: 'expense-audit',
    title: 'Receipt & Expense Organizer',
    category: 'Work',
    kind: 'AI Agent',
    readSummary: 'Extracts totals from receipts, matches bank lines, and flags missing invoices.',
    goal: 'Prepare a clean monthly expense draft ready for finance review.',
    whatItReads: 'Receipt PDFs, company category rules, and CSV export rows.',
    toolsUsed: 'Document parser, spreadsheet writer, missing-receipt tracker.',
    humanCheckpoint: 'Accountant reviews flagged items and approves reimbursement.',
  },
  {
    id: 'recipe-adapter',
    title: 'Pantry Recipe Adaptation',
    category: 'Daily Life',
    kind: 'Standard AI',
    readSummary: 'Suggests realistic ingredient swaps based on what is already in your kitchen.',
    goal: 'Adjust a dinner recipe for dietary needs and available ingredients.',
    whatItReads: 'Your typed list of pantry items and allergies.',
    toolsUsed: 'None — generates substitutions in one response.',
    humanCheckpoint: 'Verify allergen safety labels on packaged ingredients.',
  },
  {
    id: 'study-scheduler',
    title: 'Adaptive Study Planner',
    category: 'Daily Life',
    kind: 'AI Agent',
    readSummary: 'Reads exam dates, spaces out practice quizzes, and adjusts when you miss a day.',
    goal: 'Keep a realistic weekly study plan balanced around work and rest.',
    whatItReads: 'Course syllabus dates, calendar blocks, and completed quiz topics.',
    toolsUsed: 'Calendar reader, reminder scheduler, flashcard log.',
    humanCheckpoint: 'Confirm schedule shifts before overwriting calendar events.',
  },
  {
    id: 'literature-brief',
    title: 'Multi-Paper Literature Brief',
    category: 'Research',
    kind: 'AI Agent',
    readSummary: 'Searches primary studies, compares methods side by side, and links every claim.',
    goal: 'Map areas of agreement and open disagreement across 15 papers.',
    whatItReads: 'Academic abstracts, full-text PDFs, and citation graphs.',
    toolsUsed: 'Citation search, PDF reader, structured comparison table builder.',
    humanCheckpoint: 'Inspect original passages for any surprising statistical claims.',
  },
  {
    id: 'jargon-translator',
    title: 'Plain-Language Paper Explainer',
    category: 'Research',
    kind: 'Standard AI',
    readSummary: 'Rewrites dense technical paragraphs into clear, accurate everyday language.',
    goal: 'Understand a specialized paper outside your primary discipline.',
    whatItReads: 'Selected excerpt pasted by the reader.',
    toolsUsed: 'None — translates framing without leaving the document.',
    humanCheckpoint: 'Check key definitions against the paper glossary.',
  },
];
