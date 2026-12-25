export const isMobileOs = (os: string) => os === 'android' || os === 'ios';

export const pickedFilePath = (path: string) =>
  path.startsWith('file://') ? decodeURIComponent(new URL(path).pathname) : path;
