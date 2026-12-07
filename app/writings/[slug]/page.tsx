

import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { readingMinutes, writings } from "@/lib/writings"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return writings.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const writing = writings.find((item) => item.slug === slug)

  if (!writing) {
    return { title: "Writing not found | Neel Maniar" }
  }

  return {
    title: `${writing.title} | Neel Maniar`,
    description: writing.description,
  }
}

export default async function WritingPage({ params }: PageProps) {
  const { slug } = await params
  const writing = writings.find((item) => item.slug === slug)

  if (!writing) notFound()

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-12 sm:py-20">

      <Link
        href="/#writings"
        className="font-mono text-sm text-[var(--accent)] hover:underline"
      >
        ← Back to writings
      </Link>

      <header className="mt-12 border-b border-[var(--line)] pb-8">

        <p className="font-mono text-xs text-[var(--accent)]">
          {writing.category} · {writing.date} ·{" "}
          {readingMinutes(writing)} min read
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          {writing.title}
        </h1>

        <p className="mt-4 text-lg text-[var(--muted)]">
          {writing.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {writing.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

      </header>

      <article className="mt-10 space-y-8">

        {writing.blocks.map((block, index) => {
          const key = `${index}-${block.type}`

          switch (block.type) {

            case "paragraph":
              return (
                <p
                  key={key}
                  className="text-lg leading-8 text-[var(--soft)]"
                >
                  {block.text}
                </p>
              )

            case "heading":
              return (
                <h2
                  key={key}
                  className="pt-4 text-2xl font-bold"
                >
                  {block.text}
                </h2>
              )

            case "code":
              return (
                <div
                  key={key}
                  className="overflow-hidden rounded-xl border border-[var(--line)]"
                >
                  {block.language && (
                    <p className="border-b border-[var(--line)] px-4 py-2 font-mono text-xs text-[var(--muted)]">
                      {block.language}
                    </p>
                  )}

                  <pre className="overflow-x-auto bg-black/40 p-5 text-sm leading-7">
                    <code>{block.code}</code>
                  </pre>
                </div>
              )

            case "list":
              return (
                <ul
                  key={key}
                  className="list-disc space-y-3 pl-6 text-lg leading-8 text-[var(--soft)]"
                >
                  {block.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )

            case "callout":
              return (
                <aside
                  key={key}
                  className="rounded-xl border border-[var(--line)] p-5"
                >
                  {block.title && (
                    <p className="mb-2 font-mono text-sm text-[var(--accent)]">
                      {block.title}
                    </p>
                  )}

                  <p className="leading-7 text-[var(--soft)]">
                    {block.text}
                  </p>
                </aside>
              )

            default:
              return null
          }
        })}

      </article>

      {writing.sources && writing.sources.length > 0 && (
        <section className="mt-16 border-t border-[var(--line)] pt-8">

          <h2 className="text-2xl font-bold">
            Sources & Further Reading
          </h2>

          <ul className="mt-5 space-y-3">
            {writing.sources.map((source, index) => (
              <li key={index}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent2)] hover:underline"
                >
                  {source.label} ↗
                </a>
              </li>
            ))}
          </ul>

        </section>
      )}

      <div className="mt-16 border-t border-[var(--line)] pt-6">
        <Link
          href="/#writings"
          className="font-mono text-sm text-[var(--accent)] hover:underline"
        >
          ← More writings
        </Link>
      </div>

    </main>
  )
}
