import axios from 'axios';
import AxiosMockAdapter from 'axios-mock-adapter';
import debug from './env';

const mockAdapter = new AxiosMockAdapter(axios, {
  delayResponse: 600,
});

export const registerMock = (
  url: RegExp,
  handler: (params: { url: string; type: string; body: string }) => unknown,
) => {
  mockAdapter.onAny(url).reply((config) => [
    200,
    handler({
      url: config.url || '',
      type: config.method?.toUpperCase() || 'GET',
      body:
        typeof config.data === 'string'
          ? config.data
          : JSON.stringify(config.data ?? ''),
    }),
  ]);
};

export default ({ mock, setup }: { mock?: boolean; setup: () => void }) => {
  if (mock !== false && debug) setup();
};

export const successResponseWrap = (data: unknown) => {
  return {
    data,
    status: 'ok',
    msg: '请求成功',
    code: 20000,
  };
};

export const failResponseWrap = (data: unknown, msg: string, code = 50000) => {
  return {
    data,
    status: 'fail',
    msg,
    code,
  };
};
