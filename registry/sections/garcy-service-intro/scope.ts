import { useEffect, type RefObject } from "react";

type Listener = [EventTarget, string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined];
type Listening<T> = Pick<T, Extract<keyof T, "addEventListener" | "removeEventListener">>;

/** Root of the mounted component: the copied engine queries and appends inside it instead of `document`. */
export const scope = { root: null as unknown as HTMLElement };
/** Font stack behind a `--rk-font-*` token at the component root (the copied engine loads and draws with it). */
export function fontFamily(role: "body" | "display" | "mono" | "accent") {
  return getComputedStyle(scope.root).getPropertyValue(`--rk-font-${role}`).trim() || "sans-serif";
}

const added: Listener[] = [];

function tracked<T extends EventTarget>(get: () => T): Listening<T> {
  return {
    addEventListener(type: string, fn: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) {
      const target = get();
      target.addEventListener(type, fn, options);
      added.push([target, type, fn, options]);
    },
    removeEventListener(type: string, fn: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions) {
      get().removeEventListener(type, fn, options);
    },
  } as unknown as Listening<T>;
}

/** `window` / `document` listeners of the copied engine, removed again when the component unmounts. */
export const win = tracked(() => window);
export const doc = tracked(() => document);

const live = new WeakMap<Element, { dispose?: () => void; timer: number }>();
const patched = new WeakSet<Element>();

/** The copied engine queried `document`, which includes the component root itself, so scope queries match the root too. */
function queryIncludingSelf(root: HTMLElement) {
  if (patched.has(root)) return;
  patched.add(root);
  const one = root.querySelector.bind(root), all = root.querySelectorAll.bind(root);
  root.querySelector = ((s: string) => (root.matches(s) ? root : one(s))) as typeof root.querySelector;
  root.querySelectorAll = ((s: string) => (root.matches(s) ? [root, ...all(s)] : [...all(s)])) as unknown as typeof root.querySelectorAll;
}

/** Mount the copied engine once per `data-rk-garcy` root (`host: "parent"` for markup with sibling roots); release it on unmount. */
export function useEngine(ref: RefObject<HTMLElement | null>, mount: (root: HTMLElement) => (() => void) | void, host: "self" | "parent" = "self") {
  useEffect(() => {
    const own = ref.current;
    const root = host === "parent" ? (own?.parentElement ?? own) : own;
    if (!own || !root) return;
    let entry = live.get(own);
    if (entry) window.clearTimeout(entry.timer);
    else {
      queryIncludingSelf(root);
      scope.root = root;
      entry = { dispose: mount(root) ?? undefined, timer: 0 };
      live.set(own, entry);
    }
    const current = entry;
    return () => {
      current.timer = window.setTimeout(() => {
        live.delete(own);
        current.dispose?.();
        added.splice(0).forEach(([target, type, fn, options]) => target.removeEventListener(type, fn, options));
      }, 0);
    };
  }, [ref, host]);
}
