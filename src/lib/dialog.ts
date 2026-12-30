// Stable React 19 ref. The native modal makes the background inert, contains
// keyboard navigation and restores focus when the dialog is closed.
export function showDialog(node: HTMLDialogElement | null) {
  if (!node) return
  node.showModal()
  return () => node.close()
}
