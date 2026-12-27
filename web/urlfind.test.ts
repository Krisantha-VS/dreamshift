// Every finder of links in plain text ends an address at the same punctuation of other scripts (web/urlfind.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { URL_STOP } from './urlfind.ts';
import { linkify } from './mailview.ts';
import { urlsIn } from './inboxcalendar.ts';
import { linksIn } from './termlinks.ts';
import { URL_RE, trimLinkEnd } from './panellinks.ts';
import { pastedJoin } from './joinpaste.ts';
import { toSlackText } from './slackview.ts';

const stops: string[] = [];
const one = new RegExp(`^[${URL_STOP}]$`);
for (let c = 0x80; c <= 0xffff; c++) if (one.test(String.fromCharCode(c))) stops.push(String.fromCharCode(c));

test('the list holds the punctuation of each script it names', () => {
  for (const c of ['，', '。', '：', '「', '』', '“', '«', '›', '።', '،', '؟', '۔', '।', '॥']) assert.ok(stops.includes(c), c);
  assert.ok(!stops.includes('é') && !stops.includes('路'), 'letters stay in an address');
});

test('mail, calendar, terminal, chat links, invite links and Slack replies all end an address there', () => {
  const url = 'https://example.com/a/b?x=1';
  for (const c of stops) {
    const text = `see ${url}${c}next`;
    assert.equal(linkify(text).find((s) => s.href)?.href, url, `mail ${c}`);
    assert.deepEqual(urlsIn(text), [url], `calendar ${c}`);
    assert.deepEqual(linksIn(text), [url], `terminal ${c}`);
    assert.deepEqual([...text.matchAll(URL_RE)].map((m) => trimLinkEnd(m[2] ?? m[3])), [url], `chat ${c}`);
    assert.equal(pastedJoin(`dreamshift://join?key=abc${c}next`, 'join'), 'taskdesk://join?key=abc', `invite ${c}`);
    // A mention right after the address is still a mention, not part of the address.
    assert.equal(toSlackText(`${url}${c}@Ana`, [{ id: 'U1', name: 'Ana' } as never]), `${url}${c}<@U1>`, `slack ${c}`);
  }
});
