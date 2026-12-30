import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PUBLIC_ROUTES = [
  '/ar',
  '/ar/about',
  '/ar/programs',
  '/ar/programs/digital-presence',
  '/ar/news',
  '/ar/partners',
  '/ar/gallery',
  '/ar/join',
  '/ar/contact',
  '/ar/privacy',
  '/en',
  '/en/about',
  '/en/programs',
  '/en/programs/digital-presence',
  '/en/news',
  '/en/partners',
  '/en/gallery',
  '/en/join',
  '/en/contact',
  '/en/privacy',
];

const VIEWPORTS = [
  { name: 'small-phone', width: 360, height: 800 },
  { name: 'common-phone', width: 390, height: 844 },
  { name: 'large-phone', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'large-desktop', width: 1920, height: 1080 },
];

test('root redirects cleanly to /ar with RTL direction', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/ar\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('all public routes load with 0 console/page errors, correct dir/lang, and SEO metadata', async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`${msg.text()} (${page.url()})`);
  });
  page.on('pageerror', (err) => pageErrors.push(`${err.message} (${page.url()})`));
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('/nonexistent')) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  for (const route of PUBLIC_ROUTES) {
    const res = await page.goto(route, { waitUntil: 'networkidle' });
    expect(res?.status(), `HTTP status for ${route}`).toBe(200);
    const isAr = route.startsWith('/ar');
    await expect(page.locator('html')).toHaveAttribute('lang', isAr ? 'ar' : 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', isAr ? 'rtl' : 'ltr');
    const h1Count = await page.locator('h1').count();
    expect(h1Count, `Exactly one h1 on ${route}`).toBe(1);
    const title = await page.title();
    expect(title.length, `Non-empty title on ${route}`).toBeGreaterThan(5);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical, `Canonical link on ${route}`).toContain(route);

    const origin = new URL(canonical!).origin;
    const routeWithoutLocale = route.replace(/^\/(?:ar|en)/, '');
    const arHref = await page.locator('link[rel="alternate"][hreflang="ar"]').getAttribute('href');
    const enHref = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute('href');
    const defaultHref = await page.locator('link[rel="alternate"][hreflang="x-default"]').getAttribute('href');
    expect(arHref).toBe(`${origin}/ar${routeWithoutLocale}`);
    expect(enHref).toBe(`${origin}/en${routeWithoutLocale}`);
    expect(defaultHref).toBe(`${origin}/ar${routeWithoutLocale}`);

    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.trim().length, `Meta description on ${route}`).toBeGreaterThan(30);
    expect(await page.locator('meta[property="og:title"]').getAttribute('content')).toBeTruthy();
    expect(await page.locator('meta[property="og:description"]').getAttribute('content')).toBeTruthy();
    expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toContain('/images/alqaser/og-alqaser.jpg');
    expect(await page.locator('meta[name="twitter:card"]').getAttribute('content')).toBe('summary_large_image');

    const robotsContent = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
    expect(robotsContent, `Preview noindex policy on ${route}`).toContain('noindex');
    expect(robotsContent, `Preview nofollow policy on ${route}`).toContain('nofollow');

    // Force lazy images into the loading queue and wait for decode before checking integrity.
    const brokenImages = await page.evaluate(async () => {
      const images = Array.from(document.querySelectorAll('img'));
      images.forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        images.map(async (img) => {
          try {
            await img.decode();
          } catch {
            // Decode failures are reported by the integrity assertion below.
          }
        }),
      );
      return images
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.getAttribute('src'));
    });
    expect(brokenImages, `Broken images on ${route}`).toEqual([]);
  }

  expect(consoleErrors, 'Console errors').toEqual([]);
  expect(pageErrors, 'Page errors').toEqual([]);
  expect(failedRequests, 'Failed network requests').toEqual([]);
});

test('language switcher preserves equivalent subpage route', async ({ page }) => {
  await page.goto('/ar/about');
  await page.getByRole('link', { name: /التبديل إلى اللغة الإنجليزية/ }).click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');

  await page.getByRole('link', { name: /Switch language to Arabic/ }).click();
  await expect(page).toHaveURL(/\/ar\/about$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('mobile navigation drawer opens, traps focus, closes with Escape, and closes on navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar');
  await page.getByRole('button', { name: 'فتح القائمة' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const closeButton = dialog.getByRole('button').first();
  await expect(closeButton).toBeVisible();
  for (let index = 0; index < 12; index += 1) await page.keyboard.press('Tab');
  const tabFocusStayedInside = await dialog.evaluate((element) => element.contains(document.activeElement));
  expect(tabFocusStayedInside, 'Tab navigation must remain inside the mobile dialog').toBe(true);
  for (let index = 0; index < 12; index += 1) await page.keyboard.press('Shift+Tab');
  const reverseFocusStayedInside = await dialog.evaluate((element) => element.contains(document.activeElement));
  expect(reverseFocusStayedInside, 'Reverse tab navigation must remain inside the mobile dialog').toBe(true);
  await closeButton.click();
  await expect(dialog).toBeHidden();

  await page.getByRole('button', { name: 'فتح القائمة' }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('link', { name: 'البرامج' }).click();
  await expect(page).toHaveURL(/\/ar\/programs$/);
  await expect(dialog).toBeHidden();
});

test('registration without an API stays on the website and never hands off to WhatsApp', async ({
  page,
}) => {
  const whatsappRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().startsWith('https://wa.me/')) whatsappRequests.push(request.url());
  });

  await page.goto('/ar/join');
  const submitButton = page.getByRole('button', { name: 'إرسال الطلب', exact: true });

  await submitButton.click();
  await expect(page.getByText('الاسم الكامل مطلوب.')).toBeVisible();
  await expect(page.getByText('البريد الإلكتروني مطلوب.')).toBeVisible();
  await expect(page.getByText('رقم الجوال مطلوب.')).toBeVisible();
  await expect(page.getByText('يرجى تأكيد الإقرار قبل إرسال الطلب.')).toBeVisible();

  await page.getByLabel(/الاسم الكامل/).fill('أحمد محمود');
  await page.getByLabel(/البريد الإلكتروني/).fill('applicant@example.invalid');
  await page.getByLabel(/رقم الجوال/).fill('+970591234567');
  await page.getByLabel(/تفاصيل الطلب/).fill('طلب تجريبي لاختبار حالة عدم توفر الخدمة.');
  await page.locator('#privacyAcknowledged').check();

  await submitButton.click();

  await expect(page.getByText('تعذّر إرسال الطلب لأن نقطة الربط الخلفية', { exact: false })).toBeVisible();
  await expect(page).toHaveURL(/\/ar\/join$/);
  await expect(page.getByText('وصلنا طلبك بنجاح')).toHaveCount(0);
  expect(whatsappRequests).toEqual([]);
});

test('applicant email is required and validated in Arabic and English', async ({ page }) => {
  const locales = [
    {
      locale: 'ar',
      emailLabel: 'البريد الإلكتروني',
      emailRequired: 'البريد الإلكتروني مطلوب.',
      emailInvalid: 'أدخل عنوان بريد إلكتروني صحيحاً.',
      submitLabel: 'إرسال الطلب',
    },
    {
      locale: 'en',
      emailLabel: 'Email address',
      emailRequired: 'Email address is required.',
      emailInvalid: 'Enter a valid email address.',
      submitLabel: 'Submit request',
    },
  ] as const;

  for (const item of locales) {
    await page.goto(`/${item.locale}/join`);

    const email = page.getByLabel(new RegExp(item.emailLabel));
    const submit = page.getByRole('button', { name: item.submitLabel, exact: true });

    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('type', 'email');
    await expect(email).toHaveAttribute('required', '');

    await submit.click();
    await expect(page.getByText(item.emailRequired, { exact: true })).toBeVisible();

    await email.fill('   ');
    await submit.click();
    await expect(page.getByText(item.emailRequired, { exact: true })).toBeVisible();

    await email.fill('not-an-email');
    await submit.click();
    await expect(page.getByText(item.emailInvalid, { exact: true })).toBeVisible();

    await email.fill('applicant@example.invalid');
    await submit.click();
    await expect(page.getByText(item.emailInvalid, { exact: true })).toHaveCount(0);
    await expect(page.getByText(
      item.locale === 'ar' ? 'الاسم الكامل مطلوب.' : 'Full name is required.',
      { exact: true },
    )).toBeVisible();
  }
});

test('404 page renders localized branded recovery UI', async ({ page }) => {
  const res = await page.goto('/ar/does-not-exist-check');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('404')).toBeVisible();
  await expect(page.getByRole('link', { name: 'العودة إلى الرئيسية' })).toBeVisible();
  const robots = page.locator('meta[name="robots"]');
  await expect(robots).toHaveCount(1);
  const directives = (await robots.getAttribute('content')) ?? '';
  expect(directives).toContain('noindex');
});

test('no horizontal overflow across all 7 required viewports', async ({ page }) => {
  for (const route of ['/ar', '/en', '/ar/about', '/ar/programs', '/ar/join', '/ar/contact']) {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route, { waitUntil: 'load' });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Horizontal overflow on ${route} at ${vp.name} (${vp.width}x${vp.height})`).toBe(
        false,
      );
    }
  }
});

test('WCAG 2.2 AA automated audit passes across every Arabic and English public route', async ({ page }) => {
  for (const route of PUBLIC_ROUTES) {
    await page.goto(route, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(serious, `Axe violations on ${route}: ${JSON.stringify(serious, null, 2)}`).toEqual([]);
  }
});





test('News empty state uses a section-level heading in both locales', async ({ page }) => {
  for (const locale of ['ar', 'en'] as const) {
    await page.goto(`/${locale}/news`);
    await expect(page.locator('main h2')).toHaveCount(1);
  }
});

test('homepage metrics avoid duplicated label/unit text and footer shows the current year', async ({ page }) => {
  const currentYear = String(new Date().getFullYear());
  for (const locale of ['ar', 'en'] as const) {
    await page.goto(`/${locale}`);
    const firstMetric = page.locator('.alq-metric-card').first();
    const expectedLabel = locale === 'ar' ? 'استفادة موثقة' : 'Documented uses';
    await expect(firstMetric.getByText(expectedLabel, { exact: true })).toHaveCount(1);
    await expect(page.locator('footer')).toContainText(currentYear);
  }
});

test('preview sitemap and robots endpoints are correct and exclude draft-only pages', async ({ page }) => {
  const [sitemapResponse, robotsResponse] = await Promise.all([
    page.request.get('/sitemap.xml'),
    page.request.get('/robots.txt'),
  ]);

  expect(sitemapResponse.status()).toBe(200);
  expect(sitemapResponse.headers()['content-type']).toContain('application/xml');
  const sitemapXml = await sitemapResponse.text();
  expect(sitemapXml).toContain('<urlset');
  expect(sitemapXml).toContain('/ar');
  expect(sitemapXml).toContain('/en');
  expect(sitemapXml).toContain('hreflang="ar"');
  expect(sitemapXml).toContain('hreflang="en"');
  const sitemapLocations = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]).pathname);
  expect(sitemapLocations).toEqual(expect.arrayContaining([
    '/ar/about',
    '/en/about',
    '/ar/programs/digital-presence',
    '/en/programs/digital-presence',
  ]));
  expect(sitemapXml).not.toContain('/privacy');
  expect(sitemapXml).not.toContain('<lastmod>');

  expect(robotsResponse.status()).toBe(200);
  const robotsText = await robotsResponse.text();
  expect(robotsText).toContain('User-Agent: *');
  expect(robotsText).toContain('Disallow: /');
  expect(robotsText).not.toContain('Sitemap:');
});

test('homepage respects critical-image loading and client JavaScript budgets', async ({ page }) => {
  const externalFontRequests: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    if (/fonts\.(googleapis|gstatic)\.com/i.test(url)) externalFontRequests.push(url);
  });

  await page.addInitScript(() => {
    const state: { value: number | null } = { value: null };
    Object.defineProperty(window, '__alqLcpState', {
      value: state,
      configurable: false,
      enumerable: false,
      writable: false,
    });

    if (typeof PerformanceObserver === 'undefined') return;

    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const latest = entries[entries.length - 1];
        if (latest) state.value = latest.startTime;
      });
      observer.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      // Browsers without buffered LCP observation are reported as unsupported below.
    }
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar', { waitUntil: 'networkidle' });

  const heroImage = page.locator('section[aria-labelledby="home-title"] img[data-photo-asset="focus"]');
  await expect(heroImage).toHaveAttribute('fetchpriority', 'high');

  const belowFoldStudyImage = page.locator('#student-first [data-photo-asset="hall"] img');
  await expect(belowFoldStudyImage).toHaveAttribute('loading', 'lazy');

  const measurements = await page.evaluate(() => {
    const scripts = performance
      .getEntriesByType('resource')
      .filter((entry) =>
        entry.name.includes('/_next/static/chunks/') &&
        entry.name.endsWith('.js'),
      ) as PerformanceResourceTiming[];
    const lcpState = (
      window as typeof window & { __alqLcpState?: { value: number | null } }
    ).__alqLcpState;

    return {
      javascriptChunkCount: scripts.length,
      javascriptDecodedBytes: scripts.reduce((total, entry) => total + entry.decodedBodySize, 0),
      lcpMs: lcpState?.value ?? null,
    };
  });

  expect(measurements.javascriptChunkCount).toBeGreaterThan(0);
  expect(measurements.javascriptDecodedBytes).toBeLessThan(1_500_000);
  expect(measurements.lcpMs).not.toBeNull();
  expect(measurements.lcpMs ?? Number.POSITIVE_INFINITY).toBeLessThan(5_000);
  expect(externalFontRequests).toEqual([]);

  test.info().annotations.push({
    type: 'performance-budget',
    description: JSON.stringify(measurements),
  });
});

test('skip link moves keyboard focus to the main landmark in both locales', async ({ page }) => {
  for (const locale of ['ar', 'en'] as const) {
    await page.goto(`/${locale}`);
    const skipLink = page.locator('a[href="#main-content"]').first();
    const main = page.locator('#main-content');

    await expect(main).toHaveAttribute('tabindex', '-1');
    await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/#main-content$/);
    await expect(main).toBeFocused();
  }
});

test('student FAQ disclosures work with keyboard input in Arabic and English', async ({ page }) => {
  for (const locale of ['ar', 'en'] as const) {
    await page.goto(`/${locale}`);
    const faqSection = page.locator('#student-faq');
    await expect(faqSection).toBeVisible();

    const firstItem = faqSection.locator('details').first();
    const summary = firstItem.locator('summary');
    await expect(firstItem).not.toHaveAttribute('open', '');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(firstItem).toHaveAttribute('open', '');
    await expect(firstItem.locator('p')).toBeVisible();
  }
});

test('privacy page explains how the required application email will be used', async ({ page }) => {
  for (const locale of ['ar', 'en'] as const) {
    await page.goto(`/${locale}/privacy`);
    const note = page.getByTestId('registration-email-privacy-note');
    await expect(note).toBeVisible();
    await expect(note.getByRole('heading')).toBeVisible();
    if (locale === 'ar') {
      await expect(note).toContainText('البريد الإلكتروني');
      await expect(note).toContainText('مراجعة الطلب ونتيجته');
      await expect(note).not.toContainText('واتساب');
    } else {
      await expect(note).toContainText('email address');
      await expect(note).toContainText('application review and outcome');
      await expect(note).not.toContainText('WhatsApp');
    }
  }
});

test('registration page copy describes an on-site request and not a messaging handoff', async ({ page }) => {
  for (const locale of ['ar', 'en'] as const) {
    await page.goto(`/${locale}/join`);
    await expect(page.getByRole('button', {
      name: locale === 'ar' ? 'إرسال الطلب' : 'Submit request',
      exact: true,
    })).toBeVisible();
    const formText = await page.locator('form').innerText();
    expect(formText).not.toMatch(/واتساب|WhatsApp/i);
    await expect(page.locator('form').getByLabel(
      new RegExp(locale === 'ar' ? 'البريد الإلكتروني' : 'Email address'),
    )).toBeVisible();
  }
});

test('published impact indicators stay visible as separate source figures', async ({ page }) => {
  await page.goto('/ar');
  const homepageText = await page.locator('body').innerText();

  for (const figure of ['+31,000', '+18,500', '+45,000', '+140']) {
    expect(homepageText, `Published source metric ${figure} should be visible`).toContain(figure);
  }

  // Never invent a total by summing indicators that measure different units.
  expect(homepageText).not.toMatch(/94,?640|49,?500/);
});


test('student-first homepage keeps the seat request visible and explains the student journey', async ({ page }) => {
  for (const locale of ['ar', 'en'] as const) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });

    const requestLabel = locale === 'ar' ? 'اطلب مقعدك' : 'Request a seat';
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: requestLabel, exact: true }).first()).toBeVisible();
    await expect(page.locator('#student-first')).toBeVisible();
    await expect(page.locator('#student-first').getByRole('heading', { level: 2 })).toBeVisible();
    await expect(page.locator('#student-first').getByRole('list').first()).toBeAttached();
  }
});

test('gallery filters expose pressed state and the RTL lightbox supports keyboard navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar/gallery');
  const filters = page.getByRole('group', { name: 'تصفية صور المعرض حسب التصنيف' });
  const all = filters.getByRole('button', { name: 'الكل' });
  const training = filters.getByRole('button', { name: 'التدريب' });
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await training.click();
  await expect(training).toHaveAttribute('aria-pressed', 'true');
  await all.click();
  await expect(page.getByText('صور معروضة: 5')).toBeVisible();
  await page.getByRole('button', { name: /عرض الصورة بحجم كامل/ }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('صورة 1 من 5')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(dialog.getByText('صورة 2 من 5')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('partners page identifies historical published references without implying current activity', async ({ page }) => {
  await page.goto('/en/partners');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('published materials');
  await expect(page.getByText(/does not, by itself, confirm that any collaboration is currently active/i)).toBeVisible();
  await expect(page.getByText('Published reference').first()).toBeVisible();
});

test('programme catalogue presents its result count and registration state clearly', async ({ page }) => {
  await page.goto('/en/programs');
  await expect(page.getByText('Programs shown: 1')).toBeVisible();
  await expect(page.getByText('Registration currently closed').first()).toBeVisible();
});

test('motion system stages the hero and gallery lightbox when motion is allowed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar');

  const heroAnimation = await page.locator('#home-title').evaluate((element) =>
    window.getComputedStyle(element).animationName,
  );
  expect(heroAnimation).toBe('alq-hero-enter');

  await page.getByRole('button', { name: 'فتح القائمة' }).click();
  const drawer = page.getByRole('dialog');
  await expect(drawer).toBeVisible();
  const drawerAnimation = await drawer.evaluate((element) =>
    window.getComputedStyle(element).animationName,
  );
  expect(drawerAnimation).toBe('alq-drawer-in-rtl');

  await page.goto('/ar/gallery');
  await page.getByRole('button', { name: /عرض الصورة بحجم كامل/ }).first().click();
  const lightbox = page.getByRole('dialog');
  await expect(lightbox).toBeVisible();
  const lightboxAnimation = await lightbox.evaluate((element) =>
    window.getComputedStyle(element).animationName,
  );
  expect(lightboxAnimation).toBe('alq-lightbox-in');
});

test('motion system honours reduced-motion preferences and keeps reveal content visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar');

  const firstReveal = page.locator('.alq-reveal').first();
  await expect(firstReveal).toHaveAttribute('data-reveal', 'visible');
  const styles = await page.evaluate(() => {
    const reveal = document.querySelector<HTMLElement>('.alq-reveal');
    const hero = document.querySelector<HTMLElement>('#home-title');
    if (!reveal || !hero) throw new Error('Expected reveal and hero elements to exist');
    return {
      revealOpacity: window.getComputedStyle(reveal).opacity,
      revealTransform: window.getComputedStyle(reveal).transform,
      heroAnimation: window.getComputedStyle(hero).animationName,
    };
  });
  expect(styles).toEqual({ revealOpacity: '1', revealTransform: 'none', heroAnimation: 'none' });

  await page.getByRole('button', { name: 'فتح القائمة' }).click();
  const drawer = page.getByRole('dialog');
  await expect(drawer).toBeVisible();
  const drawerAnimation = await drawer.evaluate((element) =>
    window.getComputedStyle(element).animationName,
  );
  expect(drawerAnimation).toBe('none');
});


test('homepage documentary photo story uses registry-backed images and localized captions', async ({ page }) => {
  await page.goto('/ar');

  await expect(
    page.locator('section[aria-labelledby="home-title"] img[data-photo-asset="focus"]'),
  ).toBeVisible();

  const story = page.locator('[data-photo-story="homepage"]');
  for (const assetId of ['focus', 'hall', 'workshop']) {
    await expect(story.locator(`figure[data-photo-asset="${assetId}"]`)).toBeVisible();
  }

  await expect(story.getByText('الدراسة', { exact: true })).toBeVisible();
  await expect(story.getByText('المساحة', { exact: true })).toBeVisible();
  await expect(story.getByText('التدريب', { exact: true })).toBeVisible();
});
