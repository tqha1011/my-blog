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
      // Khối mã luôn nền xanh mực như một bức điện báo, nên dùng một giao diện tối cho cả hai chế độ.
      themes: ['github-dark-dimmed'],
      useDarkModeMediaQuery: false,
      defaultLocale: 'vi',
      styleOverrides: {
        borderRadius: '0',
        borderWidth: '2px',
        borderColor: '#1c2250',
        codeBackground: '#141a45',
        codeFontFamily: 'var(--font-mono)',
        codeFontSize: '0.875rem',
        uiFontFamily: 'var(--font-label)',
        textMarkers: {
          markBackground: 'rgb(242 194 48 / 22%)',
          markBorderColor: '#f2c230',
        },
        frames: {
          frameBoxShadowCssValue: '5px 5px 0 var(--shadow-ink)',
          // Thanh tiêu đề vàng bơ, mép có đường đứt như băng giấy điện báo.
          editorTabBarBackground: '#f2c230',
          editorTabBarBorderBottomColor: '#1c2250',
          editorActiveTabBackground: '#f2c230',
          editorActiveTabForeground: '#1c2250',
          editorActiveTabBorderColor: 'transparent',
          editorActiveTabIndicatorTopColor: 'transparent',
          editorActiveTabIndicatorBottomColor: '#1c2250',
          editorInactiveTabForeground: '#4d4220',
          terminalBackground: '#141a45',
          terminalTitlebarBackground: '#f2c230',
          terminalTitlebarForeground: '#1c2250',
          terminalTitlebarBorderBottomColor: '#1c2250',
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
