import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "第 N 个素数";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "nth_prime",
    description: "返回第 n 个素数（n≤1000）。",
    parameters: {"n":{"type":"number","required":true,"description":"n"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { let n = Math.max(1, a.n | 0), cnt = 0, x = 2; const isp = (v) => { for (let i = 2; i * i <= v; i++) if (v % i === 0) return false; return true; }; while (true) { if (isp(x)) { cnt++; if (cnt === n) return { output: x }; } x++; } })(args),
  }));
}

export { apply, inject, name };
