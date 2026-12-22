import { randomInt } from 'node:crypto';
import { defineEventHandler, setResponseHeaders } from 'h3';

// ローカル確認用。本番の /v1/dice は別リポジトリの AWS Lambda が応答するため、
// ここを変えても本番は変わらない。応答ヘッダーは本番に揃える。
export default defineEventHandler((event) => {
  setResponseHeaders(event, {
    'Content-Type': 'application/json;charset=UTF-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
  });
  return {
    dice: randomInt(1, 7),
  };
});
