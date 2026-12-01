import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import expressiveCode, { pluginFramesTexts } from 'astro-expressive-code';
import pagefind from 'astro-pagefind';
import { SITE } from './src/consts.ts';
import { figures, tables } from './src/markdown/figures.ts';

pluginFramesTexts.addLocale('vi', {
  terminalWindowFallbackTitle: 'Cửa sổ dòng lệnh',
  copyButtonTooltip: 'Sao chép',
  copyButtonCopied: 'Đã chép',
});

export default defineConfig({
  site: SITE.url,
  markdown: { processor: satteri({ hastPlugins: [figures, tables] }) },
  // Ảnh trong bài được tạo nhiều cỡ để màn nhỏ tải file nhỏ.
  image: { layout: 'constrained', responsiveStyles: true },
  integrations: [
    // Expressive Code phải đứng trước MDX.
    expressiveCode({
      // Giao diện sáng đứng đầu để là mặc định khi chưa có JavaScript.
      themes: ['github-light', 'github-dark-dimmed'],
      useDarkModeMediaQuery: false,
      defaultLocale: 'vi',
      themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
      styleOverrides: {
        borderRadius: '0',
        borderColor: 'var(--line)',
        codeBackground: 'var(--wash)',
        codeFontFamily: 'var(--font-mono)',
        codeFontSize: '0.875rem',
        uiFontFamily: 'var(--font)',
        textMarkers: {
          markBackground: ({ theme }) => (theme.type === 'dark' ? '#3a2e10' : '#f6e9bf'),
          markBorderColor: ({ theme }) => (theme.type === 'dark' ? '#eab838' : '#775500'),
        },
        frames: {
          frameBoxShadowCssValue: 'none',
          editorTabBarBackground: 'var(--wash)',
          editorTabBarBorderBottomColor: 'var(--line)',
          editorActiveTabBackground: 'var(--wash)',
          editorActiveTabBorderColor: 'transparent',
          editorActiveTabIndicatorTopColor: 'transparent',
          editorActiveTabIndicatorBottomColor: 'var(--accent)',
          terminalBackground: 'var(--wash)',
          terminalTitlebarBackground: 'var(--wash)',
          terminalTitlebarBorderBottomColor: 'var(--line)',
          terminalTitlebarDotsOpacity: '0',
        },
      },
    }),
    mdx(),
    icon({
      include: {
        lucide: [
          'arrow-left', 'arrow-right', 'arrow-up-right', 'book-open', 'calendar', 'clock', 'code',
          'external-link', 'file-text', 'folder', 'house', 'list', 'menu', 'moon', 'rss', 'search',
          'sun', 'tag', 'user', 'x',
        ],
      },
    }),
    sitemap(),
    pagefind(),
  ],
});
