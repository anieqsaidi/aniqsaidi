import { readPublished } from './contentSync';
import { defaultSiteFields, normalizeSiteFields } from '../data/siteFields';
import type { CmsPageId } from '../data/cmsSchema';
import { firebaseConfigured, getFirebasePublicServices } from '../lib/firebase';
import { renderPublishedPage } from './publicCmsRender';

const pageIdFromPath = (pathname: string) => {
  const segment = pathname.split('/').filter(Boolean)[0] ?? 'home';
  return segment === 'resume' ? 'about' : segment === 'archives' ? 'archives' : segment;
};

function setMeta(selector: string, value: string, attribute = 'content') {
  if (!value) return;
  document.querySelector<HTMLElement>(selector)?.setAttribute(attribute, value);
}

const publicSafeText = (value: string) => value
  .replace(/Muhammad Amrun Aniq Bin Mohamed Saidi/gi, 'Aniq Saidi')
  .replace(/Sungai Buloh,\s*Selangor,\s*Malaysia/gi, 'Selangor, Malaysia');

function applySeo(data: unknown) {
  if (!data || typeof data !== 'object') return;
  const pages = (data as { pages?: Record<string, Record<string, string>> }).pages;
  const seo = pages?.[pageIdFromPath(window.location.pathname)];
  if (!seo) return;
  const canonical = new URL(seo.canonicalPath || window.location.pathname, window.location.origin).href;
  if (seo.seoTitle) document.title = publicSafeText(seo.seoTitle);
  setMeta('#site-meta-description', publicSafeText(seo.seoDescription));
  setMeta('#site-canonical', canonical, 'href');
  setMeta('#site-og-title', publicSafeText(seo.socialTitle || seo.seoTitle));
  setMeta('#site-og-description', publicSafeText(seo.socialDescription || seo.seoDescription));
  setMeta('#site-og-url', canonical);
  const socialImage = seo.socialImage ? new URL(seo.socialImage, window.location.origin).href : '';
  setMeta('#site-og-image', socialImage);
  setMeta('#site-twitter-title', publicSafeText(seo.socialTitle || seo.seoTitle));
  setMeta('#site-twitter-description', publicSafeText(seo.socialDescription || seo.seoDescription));
  setMeta('#site-twitter-image', socialImage);
}

function applyFields(fields: Record<string, string>) {
  document.querySelectorAll<HTMLElement>('[data-cms-field]').forEach((element) => {
    const key = element.dataset.cmsField;
    if (!key || !(key in fields)) return;
    const publicOverrides: Record<string, string> = {
      'about.name': 'Aniq Saidi',
      'about.location': 'Selangor, Malaysia',
      'about.education.0.period': 'GRADUATED // 2020',
    };
    const value = publicOverrides[key] ?? fields[key];
    if (key in defaultSiteFields && value === defaultSiteFields[key]) return;
    const attribute = element.dataset.cmsAttribute;
    if (!attribute && element.textContent?.trim() === value) return;
    if (attribute === 'mailto' && element.getAttribute('href') === `mailto:${value}`) return;
    if (attribute && attribute !== 'mailto' && element.getAttribute(attribute) === value) return;
    if (attribute === 'mailto') {
      element.setAttribute('href', `mailto:${value}`);
      element.textContent = value;
    } else if (attribute) {
      element.setAttribute(attribute, value);
      if (element.dataset.cmsText === 'true') element.textContent = value;
    } else {
      element.textContent = value;
    }
  });
}

export async function loadSiteContent() {
  if (new URLSearchParams(window.location.search).get('cms-preview') === 'draft') {
    try {
      const payload = JSON.parse(sessionStorage.getItem('aniq-cms-public-preview') ?? '{}') as {
        fields?: Record<string, string>;
        pages?: Record<string, unknown>;
      };
      if (payload.fields) applyFields(normalizeSiteFields(payload.fields, payload.fields));
      const previewPageId = pageIdFromPath(window.location.pathname) as CmsPageId;
      if (payload.pages?.[previewPageId]) renderPublishedPage(previewPageId, payload.pages[previewPageId]);
      return;
    } catch (error) {
      console.warn('Draft preview content could not be loaded.', error);
    }
  }

  if (!firebaseConfigured) return;
  const pageId = pageIdFromPath(window.location.pathname);
  const structured = ['about', 'experience', 'certifications', 'awards', 'leadership', 'archives'].includes(pageId);
  const result = await readPublished(async () => {
    const [services, firestore] = await Promise.all([getFirebasePublicServices(), import('firebase/firestore/lite')]);
    if (!services) return;
    // Metadata does not need to delay the visible page.
    void firestore.getDoc(firestore.doc(services.db, 'cmsSeo', 'published'))
      .then(snapshot => { if (snapshot.exists()) applySeo(snapshot.data()); })
      .catch(error => console.warn('SEO metadata unavailable.', error));
    if (!structured && !document.querySelector('[data-cms-field]')) return;
    return Promise.allSettled([
      firestore.getDoc(firestore.doc(services.db, 'siteContent', 'pages')),
      structured ? firestore.getDoc(firestore.doc(services.db, 'cmsPublished', pageId)) : Promise.resolve(null),
    ]);
  });
  if (!result) return;
  const [fields, page] = result;
  if (fields.status === 'fulfilled' && fields.value.exists()) applyFields(normalizeSiteFields(fields.value.data().fields));
  if (page.status === 'fulfilled' && page.value?.exists()) renderPublishedPage(pageId as CmsPageId, page.value.data());
}
