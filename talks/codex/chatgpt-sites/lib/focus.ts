/**
 * Takes the keyboard focus away from a button that was just clicked.
 *
 * A clicked button keeps the focus, and Space would then press it again instead of moving to
 * the next slide. Call this at the end of a button's click handler.
 */
export function releaseFocus(event: MouseEvent): void {
  if (event.currentTarget instanceof HTMLElement) event.currentTarget.blur()
}
