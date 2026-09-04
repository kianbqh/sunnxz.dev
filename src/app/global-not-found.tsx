import { NotFoundContent } from "@/components/NotFoundContent";

import "./globals.css";

// Next.js supplies the noindex directive. Title and description belong to the
// locale-aware content component so a late metadata stream cannot reset them.

export default function GlobalNotFound() {
  return (
    <html lang="zh-CN" className="theme-dark">
      <body>
        <NotFoundContent />
      </body>
    </html>
  );
}
