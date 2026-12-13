import { SKILL_MD } from "@/lib/agent";

export const GET = () =>
  new Response(SKILL_MD, { headers: { "content-type": "text/markdown; charset=utf-8" } });
