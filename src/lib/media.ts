export function isVideoMedia(src: string) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?(#.*)?$/i.test(src) || src.startsWith("data:video/");
}
