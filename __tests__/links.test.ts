import { PAGE_SCRIPT, parseMessage } from '../src/bridge';
import { isExternal, isSameSite, originOf } from '../src/links';
import { fileName, mimeFor } from '../src/saveFile';

jest.mock('react-native-blob-util', () => ({}));

test('only the website itself stays in the app', () => {
  const site = 'https://app.trykaro.com';
  expect(isSameSite('https://app.trykaro.com/kiosk?x=1', site)).toBe(true);
  expect(isSameSite('https://APP.trykaro.com:443/me', site)).toBe(true);
  expect(isSameSite('https://app.trykaro.com.evil.com/', site)).toBe(false);
  expect(isSameSite('https://app.trykaro.com@evil.com/', site)).toBe(false);
  expect(isSameSite('http://app.trykaro.com/', site)).toBe(false);
  expect(isSameSite('https://wa.me/91?text=hi', site)).toBe(false);
  expect(originOf('http://localhost:5173/me')).toBe('http://localhost:5173');
});

test('links to other apps', () => {
  expect(isExternal('https://wa.me/91')).toBe(true);
  expect(isExternal('tel:+91')).toBe(true);
  // eslint-disable-next-line no-script-url
  expect(isExternal('javascript:alert(1)')).toBe(false);
  expect(isExternal('intent://x')).toBe(false);
  expect(isExternal('file:///etc/hosts')).toBe(false);
});

test('messages from the page are checked', () => {
  expect(parseMessage('{"type":"fullscreen","on":true}')).toEqual({ type: 'fullscreen', on: true });
  expect(parseMessage('{"type":"download","url":"https://a/b.mp4","name":""}')).toBeTruthy();
  expect(parseMessage('{"type":"download"}')).toBeNull();
  expect(parseMessage('null')).toBeNull();
  expect(parseMessage('not json')).toBeNull();
});

test('saved file names', () => {
  expect(mimeFor('video/mp4; codecs=avc1', 'x')).toBe('video/mp4');
  expect(mimeFor('application/octet-stream', 'a.webm')).toBe('video/webm');
  expect(fileName('try-karo.jpg', 'image/jpeg')).toMatch(/^try-karo-\d+\.jpg$/);
  expect(fileName('../../x y.mp4', 'video/mp4')).toMatch(/^x-y-\d+\.mp4$/);
});

test('the page script is valid JavaScript', () => {
  // eslint-disable-next-line no-new-func
  expect(() => new Function(PAGE_SCRIPT)).not.toThrow();
  expect(PAGE_SCRIPT).toContain("replace(/\\/+$/, '')");
});
