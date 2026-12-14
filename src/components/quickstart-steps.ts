// Content of the home page quickstart. Each path has one question (your system,
// your agent, how you deploy) and the steps for each answer. The full guides
// repeat these steps: change both together.
//
// `detail` is what the side panel shows for a step. Keep it real: terminal
// output comes from xo-space's install.sh, questions from xo-swarm's
// space-type-flows.tsx, Launchpad fields from the Launchpad guides.
//
// Links: the text is the title of the page it opens. `link` explains one step,
// `deeper` goes further than the step, `guide` is the same steps in full, and
// `next` is what to do once they worked.

export type QuickstartLink = { text: string; href: string };

export type QuickstartImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type DetailBlock =
  | { kind: "text"; text: string }
  | { kind: "steps"; title?: string; items: string[] }
  | { kind: "terminal"; title: string; text: string; copy?: boolean }
  | { kind: "table"; title?: string; head: string[]; rows: string[][] }
  | { kind: "image"; image: QuickstartImage }
  | { kind: "video"; src: string; title: string }
  | { kind: "problems"; rows: [problem: string, fix: string][] };

export type QuickstartStep = {
  title: string;
  text: string;
  code?: string;
  /** What the reader should see when the step worked. */
  see: string;
  detail: DetailBlock[];
  /** The guide for this step. Without one, the panel opens the option's guide. */
  link?: QuickstartLink;
  /** Parts of the docs that go further than this step. */
  deeper: QuickstartLink[];
};

export type QuickstartOption = {
  name: string;
  /** The page the menu shows for this option. */
  page: string;
  steps: QuickstartStep[];
  guide: QuickstartLink;
  next: (QuickstartLink & { why: string })[];
};

export type QuickstartPath = {
  id: string;
  /** The page the menu shows for this path. */
  page: string;
  name: string;
  note: string;
  question: string;
  options: QuickstartOption[];
};

const earlier = "From an earlier version of XO, so names can differ.";

// --- On your machine

const localSteps: QuickstartStep[] = [
  {
    title: "Open a terminal in your projects folder",
    deeper: [
      { text: "Add a project", href: "/docs/space/first-space#add-a-project" },
      {
        text: "Where Space keeps its own records",
        href: "/docs/space/observability#where-it-is-kept",
      },
      {
        text: "Change the folder later",
        href: "/docs/space/space-walk/setup#set-storage-roots",
      },
    ],
    text: "Each folder inside it becomes a project in Space.",
    see: "A prompt in that folder.",
    detail: [
      {
        kind: "text",
        text: "Your projects folder is the one that holds your code folders. Go to it and list what is inside:",
      },
      {
        kind: "terminal",
        title: "Example",
        text: "$ cd ~/work\n$ ls\nmy-app   notes   website",
      },
      {
        kind: "text",
        text: "With this folder, Space shows three projects: my-app, notes and website. Your files stay where they are.",
      },
      {
        kind: "problems",
        rows: [
          [
            "You have no projects yet",
            "Make an empty folder and use that: mkdir ~/work && cd ~/work",
          ],
          [
            "You chose the wrong folder",
            "You can change it later in Setup, then Workspace.",
          ],
        ],
      },
    ],
    link: { text: "Your first project", href: "/docs/space/first-space" },
  },
  {
    title: "Run the installer",
    deeper: [
      {
        text: "Start, update or remove Space",
        href: "/docs/space/install-space#start-update-or-remove-it",
      },
      {
        text: "Extra tools and what they add",
        href: "/docs/space/install-space#extra-tools",
      },
      {
        text: "What leaves your machine",
        href: "/docs/space/observability#what-leaves-your-machine",
      },
      {
        text: "Install it from Claude Code or Codex",
        href: "/docs/space/install-space#install-it-from-your-agent",
      },
    ],
    text: "It installs Space and starts it. You need git and curl.",
    code: "curl -fsSL https://quirq.ai/install | sh",
    see: "A web address, on the line that starts with Starting Quirq.",
    detail: [
      {
        kind: "terminal",
        title: "What the terminal shows, shortened",
        text: "Installing dependencies...\n\nQuirq source: /home/me/work/xo-space (managed)\nXO projects: /home/me/work\nQuirq state: /home/me/work/.quirq\n\nOptional tools:\n  ...\n\n▶️  Starting Quirq: http://localhost:5002/space/\n\n    Logs:  /home/me/work/.quirq/logs/quirq.log\n    Press Ctrl-C to stop.",
      },
      {
        kind: "table",
        title: "What it means",
        head: ["Line", "Meaning"],
        rows: [
          ["XO projects", "The folder Space reads. Check that it is yours"],
          [
            "Optional tools",
            "MISSING only turns off the feature next to it. Space still works",
          ],
          ["Starting Quirq", "The address to open in the next step"],
        ],
      },
      {
        kind: "problems",
        rows: [
          [
            "Port 5002 is already in use",
            "Space may be running in another terminal. Use that one, or start with PORT=5010 ./xo-space/install.sh",
          ],
          [
            "You closed the terminal",
            "Space stops with it. Start it again with ./xo-space/install.sh",
          ],
        ],
      },
    ],
    link: {
      text: "Install Space on your machine",
      href: "/docs/space/install-space",
    },
  },
  {
    title: "Open Space",
    deeper: [
      { text: "The four tabs", href: "/docs/space/space-walk#the-four-tabs" },
      {
        text: "Keyboard shortcuts",
        href: "/docs/space/space-walk#keyboard-shortcuts",
      },
      {
        text: "Open and preview a file",
        href: "/docs/space/space-walk/files-explorer#preview-a-file",
      },
      {
        text: "If a view is empty",
        href: "/docs/space/space-walk#if-a-view-is-empty",
      },
    ],
    text: "Go to the address in your browser.",
    code: "http://localhost:5002/space/",
    see: "The Projects map. An empty map is normal on the first run.",
    detail: [
      {
        kind: "image",
        image: {
          src: "/images/space/dashboard.png",
          alt: "Space with the Projects map open, showing projects grouped by purpose",
          width: 1440,
          height: 1000,
        },
      },
      {
        kind: "table",
        title: "The four tabs",
        head: ["Tab", "Use it to"],
        rows: [
          ["Projects", "Read files and follow Git history"],
          ["Agents", "See sessions, prompts and cost"],
          ["Inbox", "Handle new items and scheduled jobs"],
          ["Setup", "Choose folders and connect apps"],
        ],
      },
      {
        kind: "problems",
        rows: [
          [
            "The page does not load",
            "Check that the terminal from the last step is still open.",
          ],
        ],
      },
    ],
    link: {
      text: "Find your way around Space",
      href: "/docs/space/space-walk",
    },
  },
  {
    title: "Check your agent",
    deeper: [
      {
        text: "Which agents Space supports",
        href: "/docs/space/auto-detection#supported-runtimes",
      },
      {
        text: "Fix an agent that is missing",
        href: "/docs/space/auto-detection#troubleshoot-a-missing-source",
      },
      {
        text: "See its sessions",
        href: "/docs/space/space-walk/sessions#find-an-individual-session",
      },
      {
        text: "Read cost with care",
        href: "/docs/space/observability#read-cost-with-care",
      },
    ],
    text: "In Space, open Setup, then Intelligence layer.",
    see: "Your agent in the list, with the folder that holds its sessions.",
    detail: [
      {
        kind: "image",
        image: {
          src: "/images/space/setup-runtime.png",
          alt: "The Intelligence layer page in Setup, with Claude Code in use and its agent folder found",
          width: 1440,
          height: 1000,
        },
      },
      {
        kind: "text",
        text: "Space finds Claude Code, Codex, OpenClaw, Hermes and Antigravity by itself. It also reads Cursor sessions.",
      },
      {
        kind: "terminal",
        title: "No agent yet? Install Claude Code, then run it once to sign in",
        text: "npm install -g @anthropic-ai/claude-code\nclaude",
        copy: true,
      },
      {
        kind: "problems",
        rows: [
          [
            "Your agent is missing",
            "Space does not install agents. Install it, sign in, then choose Refresh.",
          ],
        ],
      },
    ],
    link: {
      text: "How Space finds your agents",
      href: "/docs/space/auto-detection",
    },
  },
];

const windowsSteps: QuickstartStep[] = [
  {
    title: "Open WSL",
    deeper: [
      {
        text: "What you need before you start",
        href: "/docs/space/install-space#before-you-start",
      },
      {
        text: "Change Space's settings",
        href: "/docs/space/install-space#change-settings",
      },
      {
        text: "If something goes wrong",
        href: "/docs/space/install-space#if-something-goes-wrong",
      },
    ],
    text: "Space runs in Linux on Windows. Use a WSL terminal for every step.",
    see: "A Linux prompt, such as me@pc:~/work$",
    detail: [
      {
        kind: "terminal",
        title: "No WSL yet? In PowerShell, as administrator",
        text: "wsl --install",
        copy: true,
      },
      {
        kind: "text",
        text: "Restart your computer, open Ubuntu from the Start menu and choose a username. Then make a folder inside Linux:",
      },
      {
        kind: "terminal",
        title: "In WSL",
        text: "mkdir -p ~/work && cd ~/work",
        copy: true,
      },
      {
        kind: "text",
        text: "Install your coding agent inside WSL too. Space can't see agents installed in Windows.",
      },
      {
        kind: "problems",
        rows: [
          [
            "This drive does not keep Linux permissions",
            "You are in a Windows folder, such as /mnt/c. Use one under ~ instead.",
          ],
        ],
      },
    ],
    link: {
      text: "Install Space on your machine",
      href: "/docs/space/install-space",
    },
  },
  ...localSteps,
];

const machineOption = {
  page: "/docs/space/install-space",
  guide: {
    text: "Install Space on your machine",
    href: "/docs/space/install-space",
  },
  next: [
    {
      text: "Your first project",
      href: "/docs/space/first-space",
      why: "Add a project and give your agent a task",
    },
    {
      text: "Find your way around Space",
      href: "/docs/space/space-walk",
      why: "Learn what each tab is for",
    },
    {
      text: "Sessions and cost",
      href: "/docs/space/space-walk/sessions",
      why: "See what your agents did",
    },
  ],
};

// --- On XO Cloud

const LIST_NAMES: [agent: string, listName: string, goodFor: string][] = [
  ["Claude Code", "AI Research Team", "Writing software with Claude"],
  ["Codex", "Codex", "Writing software with ChatGPT"],
  ["Antigravity", "Antigravity", "Writing software with Google's models"],
  ["OpenClaw", "AI Executive Team", "An assistant that is always on"],
  ["Hermes", "Hermes Agent", "Tasks and notifications in chat"],
  ["XO Cowork", "XO Cowork", "Several agents together"],
];

const NAME_QUESTION = [
  "Name your Space",
  "Letters, numbers and hyphens, up to 32 characters, such as my-space",
];
const STORAGE_QUESTION = [
  "How much storage should it have?",
  "Keep 20 GB. You can choose up to 100 GB",
];

function cloudSteps(agent: {
  name: string;
  answers: string;
  /** The questions between the name and the storage, with what to answer. */
  questions?: string[][];
  answersNote?: string;
  answersLink?: QuickstartLink;
  /** Set when the agent needs an account before it can work. */
  connect?: Pick<QuickstartStep, "text" | "see" | "detail" | "link">;
  open: string;
  openSee: string;
  openDetail: DetailBlock[];
  openLink?: QuickstartLink;
}): QuickstartStep[] {
  const listName =
    LIST_NAMES.find(([name]) => name === agent.name)?.[1] ?? agent.name;
  return [
    {
      title: "Create your account",
      deeper: [
        {
          text: "What you get on XO Cloud",
          href: "/docs/cloud/overview#what-you-get",
        },
        {
          text: "How long a Space runs",
          href: "/docs/cloud/overview#how-long-it-runs",
        },
        {
          text: "Compare it with your own machine",
          href: "/docs/where-to-run",
        },
      ],
      text: "Sign up at app.xo.builders.",
      see: "The dashboard, with a New Space button.",
      detail: [
        {
          kind: "steps",
          items: [
            "Open app.xo.builders/sign-up.",
            "Enter a username, your email address and a password. Or use a sign-in option at the top.",
            "Choose Continue.",
          ],
        },
        {
          kind: "image",
          image: {
            src: "/images/core-platform-setup/create-account-1.jpeg",
            alt: "The XO sign-up form, with username, email address, phone number and password",
            width: 1376,
            height: 768,
            caption: earlier,
          },
        },
        {
          kind: "problems",
          rows: [["You see plans instead", "Choose one to continue."]],
        },
      ],
      link: { text: "Create an account", href: "/docs/cloud/create-account" },
    },
    {
      title: "Choose New Space",
      deeper: [
        { text: "Compare agents", href: "/docs/agents" },
        {
          text: "What each agent needs",
          href: "/docs/cloud/choose-an-agent#what-to-have-ready",
        },
        {
          text: "Accounts, keys and channels that work",
          href: "/docs/setup/compatibility",
        },
      ],
      text: `In the list, pick ${listName}.`,
      see: "The first question: Name your Space.",
      detail: [
        {
          kind: "text",
          text:
            listName === agent.name
              ? `XO asks what kind of Space you want. Pick ${listName}. Use the arrows to see every agent.`
              : `XO asks what kind of Space you want. ${agent.name} is called ${listName} there.`,
        },
        {
          kind: "table",
          title: "The names in the list",
          head: ["Pick", "To get", "Good for"],
          rows: LIST_NAMES.map(([name, inList, goodFor]) => [
            inList,
            name,
            goodFor,
          ]),
        },
      ],
      link: { text: "Choose an agent", href: "/docs/cloud/choose-an-agent" },
    },
    {
      title: "Answer the questions",
      deeper: [
        {
          text: "Start, stop or restart a Space",
          href: "/docs/cloud/manage-space#start-stop-or-restart-it",
        },
        {
          text: "What each status means",
          href: "/docs/cloud/manage-space#check-its-status",
        },
        {
          text: "Where your files and keys are",
          href: "/docs/cloud/overview#where-your-files-and-keys-are",
        },
      ],
      text: agent.answers,
      see: "Your new Space. Wait until the top says Ready and API: Up.",
      detail: [
        {
          kind: "table",
          title: "XO asks one question at a time",
          head: ["Question", "Answer"],
          rows: [NAME_QUESTION, ...(agent.questions ?? []), STORAGE_QUESTION],
        },
        ...(agent.answersNote
          ? [{ kind: "text" as const, text: agent.answersNote }]
          : []),
        {
          kind: "table",
          title: "What the top of your Space says",
          head: ["Status", "Meaning"],
          rows: [
            ["Starting", "Booting up. Wait"],
            ["Ready", "Running. Go to the next step"],
            ["Failed", "It did not start. Choose Start to try again"],
          ],
        },
      ],
      link: agent.answersLink,
    },
    ...(agent.connect
      ? [
          {
            title: "Connect your account",
            deeper: [
              {
                text: "What each agent accepts",
                href: "/docs/setup/models#what-each-agent-accepts",
              },
              {
                text: "Use an API key instead",
                href: "/docs/setup/models/api-key",
              },
              { text: "Connect your data too", href: "/docs/setup/data" },
            ],
            ...agent.connect,
          },
        ]
      : []),
    {
      title: "Open your agent",
      deeper: [
        {
          text: "Every way to open your work",
          href: "/docs/cloud/manage-space#open-your-work",
        },
        {
          text: "See its sessions and cost",
          href: "/docs/space/space-walk/sessions",
        },
        {
          text: "Fix an agent that does not answer",
          href: "/docs/troubleshooting/agents",
        },
      ],
      text: `On the home screen of your Space, open ${agent.open}.`,
      see: agent.openSee,
      detail: [
        ...agent.openDetail,
        {
          kind: "problems",
          rows: [
            [
              "It does not open",
              "Wait until the top of your Space says Ready, then try again.",
            ],
          ],
        },
      ],
      link: agent.openLink,
    },
  ];
}

const apiKey: QuickstartLink = {
  text: "Add an API key",
  href: "/docs/setup/models/api-key",
};
const channels: QuickstartLink = {
  text: "Channels",
  href: "/docs/setup/channels",
};
const webEditor: QuickstartLink = {
  text: "Use VS Code in your browser",
  href: "/docs/cloud/vs-code-server",
};

const PROVIDERS = "A key from Anthropic, OpenAI or OpenRouter";

const firstTask: DetailBlock = {
  kind: "terminal",
  title: "Try this first message",
  text: "Create hello.md with what this project is for and one next step.",
  copy: true,
};

const homeScreen: DetailBlock = {
  kind: "table",
  title: "Other ways to open your work",
  head: ["Choose", "To get"],
  rows: [
    ["Web VS Code", "The full editor in your browser"],
    ["VS Code or Cursor", "Your own editor, connected to the Space"],
    ["Terminal", "A command line in the Space"],
    ["Space", "Your projects, sessions and cost"],
  ],
};

// What a coding agent on XO Cloud can use once it runs.
const codingNext: QuickstartOption["next"] = [
  {
    text: "Connect GitHub",
    href: "/docs/setup/data/github",
    why: "Let your agent read your repositories",
  },
  {
    text: "Sessions and cost",
    href: "/docs/space/space-walk/sessions",
    why: "See what it did and what it used",
  },
  {
    text: "Share a Space",
    href: "/docs/cloud/share-project",
    why: "Give someone else access",
  },
];

const nameAndStorage = "Name the Space and keep 20 GB of storage.";

const cloudOptions: QuickstartOption[] = [
  {
    name: "Claude Code",
    page: "/docs/agents/claude-code",
    steps: cloudSteps({
      name: "Claude Code",
      answers:
        "Name the Space. Add an Anthropic key if you want to use your own. Keep 20 GB of storage.",
      questions: [
        [
          "Do you want to use your own Anthropic key?",
          "Optional. Leave it empty to sign in with your Claude account in the next step",
        ],
      ],
      answersLink: apiKey,
      connect: {
        text: "In Setup, then Models, choose Connect Claude. Skip this if you added a key.",
        see: "Claude subscription is connected.",
        detail: [
          {
            kind: "steps",
            items: [
              "Open Setup, then Models, and choose Connect Claude.",
              "Choose Open sign-in page. Claude opens in a new tab.",
              "Sign in and choose Authorize.",
              "Copy the code Claude shows.",
              "Back in XO, paste it under Enter sign-in code and choose Submit.",
            ],
          },
          {
            kind: "image",
            image: {
              src: "/images/claude-oauth-03-open-signin.jpeg",
              alt: "The Connect Claude window, with the Open sign-in page button",
              width: 2476,
              height: 1385,
              caption: earlier,
            },
          },
          {
            kind: "problems",
            rows: [
              [
                "The code is not accepted",
                "Choose Try again. A code works once.",
              ],
            ],
          },
        ],
        link: {
          text: "Connect Claude",
          href: "/docs/setup/models/oauth/claude",
        },
      },
      open: "Web VS Code, then run claude in its terminal",
      openSee: "Claude Code, ready for your first message.",
      openDetail: [
        {
          kind: "steps",
          items: [
            "Choose Web VS Code.",
            "The first time, choose Yes, I trust the authors.",
            "Press Ctrl and the backtick key to open a terminal.",
            "Run claude.",
          ],
        },
        {
          kind: "terminal",
          title: "In the terminal",
          text: "claude",
          copy: true,
        },
        {
          kind: "image",
          image: {
            src: "/images/claude-code-setup-10-trust-authors.jpeg",
            alt: "VS Code asks if you trust the authors of the files",
            width: 2482,
            height: 1388,
          },
        },
        firstTask,
      ],
      openLink: webEditor,
    }),
    guide: {
      text: "Set up Claude Code",
      href: "/docs/agents/claude-code/setup",
    },
    next: codingNext,
  },
  {
    name: "Codex",
    page: "/docs/agents/codex",
    steps: cloudSteps({
      name: "Codex",
      answers: nameAndStorage,
      connect: {
        text: "In Setup, then Models, choose Connect ChatGPT.",
        see: "Codex is now connected.",
        detail: [
          {
            kind: "text",
            text: "First, in ChatGPT, open Settings, then Security, and turn on Device Code Login. Without it, the code won't work.",
          },
          {
            kind: "steps",
            items: [
              "Open Setup, then Models, and choose Connect ChatGPT.",
              "Copy the one-time code.",
              "Choose Open ChatGPT sign-in and sign in.",
              "Paste the code and choose Continue.",
            ],
          },
          {
            kind: "image",
            image: {
              src: "/images/codex-oauth-07-paste-code.webp",
              alt: "The ChatGPT page where you paste the one-time code",
              width: 2482,
              height: 1418,
            },
          },
          {
            kind: "text",
            text: "No ChatGPT plan? Add an OpenAI key under API Keys on the same page.",
          },
        ],
        link: {
          text: "Connect ChatGPT",
          href: "/docs/setup/models/oauth/codex",
        },
      },
      open: "Codex",
      openSee: "Codex, ready for your first message.",
      openDetail: [firstTask, homeScreen],
    }),
    guide: { text: "Codex", href: "/docs/agents/codex" },
    next: codingNext,
  },
  {
    name: "Antigravity",
    page: "/docs/agents/antigravity",
    steps: cloudSteps({
      name: "Antigravity",
      answers: nameAndStorage,
      connect: {
        text: "In Setup, then Models, connect Antigravity with your Google account.",
        see: "Connected, next to Antigravity.",
        detail: [
          {
            kind: "steps",
            items: [
              "Open Setup, then Models, and connect Antigravity.",
              "Choose Open sign-in page.",
              "Sign in with your Google account and allow access.",
              "Copy the code, go back to XO and paste it under Enter sign-in code.",
            ],
          },
          {
            kind: "text",
            text: "Antigravity works only with a Google account. It does not use API keys.",
          },
        ],
      },
      open: "Antigravity",
      openSee: "Antigravity, ready for your first message.",
      openDetail: [firstTask, homeScreen],
    }),
    guide: {
      text: "Set up Antigravity",
      href: "/docs/agents/antigravity/setup",
    },
    next: codingNext,
  },
  {
    name: "OpenClaw",
    page: "/docs/agents/openclaw",
    steps: cloudSteps({
      name: "OpenClaw",
      answers:
        "Name the Space. Add at least one model key and one chat channel. Keep 20 GB of storage.",
      questions: [
        [
          "Which AI provider should power your team?",
          `${PROVIDERS}. Add at least one`,
        ],
        [
          "Where do you want to talk to your team?",
          "Telegram, WhatsApp or Slack. Add at least one",
        ],
      ],
      answersNote:
        "For Telegram, create a bot with @BotFather and paste its token. For WhatsApp, scan the code with your phone. You can add WhatsApp only now, not later.",
      answersLink: channels,
      open: "OpenClaw Gateway",
      openSee: "The OpenClaw dashboard, with a Chat page.",
      openDetail: [
        {
          kind: "steps",
          items: [
            "Choose OpenClaw Gateway. It opens in a new tab.",
            "If it asks for a token, enter the name of your Space exactly as you wrote it, then choose Connect.",
            "Open Chat and send hello.",
            "Try the same from Telegram, WhatsApp or Slack.",
          ],
        },
        {
          kind: "image",
          image: {
            src: "/images/openclaw-setup-09-chat.jpeg",
            alt: "The Chat page in the OpenClaw dashboard, ready for a first message",
            width: 2482,
            height: 1388,
          },
        },
      ],
      openLink: {
        text: "OpenClaw problems",
        href: "/docs/troubleshooting/agents/openclaw",
      },
    }),
    guide: { text: "Set up OpenClaw", href: "/docs/agents/openclaw/setup" },
    next: [
      {
        text: "Add skills",
        href: "/docs/agents/openclaw/skills",
        why: "Teach it to do more",
      },
      {
        text: "Connect your data",
        href: "/docs/setup/data",
        why: "Let it read your files and repositories",
      },
      {
        text: "Back up and restore",
        href: "/docs/agents/openclaw/skills/backup-restore",
        why: "Keep a copy of your agent",
      },
    ],
  },
  {
    name: "Hermes",
    page: "/docs/agents/hermes",
    steps: cloudSteps({
      name: "Hermes",
      answers:
        "Name the Space and keep 20 GB of storage. A model key and a chat channel can wait.",
      questions: [
        [
          "Which AI provider should power your agent?",
          `Optional now. ${PROVIDERS}`,
        ],
        [
          "Where do you want to talk to your agent?",
          "Optional now. Telegram or Slack",
        ],
      ],
      answersNote:
        "Hermes can't answer without a model. If you skip it here, add a key in Setup, then Models, and choose Hermes Restart.",
      answersLink: apiKey,
      open: "Hermes Dashboard",
      openSee: "A sign-in page, then the Hermes dashboard.",
      openDetail: [
        {
          kind: "steps",
          items: [
            "Choose Hermes Dashboard.",
            "Sign in with the name of your Space as both the username and the password.",
            "Write to Hermes in Telegram or Slack, and follow the conversation here.",
          ],
        },
        {
          kind: "image",
          image: {
            src: "/images/hermes-setup-14-dashboard.png",
            alt: "The Hermes dashboard after you sign in",
            width: 1918,
            height: 997,
          },
        },
      ],
    }),
    guide: { text: "Set up Hermes", href: "/docs/agents/hermes/setup" },
    next: [
      { ...apiKey, why: "Needed if you skipped the model" },
      { ...channels, why: "Talk to it from Telegram or Slack" },
      {
        text: "Connect your data",
        href: "/docs/setup/data",
        why: "Let it read your files and repositories",
      },
    ],
  },
  {
    name: "XO Cowork",
    page: "/docs/agents/xo-cowork",
    steps: cloudSteps({
      name: "XO Cowork",
      answers:
        "Name the Space, pick one or more agents, and keep 20 GB of storage.",
      questions: [
        [
          "Which agents do you want on your team?",
          "One or more of Claude Code, Codex and Antigravity",
        ],
      ],
      connect: {
        text: "In Setup, then Models, connect an account for each agent you picked.",
        see: "Connected, next to each one.",
        detail: [
          {
            kind: "table",
            title: "What each agent needs",
            head: ["Agent", "Account", "How you connect it"],
            rows: [
              ["Claude Code", "Claude", "Copy a code from Claude into XO"],
              ["Codex", "ChatGPT", "Copy a code from XO into ChatGPT"],
              ["Antigravity", "Google", "Copy a code from Google into XO"],
            ],
          },
        ],
        link: {
          text: "Sign in with a subscription",
          href: "/docs/setup/models/oauth",
        },
      },
      open: "Cowork",
      openSee: "Cowork, with the agents you picked.",
      openDetail: [
        {
          kind: "text",
          text: "XO marks Cowork as experimental, so it may change often.",
        },
        firstTask,
        homeScreen,
      ],
    }),
    guide: { text: "Set up XO Cowork", href: "/docs/agents/xo-cowork/setup" },
    next: codingNext,
  },
];

// --- Deploy an app

const liveApp: DetailBlock = {
  kind: "image",
  image: {
    src: "/images/launchpad/lp-overview.png",
    alt: "A live, healthy Launchpad deployment with its address and the Visit button",
    width: 2280,
    height: 1643,
  },
};

const notLive: DetailBlock = {
  kind: "problems",
  rows: [
    [
      "It says Failed",
      "Open Logs. The usual causes are the wrong Application port, or an image that was not built for linux/amd64.",
    ],
  ],
};

const launchpadNext: QuickstartOption["next"] = [
  {
    text: "Environment variables",
    href: "/docs/launchpad/manage/environment-variables",
    why: "Give your app its settings and secrets",
  },
  {
    text: "Custom domains",
    href: "/docs/launchpad/manage/custom-domains",
    why: "Use your own address",
  },
  {
    text: "Releases and rollback",
    href: "/docs/launchpad/manage/releases-and-rollback",
    why: "Go back if a new version breaks",
  },
];

// The templates in Launchpad's New deployment page.
const templates: DetailBlock = {
  kind: "table",
  title: "The templates in New deployment",
  head: ["Template", "Use it for"],
  rows: [
    ["Blank (your own image)", "Your app, as a Docker image you push"],
    ["GitHub repository", "Your app, built from a repo on every push"],
    ["Agents Hub", "A ready-made AI coding agent hub"],
  ],
};

const launchpadLimits: QuickstartLink = {
  text: "Limits and sizes",
  href: "/docs/launchpad/reference/limits",
};

const deployOptions: QuickstartOption[] = [
  {
    name: "With your AI agent",
    page: "/docs/launchpad/quickstart",
    guide: { text: "Quickstart", href: "/docs/launchpad/quickstart" },
    next: launchpadNext,
    steps: [
      {
        title: "Install the plugin",
        deeper: [
          {
            text: "Connect Codex, Cursor, VS Code and others",
            href: "/docs/launchpad/ai/connect#connect-your-agent-to-launchpad",
          },
          {
            text: "What signing in allows",
            href: "/docs/launchpad/ai/connect#what-signing-in-allows",
          },
          {
            text: "Every Launchpad MCP tool",
            href: "/docs/launchpad/ai/mcp-tools#every-launchpad-mcp-tool",
          },
          {
            text: "Disconnect an agent",
            href: "/docs/launchpad/ai/connect#disconnect-an-agent",
          },
        ],
        text: "In a terminal, add the XO plugin to Claude Code. You also need Docker running.",
        code: "claude plugin marketplace add quirq-ai/xo-plugins && claude plugin install xo@xo",
        see: "The plugin xo, installed.",
        detail: [
          {
            kind: "table",
            title: "What it adds to Claude Code",
            head: ["Part", "What it does"],
            rows: [
              ["XO MCP server", "Lets it see and manage your deployments"],
              [
                "launchpad skill",
                "Makes it ask before each change and check the result",
              ],
              ["agents-hub skill", "Lets it hand tasks to your Agents Hub"],
            ],
          },
          {
            kind: "terminal",
            title: "Using Codex instead",
            text: "codex mcp add xo --url https://app.xo.builders/mcp",
            copy: true,
          },
          {
            kind: "text",
            text: "The first time your agent needs Launchpad, it asks you to sign in with your XO account. It can't delete deployments or read your secrets.",
          },
        ],
        link: {
          text: "Connect your agent",
          href: "/docs/launchpad/ai/connect",
        },
      },
      {
        title: "Ask it to deploy",
        deeper: [
          {
            text: "Things to ask your agent",
            href: "/docs/launchpad/ai#things-to-ask-your-agent",
          },
          {
            text: "What it can do, and what only you can do",
            href: "/docs/launchpad/ai#what-your-agent-can-do-and-what-only-you-can-do",
          },
          {
            text: "Sizes you can choose",
            href: "/docs/launchpad/reference/limits#launchpad-instance-sizes",
          },
        ],
        text: "In your project folder, ask your agent to deploy the app.",
        see: "The name, size and port it will use. It waits for your yes.",
        detail: [
          {
            kind: "terminal",
            title: "Say this to your agent",
            text: "Deploy this app to Launchpad.",
            copy: true,
          },
          {
            kind: "table",
            title: "Check these before you say yes",
            head: ["It tells you", "Check"],
            rows: [
              ["Name", "Your address is made from it"],
              ["Size", "You can't change it later"],
              ["Port", "It must be the one your app listens on"],
            ],
          },
          {
            kind: "text",
            text: "No Dockerfile yet? It writes one first.",
          },
        ],
        link: launchpadLimits,
      },
      {
        title: "Open your app",
        deeper: [
          {
            text: "The deployment page",
            href: "/docs/launchpad/manage/deployment-page",
          },
          {
            text: "Add settings and secrets",
            href: "/docs/launchpad/manage/environment-variables",
          },
          {
            text: "Use your own domain",
            href: "/docs/launchpad/manage/custom-domains",
          },
          {
            text: "Find out why it crashed",
            href: "/docs/launchpad/manage/logs-and-activity#find-out-why-a-launchpad-deployment-crashed",
          },
        ],
        text: "Your agent builds the app, puts it live and gives you the address.",
        see: "Your app, live at its own address.",
        detail: [
          liveApp,
          {
            kind: "terminal",
            title: "Ask your agent later",
            text: "List my Launchpad deployments.",
            copy: true,
          },
          notLive,
        ],
      },
    ],
  },
  {
    name: "From a GitHub repo",
    page: "/docs/launchpad/deploy/github-repo",
    guide: {
      text: "From a GitHub repo",
      href: "/docs/launchpad/deploy/github-repo",
    },
    next: launchpadNext,
    steps: [
      {
        title: "Choose New deployment",
        deeper: [
          {
            text: "GitHub repo or Docker image?",
            href: "/docs/launchpad/choose-how-to-deploy#compare-them-side-by-side",
          },
          {
            text: "What you need, and the token",
            href: "/docs/launchpad/deploy/github-repo#before-you-start",
          },
          {
            text: "What Launchpad adds to your repository",
            href: "/docs/launchpad/deploy/github-repo#what-launchpad-adds-to-your-repository",
          },
          {
            text: "Watch the whole deploy on video",
            href: "/docs/launchpad/deploy/github-repo",
          },
        ],
        text: "In Launchpad, use the GitHub repository template.",
        see: "The Configure & deploy page.",
        detail: [
          {
            kind: "steps",
            title: "Have these ready",
            items: [
              "A repository with a Dockerfile at its root.",
              "The branch to deploy, such as main.",
              "A GitHub token with write access to that repository.",
            ],
          },
          {
            kind: "steps",
            title: "Then, in Launchpad",
            items: [
              "Choose New deployment.",
              "Pick GitHub repository.",
              "Choose Use this template.",
            ],
          },
          templates,
        ],
      },
      {
        title: "Connect the repo",
        deeper: [
          {
            text: "Every field, explained",
            href: "/docs/launchpad/deploy/github-repo#connect-a-github-repo-to-launchpad",
          },
          {
            text: "Sizes you can choose",
            href: "/docs/launchpad/reference/limits#launchpad-instance-sizes",
          },
          {
            text: "Add a disk now, not later",
            href: "/docs/launchpad/manage/storage",
          },
          {
            text: "Choose a health check",
            href: "/docs/launchpad/manage/port-and-health-check#choose-a-health-check",
          },
          {
            text: "Variables your build needs",
            href: "/docs/launchpad/deploy/github-repo#pass-build-time-variables-to-a-github-repo-deployment",
          },
        ],
        text: "Enter the app name, repository, branch, token and port.",
        see: "A summary of the app. Choose Create app.",
        detail: [
          {
            kind: "table",
            title: "What to enter",
            head: ["Field", "Enter"],
            rows: [
              ["App name", "1 to 25 lowercase letters, digits or hyphens"],
              ["Size", "You can't change it later"],
              ["Repository URL", "Such as https://github.com/owner/repo"],
              ["Branch", "Pushes to this branch deploy. The default is main"],
              ["GitHub access token", "Used once, not stored"],
              [
                "Application port",
                "The port your app listens on. The default is 3000",
              ],
            ],
          },
          {
            kind: "image",
            image: {
              src: "/images/launchpad/lp-new-configure-github.png",
              alt: "GitHub repository settings in Launchpad: repository URL, branch, token and port",
              width: 1504,
              height: 1166,
            },
          },
        ],
        link: launchpadLimits,
      },
      {
        title: "Wait for the first build",
        deeper: [
          {
            text: "What each status means",
            href: "/docs/launchpad/manage/deployment-page#launchpad-deployment-statuses",
          },
          {
            text: "Read the logs",
            href: "/docs/launchpad/manage/logs-and-activity#read-a-launchpad-deployments-logs",
          },
          {
            text: "Renew the push credentials",
            href: "/docs/launchpad/deploy/github-repo#rotate-the-github-deployments-push-credentials",
          },
          {
            text: "Roll back a release",
            href: "/docs/launchpad/manage/releases-and-rollback#roll-back-a-launchpad-deployment",
          },
        ],
        text: "GitHub builds the app, then Launchpad deploys it. Open it with Visit.",
        see: "Waiting for the first build, then Live.",
        detail: [
          {
            kind: "text",
            text: "Follow the build in the Actions tab of your repository. From now on, every push to the branch deploys a new release.",
          },
          liveApp,
          notLive,
        ],
      },
    ],
  },
  {
    name: "From a Docker image",
    page: "/docs/launchpad/deploy/docker-image",
    guide: {
      text: "From a Docker image",
      href: "/docs/launchpad/deploy/docker-image",
    },
    next: launchpadNext,
    steps: [
      {
        title: "Choose New deployment",
        deeper: [
          {
            text: "GitHub repo or Docker image?",
            href: "/docs/launchpad/choose-how-to-deploy#compare-them-side-by-side",
          },
          {
            text: "What you need before you start",
            href: "/docs/launchpad/deploy/docker-image#before-you-start",
          },
          {
            text: "Limits for your account",
            href: "/docs/launchpad/reference/limits#launchpad-account-limits",
          },
          {
            text: "Watch the whole deploy on video",
            href: "/docs/launchpad/deploy/docker-image",
          },
        ],
        text: "In Launchpad, use the Blank (your own image) template.",
        see: "The Configure & deploy page.",
        detail: [
          {
            kind: "steps",
            title: "Have these ready",
            items: [
              "Docker, running on your computer.",
              "A Dockerfile for your app. Your coding agent can write one.",
              "The port your app listens on.",
            ],
          },
          {
            kind: "steps",
            title: "Then, in Launchpad",
            items: [
              "Choose New deployment.",
              "Pick Blank (your own image).",
              "Choose Use this template.",
            ],
          },
          templates,
          {
            kind: "problems",
            rows: [
              [
                "App limit reached (5)",
                "You can have 5 deployments. Delete one you don't need.",
              ],
            ],
          },
        ],
      },
      {
        title: "Name it and set the port",
        deeper: [
          {
            text: "Every field, explained",
            href: "/docs/launchpad/deploy/docker-image#create-a-docker-image-deployment-on-launchpad",
          },
          {
            text: "Sizes you can choose",
            href: "/docs/launchpad/reference/limits#launchpad-instance-sizes",
          },
          {
            text: "Add a disk now, not later",
            href: "/docs/launchpad/manage/storage",
          },
          {
            text: "Choose a health check",
            href: "/docs/launchpad/manage/port-and-health-check#choose-a-health-check",
          },
        ],
        text: "The address is made from the name. The port must be the one your app listens on.",
        see: "A summary of the app. Choose Create app.",
        detail: [
          {
            kind: "table",
            title: "What to enter",
            head: ["Field", "Enter"],
            rows: [
              ["App name", "1 to 25 lowercase letters, digits or hyphens"],
              [
                "Size",
                "Mini, Small, Medium or Large. You can't change it later",
              ],
              [
                "Persistent disk",
                "Only if your app keeps files. Add it now, not later",
              ],
              ["Application port", "The default is 3000"],
            ],
          },
          {
            kind: "image",
            image: {
              src: "/images/launchpad/lp-new-configure-container.png",
              alt: "The Configure & deploy page in Launchpad, with the app name and size filled in",
              width: 2880,
              height: 1800,
            },
          },
        ],
        link: launchpadLimits,
      },
      {
        title: "Save the registry secret",
        deeper: [
          {
            text: "Rotate the push credentials",
            href: "/docs/launchpad/deploy/docker-image#lost-the-registry-secret-rotate-the-push-credentials",
          },
          {
            text: "How Launchpad keeps secrets",
            href: "/docs/launchpad/manage/environment-variables#how-launchpad-secrets-work",
          },
        ],
        text: "A dialog shows the secret and three commands. Store the secret in a password manager.",
        see: "Commands to log in, build and push.",
        detail: [
          {
            kind: "text",
            text: "The secret is shown only once. You paste it as the password in the next step.",
          },
          {
            kind: "problems",
            rows: [
              [
                "You lost the secret",
                "Open the deployment's Overview and choose Rotate credentials. The old one stops working.",
              ],
            ],
          },
        ],
      },
      {
        title: "Push your image",
        deeper: [
          {
            text: "Which tags deploy by themselves",
            href: "/docs/launchpad/deploy/docker-image#which-pushed-tags-deploy-automatically",
          },
          {
            text: "Deploy a pushed image by hand",
            href: "/docs/launchpad/deploy/docker-image#deploy-a-pushed-image-by-hand",
          },
          {
            text: "Scans for vulnerabilities",
            href: "/docs/launchpad/manage/releases-and-rollback#vulnerability-scans-of-launchpad-images",
          },
          {
            text: "Roll back a release",
            href: "/docs/launchpad/manage/releases-and-rollback#roll-back-a-launchpad-deployment",
          },
        ],
        text: "Run the three commands in your app folder. Then open the app with Visit.",
        see: "Deploying, then Live, usually in a minute or two.",
        detail: [
          {
            kind: "terminal",
            title: "The dialog has these with your own values",
            text: "docker login <registry> -u <user>\ndocker build --platform linux/amd64 -t <repository>:latest .\ndocker push <repository>:latest",
          },
          {
            kind: "text",
            text: "Keep linux/amd64, also on a Mac. Pushing the latest tag deploys by itself.",
          },
          liveApp,
          notLive,
        ],
      },
    ],
  },
  {
    name: "Agents Hub template",
    page: "/docs/launchpad/templates/agents-hub",
    guide: {
      text: "Create your hub",
      href: "/docs/launchpad/templates/agents-hub/create",
    },
    next: [
      {
        text: "Chats and sandboxes",
        href: "/docs/launchpad/templates/agents-hub/chats-and-sandboxes",
        why: "See how each chat gets its own sandbox",
      },
      {
        text: "Connect your agents",
        href: "/docs/launchpad/templates/agents-hub/connect-agents",
        why: "Hand tasks to your hub from Claude Code or Codex",
      },
      {
        text: "Releases and rollback",
        href: "/docs/launchpad/manage/releases-and-rollback",
        why: "Go back if a new version breaks",
      },
    ],
    steps: [
      {
        title: "Get your keys ready",
        deeper: [
          {
            text: "What Agents Hub can and can't do",
            href: "/docs/launchpad/templates/agents-hub#what-agents-hub-can-and-cant-do",
          },
          {
            text: "What it costs",
            href: "/docs/launchpad/templates/agents-hub#what-agents-hub-costs",
          },
          {
            text: "What you need before you start",
            href: "/docs/launchpad/templates/agents-hub/create#before-you-start",
          },
        ],
        text: "Agents Hub runs on your own OpenAI account, so it needs your keys.",
        see: "Two OpenAI keys and a password you chose.",
        detail: [
          {
            kind: "text",
            text: "Agents Hub is your own AI coding agent hub. You give an agent a task in a chat, and each chat works in its own private sandbox.",
          },
          {
            kind: "table",
            title: "What you need",
            head: ["Have ready", "What it is for"],
            rows: [
              [
                "OpenAI API key",
                "Runs the agents. You pay OpenAI for what they use",
              ],
              [
                "OpenAI environment key",
                "Lets the sandboxes connect to OpenAI",
              ],
              [
                "Hub password",
                "12 to 128 characters. You sign in to the hub with it",
              ],
              [
                "GitHub token",
                "Optional. Lets the agent work on GitHub as you",
              ],
            ],
          },
        ],
        link: {
          text: "What is Agents Hub",
          href: "/docs/launchpad/templates/agents-hub",
        },
      },
      {
        title: "Choose New deployment",
        deeper: [
          {
            text: "How Agents Hub works",
            href: "/docs/launchpad/templates/agents-hub#how-agents-hub-works",
          },
          {
            text: "Agents Hub limits",
            href: "/docs/launchpad/templates/agents-hub#agents-hub-limits",
          },
          {
            text: "How templates work",
            href: "/docs/launchpad/templates#create-a-deployment-from-a-template",
          },
        ],
        text: "In Launchpad, use the Agents Hub template.",
        see: "The form, with Agents Hub settings.",
        detail: [
          {
            kind: "steps",
            items: [
              "Open Launchpad and choose New deployment.",
              "Pick Agents Hub.",
              "Choose Use this template.",
            ],
          },
          templates,
          {
            kind: "problems",
            rows: [
              [
                "You already have a hub",
                "Each account can have one. Open the one you have, or delete it first.",
              ],
            ],
          },
        ],
        link: { text: "All templates", href: "/docs/launchpad/templates" },
      },
      {
        title: "Fill in the form",
        deeper: [
          {
            text: "Change the password or keys later",
            href: "/docs/launchpad/templates/agents-hub/create#change-your-hubs-password-or-keys-later",
          },
          {
            text: "Private values stay in the web app",
            href: "/docs/launchpad/templates#private-values-stay-in-the-web-app",
          },
          {
            text: "Delete your hub",
            href: "/docs/launchpad/templates/agents-hub/create#delete-your-hub",
          },
        ],
        text: "Enter an app name, your keys and the hub password. Then choose Create app.",
        see: "Your hub, deploying and then Live.",
        detail: [
          {
            kind: "table",
            title: "What to enter",
            head: ["Field", "Enter"],
            rows: [
              ["App name", "Such as agents. Your address is made from it"],
              ["OpenAI API key", "Your key"],
              ["OpenAI environment key", "Your environment key"],
              ["Hub password", "12 to 128 characters"],
              ["GitHub token", "Optional. You can add it later"],
            ],
          },
          {
            kind: "text",
            text: "The size is fixed to Small, with a 1 GB disk. Launchpad stores your keys as secrets and never shows them again.",
          },
          {
            kind: "video",
            src: "/videos/launchpad/create-agents-hub.mp4",
            title: "Create your Agents Hub on Launchpad",
          },
        ],
        link: {
          text: "Create your hub",
          href: "/docs/launchpad/templates/agents-hub/create",
        },
      },
      {
        title: "Open your hub and start a chat",
        deeper: [
          {
            text: "Follow up, or stop the agent",
            href: "/docs/launchpad/templates/agents-hub/chats-and-sandboxes#send-follow-ups-and-stop-the-agent",
          },
          {
            text: "Tear down a chat",
            href: "/docs/launchpad/templates/agents-hub/chats-and-sandboxes#tear-down-an-agents-hub-chat",
          },
          {
            text: "Messages a chat can show",
            href: "/docs/launchpad/templates/agents-hub/chats-and-sandboxes#common-agents-hub-chat-messages",
          },
          {
            text: "Use it from Claude Code or Codex",
            href: "/docs/launchpad/templates/agents-hub/connect-agents",
          },
        ],
        text: "Choose Visit, sign in with the hub password, then choose New chat.",
        see: "Your chat, with the agent's steps as it works.",
        detail: [
          {
            kind: "steps",
            items: [
              "When the deployment says Live, choose Visit.",
              "Enter your hub password and choose Sign in.",
              "Choose New chat. To work on a repository, enter it as owner/repo.",
              "Describe the task and send it. The sandbox takes about a minute to start.",
            ],
          },
          {
            kind: "text",
            text: "The agent never commits to your default branch. It works on its own branch and opens a pull request. When you finish a chat, tear it down to delete its sandbox.",
          },
        ],
        link: {
          text: "Chats and sandboxes",
          href: "/docs/launchpad/templates/agents-hub/chats-and-sandboxes",
        },
      },
    ],
  },
];

export const PATHS: QuickstartPath[] = [
  {
    id: "machine",
    page: "/docs/space",
    name: "On your machine",
    note: "Free, no account",
    question: "Your system",
    options: [
      { name: "macOS or Linux", steps: localSteps, ...machineOption },
      { name: "Windows", steps: windowsSteps, ...machineOption },
    ],
  },
  {
    id: "cloud",
    page: "/docs/cloud",
    name: "On XO Cloud",
    note: "Hosted by XO",
    question: "Your agent",
    options: cloudOptions,
  },
  {
    id: "deploy",
    page: "/docs/launchpad",
    name: "Deploy an app",
    note: "On Launchpad",
    question: "How you want to deploy",
    options: deployOptions,
  },
];
