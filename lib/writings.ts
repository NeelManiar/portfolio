
export type WritingBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "code"; language?: string; code: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title?: string; text: string }

export type Writing = {
  slug: string
  title: string
  date: string
  category: "Technical Exploration" | "Early Essays"
  description: string
  tags: string[]
  sources?: {
    label: string
    url: string
  }[]
  blocks: WritingBlock[]
}

// Add new articles inside this array.
// Keep the newest articles first.
export const writings: Writing[] = [
  {
    slug: "why-ai-agents-need-sandboxes",
    title: "Why AI Agents Need Sandboxes: Security Beyond the Prompt",
    date: "7 December 2026",
    category: "Technical Exploration",
    description:
      "As AI agents gain access to files, APIs and external services, security must extend beyond the model itself. An exploration of sandboxing, access control and the limitations of runtime security.",
    tags: [
      "AI Agents",
      "AI Security",
      "Sandboxing",
      "Prompt Injection",
      "Access Control",
    ],
    sources: [
      {
        label: "IBM Technology — Original video",
        url: "https://www.youtube.com/watch?v=iR4Cy-RURbo",
      },
      {
        label: "NVIDIA — OpenShell Architecture",
        url: "https://docs.nvidia.com/openshell/about/architecture",
      },
      {
        label: "NVIDIA — Sandbox Policies",
        url: "https://docs.nvidia.com/openshell/dev/how-it-works/policies/overview",
      },
      {
        label: "NVIDIA — OpenShell GitHub",
        url: "https://github.com/NVIDIA/OpenShell",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "AI agents are becoming capable of interacting with files, APIs, terminals and external services. These capabilities make them useful, but also introduce a serious security challenge: what happens when an agent is manipulated into doing something it should not?",
      },
      {
        type: "paragraph",
        text: "In IBM Technology's video, Why AI Agents Need Sandboxes for Security & Access Control, NVIDIA OpenShell is presented as one approach to this problem. Its central idea is simple: an agent should not have unrestricted access to the environment in which it operates.",
      },
      {
        type: "heading",
        text: "Why sandboxing matters",
      },
      {
        type: "paragraph",
        text: "Prompt injection can manipulate an agent through malicious instructions embedded in documents, websites or other content it processes. Even if the model has been instructed to behave safely, it may still attempt an unauthorised action. Sandboxing addresses this by enforcing restrictions outside the model itself.",
      },
      {
        type: "paragraph",
        text: "A sandbox isolates an agent and limits what it can access. Using a default-deny approach, permissions are granted only when explicitly allowed. This can restrict file access, processes and network destinations.",
      },
      {
        type: "heading",
        text: "Inside NVIDIA OpenShell",
      },
      {
        type: "paragraph",
        text: "OpenShell combines an isolated execution environment with a supervisor and a gateway. The supervisor enforces security policies, while the gateway manages the environment and its configuration. Together, they separate the agent's requests from the infrastructure's decision to allow them.",
      },
      {
        type: "paragraph",
        text: "Another important feature is credential protection. Rather than exposing real API keys directly to an agent, credentials can be mediated by the system and made available only for approved destinations. This reduces the risk of secrets being disclosed through manipulated agent behaviour.",
      },
      {
        type: "heading",
        text: "Where sandboxing falls short",
      },
      {
        type: "paragraph",
        text: "Sandboxing controls access to resources, but it does not necessarily determine whether an individual action is appropriate. An agent might be allowed to contact an internal service yet still send the wrong information to the wrong recipient.",
      },
      {
        type: "paragraph",
        text: "This distinction is important: permission to access a resource is not the same as authorisation to perform every action involving it. Effective agent security needs to consider both.",
      },
      {
        type: "heading",
        text: "Connecting this to Barrier",
      },
      {
        type: "paragraph",
        text: "This is one of the problems I am exploring through Barrier, my experimental authorisation gateway for AI agents. Its focus is on independently evaluating proposed actions before they are executed. Rather than replacing sandboxing, this approach could complement it: sandboxing constrains the environment, while action-level authorisation evaluates what the agent is attempting to do.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "NVIDIA OpenShell demonstrates why agent security cannot rely entirely on model instructions. Independent enforcement, restricted permissions and credential isolation provide important layers of protection. As agents gain more autonomy, the distinction between what they can access and what they are authorised to do becomes increasingly important.",
      },
    ],
  },
  

{
  slug: "ai-in-healthcare",
  title: "AI in Healthcare",
  date: "10 December 2026",
  category: "Early Essays",
  description:
    "An essay on the emerging role of artificial intelligence, machine learning and robotics in healthcare, originally written in Grade 6.",
  tags: [
    "Artificial Intelligence",
    "Healthcare",
    "Machine Learning",
    "Early Writing"
  ],
  blocks: [
    {
      type: "callout",
      title: "From the Archive",
      text:
        "Originally written in Grade 6. Reprinted on 10 December 2026. Minor grammatical, spelling and punctuation corrections have been made while preserving the original ideas and overall structure."
    },
    {
      type: "paragraph",
      text:
        "Healthcare is a very diverse field, with many developments and inventions taking place. One of the breakthroughs that the entire field is looking to embrace is Artificial Intelligence (AI). From pharmaceuticals to surgery, organisations across the healthcare industry have begun exploring AI and identifying ways to apply it to their specific needs. As healthcare is such a vast field, it also has the potential to create career opportunities for technology enthusiasts and many others. Technology is advancing rapidly, opening up career paths for those who want to contribute to a technological revolution in healthcare."
    },
    {
      type: "paragraph",
      text:
        "Many tools, including robotics and AI powered by Machine Learning (ML), are helping healthcare achieve its goals. AI is helping improve the success of surgeries, while robotics is assisting medical professionals in various procedures."
    },
    {
      type: "paragraph",
      text:
        "Pharmaceutical companies are also benefiting greatly from AI and data. AI helps researchers gather and analyse large amounts of data when developing medicines and studying their potential side effects. This information can help them develop medicines that treat diseases more effectively. For example, the development of vaccines against COVID-19 involved months of research, data analysis and testing. Companies such as Pfizer, AstraZeneca, and Johnson & Johnson devoted considerable resources to developing vaccines."
    },
    {
      type: "paragraph",
      text:
        "A leading figure in healthcare also expressed his views on the subject, highlighting how technology can benefit the field. Shailesh Shrikhande, Deputy Director and Head of Cancer Surgery at Tata Memorial Hospital, stated that medical technology is the future of healthcare. He highlighted its potential to create employment opportunities and explained how technologies such as AI, ML, the Internet of Things (IoT) and robotics are revolutionising healthcare."
    }
  ]
},

]

export function readingMinutes(writing: Writing): number {
  const content = writing.blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph":
        case "heading":
          return block.text
        case "code":
          return block.code
        case "list":
          return block.items.join(" ")
        case "callout":
          return `${block.title ?? ""} ${block.text}`
        default:
          return ""
      }
    })
    .join(" ")

  const words = content.trim().split(/\s+/).filter(Boolean).length

  return Math.max(1, Math.ceil(words / 220))
}
