import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from '../lib/hugo.mjs';

const workflow = parse(readFileSync(join(root, '.github', 'workflows', 'pages.yml'), 'utf8'));
const published = readFileSync(join(root, 'Taskfile.yml'), 'utf8').match(/^ {2}PUBLISHED: (.+)$/m)[1].trim().split(/\s+/);
const stage = workflow.jobs.deploy.steps.find((s) => s.name === 'Stage the published site');

test('pages workflow runs on main and by hand only', () => {
  assert.deepEqual(Object.keys(workflow.on).sort(), ['push', 'workflow_dispatch']);
  assert.deepEqual(workflow.on.push.branches, ['main']);
});

test('pages checkout does not keep the token', () => {
  const checkout = workflow.jobs.deploy.steps.find((s) => s.uses?.startsWith('actions/checkout@'));
  assert.equal(checkout?.with?.['persist-credentials'], false);
});

test('pages paths filter covers exactly the PUBLISHED entries', () => {
  // an entry with an extension is a file, any other entry is a directory and matches everything below it
  const expected = published.map((e) => (e.includes('.') ? e : `${e}/**`)).sort();
  assert.deepEqual([...workflow.on.push.paths].sort(), expected);
});

test('pages copy step reads PUBLISHED from Taskfile.yml', () => {
  assert.ok(stage, 'stage step not found');
  assert.match(stage.run, /Taskfile\.yml/);
  for (const entry of published) {
    // a standalone word, so a short entry like `en` does not match inside `entry`
    const word = new RegExp(`(^|[\\s'"])${entry.replaceAll('.', '\\.')}([\\s'"/]|$)`, 'm');
    assert.doesNotMatch(stage.run, word, `stage step hardcodes ${entry}`);
  }
});

test('pages copy step stages the PUBLISHED entries and fails on a missing one', async (t) => {
  const run = (setup, taskfile = "vars:\n  PUBLISHED: a.html dir\n") => {
    const dir = mkdtempSync(join(tmpdir(), 'pages-stage-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    writeFileSync(join(dir, 'Taskfile.yml'), taskfile);
    writeFileSync(join(dir, 'content.md'), 'source');
    setup(dir);
    return { dir, res: spawnSync('bash', ['-e', '-c', stage.run], { cwd: dir, encoding: 'utf8' }) };
  };

  await t.test('copies every entry and nothing else', () => {
    const { dir, res } = run((d) => {
      writeFileSync(join(d, 'a.html'), 'a');
      mkdirSync(join(d, 'dir'));
      writeFileSync(join(d, 'dir', 'b.css'), 'b');
    });
    assert.equal(res.status, 0, res.stderr);
    assert.equal(readFileSync(join(dir, '_site', 'a.html'), 'utf8'), 'a');
    assert.equal(readFileSync(join(dir, '_site', 'dir', 'b.css'), 'utf8'), 'b');
    assert.ok(!existsSync(join(dir, '_site', 'content.md')));
    assert.ok(!existsSync(join(dir, '_site', 'Taskfile.yml')));
  });

  await t.test('fails on a missing entry', () => {
    const { res } = run((d) => writeFileSync(join(d, 'a.html'), 'a'));
    assert.notEqual(res.status, 0);
    assert.match(res.stderr, /dir is missing/);
  });

  await t.test('fails without PUBLISHED in Taskfile.yml', () => {
    const { dir, res } = run((d) => writeFileSync(join(d, 'a.html'), 'a'), 'vars:\n  HUGO_VERSION: 0.171.0\n');
    assert.notEqual(res.status, 0);
    assert.match(res.stderr, /PUBLISHED not found/);
    assert.ok(!existsSync(join(dir, '_site')));
  });
});

test('pages staging dir is git-ignored', () => {
  // a local run of the stage step must not leave _site/ as an untracked copy of the site
  const res = spawnSync('git', ['check-ignore', '-q', '_site/'], { cwd: root });
  assert.equal(res.status, 0, '_site/ is not in .gitignore');
});

describe('Taskfile drafts', () => {
  const tasks = parse(readFileSync(join(root, 'Taskfile.yml'), 'utf8')).tasks;

  // task --dry prints the rendered commands without running them
  test('build and dev pass --buildDrafts to hugo only when DRAFTS is set', () => {
    const hugo = (...args) => {
      // DRAFTS exported in the developer's shell would reach Task and add --buildDrafts to the call without it
      // CI forces colour, and the ANSI codes around each line would break the match below
      const res = spawnSync('task', ['--dry', '--color=false', ...args], { cwd: root, encoding: 'utf8', env: { ...process.env, DRAFTS: '' } });
      assert.equal(res.status, 0, res.stderr);
      return `${res.stdout}${res.stderr}`.split('\n').find((l) => /^task: \[\w+\] hugo\b/.test(l));
    };
    for (const name of ['build', 'dev']) {
      assert.match(hugo(name, 'DRAFTS=1') ?? '', / --buildDrafts$/, name);
      assert.doesNotMatch(hugo(name) ?? '', /--buildDrafts/, name);
    }
  });

  // the precondition is run on its own with DRAFTS rendered; publish itself never runs in a test
  test('publish refuses to run when DRAFTS is set', () => {
    const checks = (tasks.publish.preconditions ?? []).filter((p) => p.sh?.includes('.DRAFTS'));
    assert.equal(checks.length, 1, 'publish has one precondition on DRAFTS');
    const run = (value) => spawnSync('bash', ['-c', checks[0].sh.replaceAll('{{.DRAFTS}}', value)]).status;
    assert.notEqual(run('1'), 0, 'DRAFTS=1 passes');
    assert.equal(run(''), 0, 'no DRAFTS fails');
    assert.ok(checks[0].msg, 'precondition has a message');
  });
});
