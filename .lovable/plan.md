

## Fix: Blank Screen — Missing `framer-motion` dependency

The `LoadingScreen.tsx` and `Index.tsx` import `AnimatePresence` and `motion` from `framer-motion`, but this package is not installed in `package.json`.

### Action
- Add `framer-motion` to dependencies in `package.json`.

That's it — one line fix. The app will load normally after this.

