// /llms.txt：给 AI 系统的本站说明书，构建时从机场数据 + 搜索索引派生。
// 链接用构建时站址（PUBLIC_SITE_URL），生产替换后自动跟着变。
import { buildLlmsTxt } from '~/utils/llms';

export const prerender = true;

export const GET = async () => {
  return new Response(buildLlmsTxt(import.meta.env.SITE), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
