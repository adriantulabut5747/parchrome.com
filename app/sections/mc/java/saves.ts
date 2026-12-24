// Where Minecraft keeps its worlds on each computer.
export const SAVES = { win: '%APPDATA%\\.minecraft\\saves', mac: '~/Library/Application Support/minecraft/saves', linux: '~/.minecraft/saves' };

/** This computer. */
export const guessOs = (): keyof typeof SAVES =>
  /Mac/i.test(navigator.platform || navigator.userAgent) ? 'mac' : /Linux/i.test(navigator.platform) && !/Android/i.test(navigator.userAgent) ? 'linux' : 'win';
