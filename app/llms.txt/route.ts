import { LLMS_TXT } from "@/lib/agent";

export const GET = () =>
  new Response(LLMS_TXT, { headers: { "content-type": "text/plain; charset=utf-8" } });
