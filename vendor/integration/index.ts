import fs from 'node:fs';
import os from 'node:os';
import type { AstroConfig, AstroIntegration } from 'astro';

import configBuilder, { type Config } from './utils/configBuilder';
import loadConfig from './utils/loadConfig';

export default ({ config: _themeConfig = 'src/config.yaml' } = {}): AstroIntegration => {
  let cfg: AstroConfig;
  return {
    name: 'astrowind-integration',

    hooks: {
      'astro:config:setup': async ({
        // command,
        config,
        // injectRoute,
        // isRestart,
        logger,
        updateConfig,
        addWatchFile,
      }) => {
        const buildLogger = logger.fork('astrowind');

        const virtualModuleId = 'astrowind:config';
        const resolvedVirtualModuleId = '\0' + virtualModuleId;

        const rawJsonConfig = (await loadConfig(_themeConfig)) as Config;
        const { SITE, I18N, METADATA, APP_BLOG, UI, ANALYTICS } = configBuilder(rawJsonConfig);

        // 站点地址以后台环境变量为准：PUBLIC_SITE_URL 未设置时沿用 config.yaml 的占位值。
        // （YAML 本身读不了环境变量，覆盖点放在这里；astro.config.ts 已先用
        // Vite loadEnv 把 .env 文件读进 process.env，所以 .env 改站址会生效。
        // 运行时统一从 src/utils/env.ts 读。）
        if (process.env.PUBLIC_SITE_URL) {
          SITE.site = process.env.PUBLIC_SITE_URL.replace(/\/+$/, '');
        }

        // GA 只走环境变量占位：PUBLIC_GA_ID 为空就不启用，不编真实 ID。
        if (process.env.PUBLIC_GA_ID && process.env.PUBLIC_GA_ID.trim() !== '') {
          ANALYTICS.vendors.googleAnalytics.id = process.env.PUBLIC_GA_ID.trim();
        }

        updateConfig({
          site: SITE.site,
          base: SITE.base,

          // 'ignore'（config.yaml）→ Astro 预览对 /x 与 /x/ 都放行；
          // true → 'always'，false → 'never'。YAML 里写的是字符串，
          // 这里按 unknown 读，避免 TS 把 boolean 与 string 的比较报错。
          trailingSlash:
            (SITE as { trailingSlash?: unknown }).trailingSlash === 'ignore'
              ? 'ignore'
              : SITE.trailingSlash
                ? 'always'
                : 'never',

          vite: {
            plugins: [
              {
                name: 'vite-plugin-astrowind-config',
                resolveId(id) {
                  if (id === virtualModuleId) {
                    return resolvedVirtualModuleId;
                  }
                },
                load(id) {
                  if (id === resolvedVirtualModuleId) {
                    return `
                    export const SITE = ${JSON.stringify(SITE)};
                    export const I18N = ${JSON.stringify(I18N)};
                    export const METADATA = ${JSON.stringify(METADATA)};
                    export const APP_BLOG = ${JSON.stringify(APP_BLOG)};
                    export const UI = ${JSON.stringify(UI)};
                    export const ANALYTICS = ${JSON.stringify(ANALYTICS)};
                    `;
                  }
                },
              },
            ],
          },
        });

        if (typeof _themeConfig === 'string') {
          addWatchFile(new URL(_themeConfig, config.root));

          buildLogger.info(`Astrowind \`${_themeConfig}\` has been loaded.`);
        } else {
          buildLogger.info(`Astrowind config has been loaded.`);
        }
      },
      'astro:config:done': async ({ config }) => {
        cfg = config;
      },

      'astro:build:done': async ({ dir, logger }) => {
        const buildLogger = logger.fork('astrowind');
        buildLogger.info('Updating `robots.txt` with `sitemap-index.xml` ...');

        try {
          // `dir` is the directory that gets deployed as static assets. With a
          // fully static build it equals `outDir`; when an adapter renders some
          // pages on demand it is `outDir/client`, so `cfg.outDir` would miss it.
          const outDir = dir;
          const publicDir = cfg.publicDir;
          const sitemapName = 'sitemap-index.xml';
          const sitemapFile = new URL(sitemapName, outDir);
          const robotsTxtFile = new URL('robots.txt', publicDir);
          const robotsTxtFileInOut = new URL('robots.txt', outDir);

          const hasIntegration =
            Array.isArray(cfg?.integrations) &&
            cfg.integrations?.find((e) => e?.name === '@astrojs/sitemap') !== undefined;
          const sitemapExists = fs.existsSync(sitemapFile);

          if (hasIntegration && sitemapExists) {
            const robotsTxt = fs.readFileSync(robotsTxtFile, { encoding: 'utf8', flag: 'a+' });
            const sitemapUrl = new URL(sitemapName, String(new URL(cfg.base, cfg.site)));
            const pattern = /^Sitemap:(.*)$/m;

            if (!pattern.test(robotsTxt)) {
              fs.writeFileSync(robotsTxtFileInOut, `${robotsTxt}${os.EOL}${os.EOL}Sitemap: ${sitemapUrl}`, {
                encoding: 'utf8',
                flag: 'w',
              });
            } else {
              fs.writeFileSync(robotsTxtFileInOut, robotsTxt.replace(pattern, `Sitemap: ${sitemapUrl}`), {
                encoding: 'utf8',
                flag: 'w',
              });
            }
          }
        } catch (error) {
          buildLogger.warn(`Could not update robots.txt: ${error instanceof Error ? error.message : String(error)}`);
        }
      },
    },
  };
};
