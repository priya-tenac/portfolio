export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Simple linear-interpolation easing helper used for count-up animations. */
export function easeOutQuad(t: number) {
  return t * (2 - t);
}
