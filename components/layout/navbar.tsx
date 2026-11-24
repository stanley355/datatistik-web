import { ModeToggle } from "../mode-toggle"

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-end px-2 py-1">
      <ModeToggle />
    </nav>
  )
}
