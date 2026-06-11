import { app } from '@wix/astro/builders';
import myPage from './extensions/dashboard/pages/my-page/my-page.extension.ts';
import faqWidget from './extensions/site/widgets/faq-widget/faq-widget.extension.ts';

export default app()
  .use(myPage)
  .use(faqWidget)
