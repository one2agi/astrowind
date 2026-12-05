// 环境变量集中入口：全站接口基地址、站点链接都从这里读，
// 改环境变量后重新 `npm run build` 即可生效。
// 变量定义见项目根目录 `.env.example`；未设置时使用占位默认值。

const read = (key: string, fallback: string): string => {
  const value = import.meta.env[key] as string | undefined;
  return value && value.trim() !== '' ? value : fallback;
};

/** 站点对外地址（canonical、结构化数据、sitemap 的基准）。 */
export const SITE_URL = read('PUBLIC_SITE_URL', 'https://example.com');

/** 后台接口基地址：前端 fetch 的基地址，如测速、查询接口。 */
export const API_BASE_URL = read('PUBLIC_API_BASE_URL', 'https://api.example.com');

/** Google Analytics 占位 ID；为空表示不启用，不编真实 ID。 */
export const GA_ID = read('PUBLIC_GA_ID', '');

export const ENV = { SITE_URL, API_BASE_URL, GA_ID } as const;
