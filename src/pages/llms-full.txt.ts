// /llms-full.txt：llms.txt 的完整版——机场 facts、FAQ 全文、全站页面一次给全，
// 代理一次请求就能拿到全部内容，不用逐页爬。内容来源与 llms.txt 相同。
import { buildLlmsFullTxt } from '~/utils/llms';

export const prerender = true;

export const GET = async () => {
  return new Response(buildLlmsFullTxt(import.meta.env.SITE), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
