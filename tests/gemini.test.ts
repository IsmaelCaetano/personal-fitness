import test from 'node:test';
import assert from 'node:assert/strict';
import { askGemini } from '../lib/fitness/gemini';

test('Gemini transport contracts without provider calls', async (t) => {
  const previous = process.env.GEMINI_API_KEY;
  t.after(() => {
    if (previous === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previous;
  });

  await t.test('missing key fails before sending a request', async (t) => {
    delete process.env.GEMINI_API_KEY;
    const fetchMock = t.mock.method(globalThis, 'fetch', async () => {
      throw new Error('Network must not be used');
    });
    await assert.rejects(askGemini([{ text: 'Fictional workout' }]), /AI_NOT_CONFIGURED/);
    assert.equal(fetchMock.mock.callCount(), 0);
  });

  process.env.GEMINI_API_KEY = 'fictional-test-key';
  await t.test('key stays in header, schema and timeout reach transport', async (t) => {
    t.mock.method(globalThis, 'fetch', async (url: string | URL | Request, options?: RequestInit) => {
      assert(!String(url).includes('fictional-test-key'));
      const headers = options?.headers as Record<string, string>;
      assert.equal(headers['x-goog-api-key'], 'fictional-test-key');
      assert(options?.signal instanceof AbortSignal);
      const body = JSON.parse(String(options?.body));
      assert.equal(body.generationConfig.responseMimeType, 'application/json');
      assert.deepEqual(body.generationConfig.responseSchema, { type: 'object' });
      assert(!String(options?.body).includes('fictional-test-key'));
      return Response.json({ candidates: [{ content: { parts: [{ text: ' {"ok":' }, { text: 'true} ' }] } }] });
    });
    assert.equal(await askGemini([{ text: 'Fictional workout' }], { type: 'object' }), '{"ok":true}');
  });

  await t.test('HTTP failure is rejected rather than accepted as a draft', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ error: { message: 'provider-unavailable' } }, { status: 503 }));
    await assert.rejects(askGemini([{ text: 'Fictional workout' }]), /provider-unavailable/);
  });

  await t.test('missing candidate cannot become an empty workout', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ candidates: [] }));
    await assert.rejects(askGemini([{ text: 'Fictional workout' }]), /vazia/);
  });

  await t.test('aborted request propagates to the quota error path', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => { throw new DOMException('Timed out', 'TimeoutError'); });
    await assert.rejects(askGemini([{ text: 'Fictional workout' }]), { name: 'TimeoutError' });
  });
});
