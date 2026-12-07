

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
  /*
  {
    slug: "introduction-to-ai",
    title: "Understanding Artificial Intelligence",
    date: "7 December 2026",
    category: "Technical Exploration",
    description: "An exploration of the foundations of artificial intelligence.",
    tags: ["AI", "Machine Learning"],
    sources: [
      {
        label: "IBM — Original video",
        url: "https://www.youtube.com/",
      },
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Write your introduction here.",
      },
      {
        type: "heading",
        text: "Understanding the fundamentals",
      },
      {
        type: "paragraph",
        text: "Explain the concept in your own words.",
      },
      {
        type: "list",
        items: [
          "First key concept",
          "Second key concept",
          "Third key concept",
        ],
      },
      {
        type: "code",
        language: "python",
        code: 'print("Hello, AI!")',
      },
      {
        type: "callout",
        title: "Key takeaway",
        text: "Add an important observation here.",
      },
    ],
  },
  */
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
