import { Menu, X } from "lucide-react";
import Button from "./Button";
import { useState } from "react";

const Navbar = () => {
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#project", label: "Project" },
    { href: "#experience", label: "Experience" },
  ];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 bg-transparent py-5">
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary"
        >
          Jeremy Ang<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-2 flex items-center">
            {navLinks.map((navLink, index) => (
              <a
                href={navLink.href}
                key={index}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
              >
                {navLink.label}
              </a>
            ))}
          </div>
        </div>
        <div className="hidden md:block">
          <Button size="sm">Contact Me</Button>
        </div>
        {/* Mobile Button  */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col  gap-4">
            {navLinks.map((navLink, index) => (
              <a
                href={navLink.href}
                key={index}
                className="text-lg text-muted-foreground hover:text-foreground py-2"
              >
                {navLink.label}
              </a>
            ))}
            <Button>Contact Me</Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
