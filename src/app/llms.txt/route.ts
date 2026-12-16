import { llmsRoot } from "@/lib/llms";

export const revalidate = false;

/** Small on purpose: what XO is, and one index per section. */
export function GET() {
  return new Response(llmsRoot(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
