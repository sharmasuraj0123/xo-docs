import { notFound } from "next/navigation";
import { llmsSectionFull, llmsSectionIndex, llmsSections } from "@/lib/llms";

export const revalidate = false;

/** /llms/<section>.txt (the index) and /llms/<section>-full.txt (all text). */
export async function GET(
  _req: Request,
  { params }: RouteContext<"/llms/[file]">,
) {
  const { file } = await params;
  const match = /^([a-z0-9-]+?)(-full)?\.txt$/.exec(file);
  if (!match) notFound();
  const [, key, full] = match;
  const body = full ? await llmsSectionFull(key) : llmsSectionIndex(key);
  if (body === null) notFound();
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export function generateStaticParams() {
  return llmsSections().flatMap((s) => [
    { file: `${s.key}.txt` },
    { file: `${s.key}-full.txt` },
  ]);
}
