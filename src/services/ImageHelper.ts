export class ImageHelper {
  static uriSize(
    uri: string,
    size = 0,
    params: {[x: string]: any} = {},
  ): string {
    if (!uri) return uri;
    if (!uri.startsWith('http')) return decodeURIComponent(uri);
    let output = uri.replace(/\/([^\/]+)$/g, `/${size}.$1`);

    const keys = Object.keys(params) || [];

    return keys.length
      ? output +
      '?' +
      keys
        .map(
          key =>
            encodeURIComponent(key) + '=' + encodeURIComponent(params[key]),
        )
        .join('&')
      : output;
  }
}
