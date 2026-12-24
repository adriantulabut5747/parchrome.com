/** Whether the top left corner, always empty, comes out clear: Safari plays the video with a black box behind a see-through one. */
export function seeThrough(video: HTMLVideoElement) {
  const c = document.createElement('canvas').getContext('2d');
  c?.drawImage(video, 0, 0);
  return !!c && c.getImageData(0, 0, 1, 1).data[3] < 128;
}
