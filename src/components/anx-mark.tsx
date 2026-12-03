/**
 * Monogram: "Z", drawn on the same 32-unit cell grid the rest of the brand
 * geometry uses. Regenerate the path by editing the glyph matrices, not by
 * hand — every run is a whole number of cells.
 */
export function AnxMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 224 256"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        d="M0 0h224v32h-224zM0 32h224v32h-224zM128 64h96v32h-96zM96 96h96v32h-96zM32 128h96v32h-96zM0 160h96v32h-96zM0 192h224v32h-224zM0 224h224v32h-224z"
      />
    </svg>
  )
}

export function getMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 224 256"><path fill="currentColor" d="M0 0h224v32h-224zM0 32h224v32h-224zM128 64h96v32h-96zM96 96h96v32h-96zM32 128h96v32h-96zM0 160h96v32h-96zM0 192h224v32h-224zM0 224h224v32h-224z"/></svg>`
}
