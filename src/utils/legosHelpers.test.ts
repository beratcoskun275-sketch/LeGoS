import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRICULUM_MODULES, DOWNLOAD_PACKAGES, SUPPORT_EMAIL } from '../data/legosData';
import {
  buildSupportMailtoUrl,
  countModulesByCategory,
  detectPlatform,
  filterModules,
  isStaticHostMissingApi,
  tokenizeSupportText,
  validateContactDraft,
  validateSupportMessage,
} from './legosHelpers';

test('filterModules returns all 8 modules when category is all', () => {
  const result = filterModules(CURRICULUM_MODULES, 'all');
  assert.equal(result.length, 8);
});

test('filterModules filters by specific category accurately', () => {
  assert.equal(filterModules(CURRICULUM_MODULES, 'meaning').length, 2);
  assert.equal(filterModules(CURRICULUM_MODULES, 'grammar').length, 3);
  assert.equal(filterModules(CURRICULUM_MODULES, 'literature').length, 3);
});

test('countModulesByCategory matches CURRICULUM_MODULES distribution', () => {
  const counts = countModulesByCategory(CURRICULUM_MODULES);
  assert.deepEqual(counts, {
    all: 8,
    meaning: 2,
    grammar: 3,
    literature: 3,
  });
});

test('detectPlatform identifies android, linux/pardus, and windows user agents', () => {
  assert.equal(
    detectPlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36'),
    'android'
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (X11; Pardus Linux x86_64) Gecko/20100101'),
    'linux'
  );
  assert.equal(
    detectPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
    'windows'
  );
});

test('DOWNLOAD_PACKAGES contains exact updated Dropbox URLs', () => {
  const byId = Object.fromEntries(DOWNLOAD_PACKAGES.map((p) => [p.id, p]));
  assert.equal(
    byId.android.url,
    'https://www.dropbox.com/scl/fi/r9ulgoz4cf2tlr6t00esj/LeGoS-1.apk?rlkey=12sfrm955ygwgx8jf55v6vru0&st=j534cbnw&dl=1'
  );
  assert.equal(
    byId.windows.url,
    'https://www.dropbox.com/scl/fi/pol8pfsx4atnxworhvqoj/LeGoS-1.exe?rlkey=7j8ndbsfvuixc0y58wmnv7mrx&st=im1k67tb&dl=1'
  );
  assert.equal(
    byId.linux.url,
    'https://www.dropbox.com/scl/fi/gt2pkxni9diu9myzanztv/LeGoS-1.x86_64?rlkey=q5zv89ltuh6pjug846mhw67g9&st=t7jdeyv5&dl=1'
  );
});

test('validateSupportMessage rejects empty or overlong messages and accepts valid ones', () => {
  assert.equal(validateSupportMessage('   ').valid, false);
  assert.equal(validateSupportMessage('a'.repeat(601)).valid, false);
  const ok = validateSupportMessage('  Pardus kurulumu nasıl yapılır?  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmed, 'Pardus kurulumu nasıl yapılır?');
});

test('validateContactDraft enforces minimum and maximum lengths', () => {
  assert.equal(validateContactDraft('abc').valid, false);
  assert.equal(validateContactDraft('a'.repeat(1001)).valid, false);
  const ok = validateContactDraft('  Pardus tahtada ses sorunu yaşıyoruz.  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmed, 'Pardus tahtada ses sorunu yaşıyoruz.');
});

test('buildSupportMailtoUrl constructs valid mailto link for beratcoskun275@gmail.com', () => {
  assert.equal(SUPPORT_EMAIL, 'beratcoskun275@gmail.com');
  const url = buildSupportMailtoUrl({
    email: SUPPORT_EMAIL,
    topic: 'Kurulum Sorunu',
    message: 'Android APK açılmıyor',
  });
  assert.ok(url.startsWith('mailto:beratcoskun275@gmail.com?'));
  assert.ok(url.includes('subject=%5BLeGoS%20Destek%5D%20Kurulum%20Sorunu'));
  assert.ok(url.includes('Android%20APK'));
});

test('tokenizeSupportText splits plain text, URLs, and emails safely without trailing punctuation', () => {
  const tokens = tokenizeSupportText(
    'Webden oynayın: https://legossweb.netlify.app. Ekibe yazın: beratcoskun275@gmail.com!'
  );
  assert.deepEqual(tokens, [
    { type: 'text', value: 'Webden oynayın: ' },
    { type: 'url', value: 'https://legossweb.netlify.app', href: 'https://legossweb.netlify.app' },
    { type: 'text', value: '. Ekibe yazın: ' },
    { type: 'email', value: 'beratcoskun275@gmail.com', href: 'mailto:beratcoskun275@gmail.com' },
    { type: 'text', value: '!' },
  ]);
});

test('tokenizeSupportText unwraps markdown links and bold markers cleanly', () => {
  const tokens = tokenizeSupportText(
    'Ekibe **beratcoskun275@gmail.com** adresinden yazın veya **Ekiple İletişim** sekmesini [buradan](https://legossweb.netlify.app) açın.'
  );
  assert.deepEqual(tokens, [
    { type: 'text', value: 'Ekibe ' },
    { type: 'email', value: 'beratcoskun275@gmail.com', href: 'mailto:beratcoskun275@gmail.com' },
    { type: 'text', value: ' adresinden yazın veya ' },
    { type: 'bold', value: 'Ekiple İletişim' },
    { type: 'text', value: ' sekmesini buradan (' },
    { type: 'url', value: 'https://legossweb.netlify.app', href: 'https://legossweb.netlify.app' },
    { type: 'text', value: ') açın.' },
  ]);
});

test('isStaticHostMissingApi detects static Netlify SPA HTML or 404 responses', () => {
  assert.equal(isStaticHostMissingApi(404, 'text/html'), true);
  assert.equal(isStaticHostMissingApi(200, 'text/html; charset=utf-8'), true);
  assert.equal(isStaticHostMissingApi(405, 'application/json'), true);
  assert.equal(isStaticHostMissingApi(200, 'application/json; charset=utf-8'), false);
  assert.equal(isStaticHostMissingApi(400, 'application/json'), false);
});
