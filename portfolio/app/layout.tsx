import Cursor from "./Cursor";
import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Albert Nicholas Chandra — Software Developer",
  description: "Selected software engineering projects by Albert Nicholas Chandra, based in Jakarta."
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}<Cursor/></body></html>;
}

