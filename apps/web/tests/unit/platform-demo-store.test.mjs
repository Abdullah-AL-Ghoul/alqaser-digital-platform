import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const WEB_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const storePath = pathToFileURL(path.join(WEB_ROOT, 'src/mocks/platformDemoStore.ts')).href;

test('shared platform demo store supports applications, student profile, attendance, news, and reset', () => {
  const script = `
    import assert from 'node:assert/strict';
    const store = await import(${JSON.stringify(storePath)});

    store.resetPlatformDemoStoreForTests();

    let notificationCount = 0;
    const unsubscribe = store.subscribeDemoStore(() => { notificationCount += 1; });
    const initialVersion = store.getDemoStoreVersion();

    const initialApplications = store.listDemoApplications();
    const initialStudents = store.listDemoStudents();
    const initialAttendance = store.listDemoAttendance();
    const initialNews = store.listDemoNews();

    assert.ok(Array.isArray(initialApplications));
    assert.ok(initialStudents.length >= 1, 'the store starts with synthetic students');
    assert.ok(initialAttendance.length >= 1, 'the store starts with synthetic attendance records');
    assert.ok(initialNews.length >= 1, 'the store starts with a demo news item');
    assert.ok(initialStudents.every((student) => student.mode === 'dev_mock'));
    assert.ok(initialStudents.every((student) => student.email.endsWith('.invalid')));

    const input = {
      type: 'student',
      fullName: 'Demo Applicant',
      email: 'new.applicant@example.invalid',
      phone: '0000000000',
      details: 'Synthetic registration test',
      privacyAcknowledged: true,
    };
    const created = store.createDemoApplication(input);
    assert.equal(store.getDemoStoreVersion(), initialVersion + 1);
    assert.equal(notificationCount, 1, 'creating a record notifies subscribed views');
    assert.equal(created.status, 'PENDING');
    assert.equal(created.mode, 'dev_mock');
    assert.equal(created.email, input.email);
    assert.match(created.referenceCode, /^DEMO-APP-/);

    const afterCreate = store.listDemoApplications();
    assert.equal(afterCreate.length, initialApplications.length + 1);
    assert.ok(afterCreate.some((application) => application.id === created.id));
    created.fullName = 'Mutated return value';
    assert.equal(
      store.getDemoApplication(afterCreate[0].id)?.fullName,
      input.fullName,
      'mutating a returned record does not mutate the store',
    );

    const approved = store.updateDemoApplicationStatus(created.id, 'APPROVED');
    assert.equal(approved?.status, 'APPROVED');
    assert.equal(store.getDemoApplication(created.id)?.status, 'APPROVED');
    assert.equal(store.getDemoApplication('missing-application'), null);
    assert.equal(store.updateDemoApplicationStatus('missing-application', 'REJECTED'), null);

    const profile = store.getDemoStudentProfile();
    assert.ok(profile);
    const originalProfileName = profile.fullName;
    profile.fullName = 'Mutated profile copy';
    assert.equal(store.getDemoStudentProfile()?.fullName, originalProfileName);

    const studentIds = new Set(store.listDemoStudents().map((student) => student.id));
    const attendance = store.listDemoAttendance();
    assert.ok(attendance.every((record) => studentIds.has(record.studentId)));
    assert.ok(attendance.every((record) => record.status === 'present' || record.status === 'absent'));
    const firstAttendance = attendance[0];
    const changedAttendance = store.updateDemoAttendanceRecord(firstAttendance.id, 'absent');
    assert.equal(changedAttendance?.status, 'absent');
    assert.equal(
      store.listDemoAttendance().find((record) => record.id === firstAttendance.id)?.status,
      'absent',
    );
    assert.equal(store.updateDemoAttendanceRecord('missing-attendance', 'present'), null);

    const newsInput = {
      title: { ar: 'خبر تجريبي جديد', en: 'New demo news' },
      summary: { ar: 'محتوى افتراضي للمعاينة فقط.', en: 'Synthetic content for preview only.' },
      publishedAt: '2026-12-29',
      status: 'published',
    };
    const createdNews = store.createDemoNews(newsInput);
    assert.equal(createdNews.mode, 'dev_mock');
    assert.equal(createdNews.status, 'published');
    const updatedNews = store.updateDemoNews(createdNews.id, {
      title: { ar: 'عنوان محدث', en: 'Updated title' },
      status: 'draft',
    });
    assert.equal(updatedNews?.status, 'draft');
    assert.equal(store.updateDemoNews('missing-news', { status: 'published' }), null);

    const notificationsBeforeUnsubscribe = notificationCount;
    assert.ok(notificationsBeforeUnsubscribe > 1, 'all demo-store mutations notify subscribed views');
    unsubscribe();
    store.resetPlatformDemoStoreForTests();
    assert.equal(
      notificationCount,
      notificationsBeforeUnsubscribe,
      'unsubscribed views receive no later notifications',
    );
    assert.equal(store.listDemoApplications().length, initialApplications.length);
    assert.equal(store.listDemoStudents().length, initialStudents.length);
    assert.equal(store.listDemoAttendance().length, initialAttendance.length);
    assert.equal(store.listDemoNews().length, initialNews.length);

    console.log('Passed shared demo store behavior and copy-isolation checks.');
  `;

  const result = spawnSync(
    process.execPath,
    ['--experimental-strip-types', '--input-type=module', '-e', script],
    {
      encoding: 'utf8',
      env: { ...process.env, NODE_NO_WARNINGS: '1' },
    },
  );

  assert.equal(
    result.status,
    0,
    [result.stdout, result.stderr].filter(Boolean).join('\\n') || 'Platform demo store subprocess failed.',
  );
  assert.match(result.stdout, /Passed shared demo store behavior/);
});

test('shared platform demo store does not use browser persistence or network APIs', async () => {
  const source = await readFile(path.join(WEB_ROOT, 'src/mocks/platformDemoStore.ts'), 'utf8');
  for (const forbiddenApi of ['localStorage', 'sessionStorage', 'indexedDB', 'document.cookie', 'fetch(']) {
    assert.equal(
      source.includes(forbiddenApi),
      false,
      'The shared demo store must not use ' + forbiddenApi,
    );
  }
});
