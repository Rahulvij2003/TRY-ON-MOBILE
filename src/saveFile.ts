import { PermissionsAndroid, Platform, Share, ToastAndroid } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'video/quicktime': 'mov',
};

/** The file's type: from the server, or from the name when the server does not say. */
export function mimeFor(type: string, name: string): string {
  const mime = type.split(';')[0].trim().toLowerCase();
  if (mime && mime !== 'application/octet-stream') return mime;
  const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1].toLowerCase();
  return Object.keys(EXTENSIONS).find((m) => EXTENSIONS[m] === ext) || 'application/octet-stream';
}

/** A safe, unique file name with the right extension, e.g. try-karo-1766780000000.mp4 */
export function fileName(name: string, mime: string): string {
  const base = name.replace(/\.[a-z0-9]+$/i, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '');
  const ext = EXTENSIONS[mime] || /\.([a-z0-9]+)$/i.exec(name)?.[1] || 'bin';
  return `${base || 'try-karo'}-${Date.now()}.${ext}`;
}

type Source = { url: string; name: string } | { data: string; mime: string; name: string };

/**
 * Save a photo or video on the phone. Android: Pictures or Movies, in a "Try Karo" folder.
 * iOS: the share sheet, with Save Image / Save Video, WhatsApp and so on.
 */
export async function saveFile(source: Source): Promise<void> {
  const { fs, config, media } = ReactNativeBlobUtil;
  const temp = `${fs.dirs.CacheDir}/download-${Date.now()}`;
  let file = temp;
  try {
    let mime: string;
    let original = source.name;
    if ('url' in source) {
      if (Platform.OS === 'android') ToastAndroid.show('Downloading…', ToastAndroid.SHORT);
      const res = await config({ path: temp }).fetch('GET', source.url);
      const { status, headers } = res.info();
      if (status < 200 || status > 299) throw new Error(`HTTP ${status}`);
      original = original || source.url.split(/[?#]/)[0].split('/').pop() || '';
      const type = Object.keys(headers).find((h) => h.toLowerCase() === 'content-type');
      mime = mimeFor(type ? String(headers[type]) : '', source.url.split(/[?#]/)[0]);
    } else {
      mime = mimeFor(source.mime, source.name);
      await fs.writeFile(temp, source.data, 'base64');
    }
    // Media addresses are long random codes: name the file after the app instead.
    const name = fileName('url' in source && !source.name ? 'try-karo' : original, mime);

    if (Platform.OS === 'ios') {
      file = `${fs.dirs.CacheDir}/${name}`;
      await fs.mv(temp, file);
      await Share.share({ url: `file://${file}` });
      return;
    }
    if (Number(Platform.Version) < 29) {
      const answer = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
      if (answer !== PermissionsAndroid.RESULTS.GRANTED) throw new Error('Storage permission is needed.');
    }
    const kind = mime.startsWith('video/') ? 'Video' : mime.startsWith('image/') ? 'Image' : 'Download';
    await media.copyToMediaStore({ name, parentFolder: 'Try Karo', mime }, kind, temp);
    ToastAndroid.show(kind === 'Download' ? 'Saved to Downloads' : 'Saved to your gallery', ToastAndroid.LONG);
  } finally {
    await fs.unlink(file).catch(() => {});
  }
}
