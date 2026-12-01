import { SITE } from '../consts.ts';
import { renderOgImage } from '../utils/ogImage.ts';

export const GET = () => renderOgImage(SITE.description, SITE.author);
