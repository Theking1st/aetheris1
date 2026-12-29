import { sql } from "@/lib/db";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post: { title: string; excerpt: string; body: string; kind: string; published_on: string } | undefined;
  try {
    const db = sql();
    const rows = await db`select title, excerpt, body, kind, published_on from posts where slug = ${slug} and published = true` as { title: string; excerpt: string; body: string; kind: string; published_on: string }[];
    post = rows[0];
  } catch {
    post = undefined;
  }
  if (!post) notFound();
  return (
    <article className="wrap page" style={{ maxWidth: 760 }}>
      <p className="kicker">{post.kind} · {post.published_on}</p>
      <h1>{post.title}</h1>
      <p className="lede">{post.excerpt}</p>
      {post.body.split(/\n{2,}/).map((part) => <p key={part.slice(0, 24)} style={{ color: "var(--muted)", marginTop: 16 }}>{part}</p>)}
    </article>
  );
}
