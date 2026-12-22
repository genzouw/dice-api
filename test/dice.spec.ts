// @vitest-environment node
import { createApp, toWebHandler } from 'h3';
import { describe, it, expect } from 'vitest';
import dice from '../server/routes/v1/dice.get';

// モックを使わず、実際のハンドラを呼ぶ。
const app = createApp();
app.use('/v1/dice', dice);
const handle = toWebHandler(app);
const request = () => handle(new Request('http://localhost/v1/dice'));

describe('server/routes/v1/dice.get.ts', () => {
  it('本番と同じ応答ヘッダーを返す', async () => {
    const res = await request();
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe(
      'application/json;charset=UTF-8',
    );
    expect(res.headers.get('access-control-allow-origin')).toBe('*');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  it('出目は 1〜6 の整数で、すべての目が出る', async () => {
    const faces = new Set<number>();
    // 1000 回振れば、いずれかの目が一度も出ない確率は無視できる。
    for (let i = 0; i < 1000; i++) {
      const res = await request();
      const { dice: face } = (await res.json()) as { dice: number };
      faces.add(face);
    }
    expect([...faces].sort()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
