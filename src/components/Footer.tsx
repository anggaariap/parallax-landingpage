import React from "react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t pt-8 pb-12">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-600">
        <div>Terhubung: <a href="#" className="underline">anggaariap@gmail.com</a></div>
        <div className="mt-2">© {new Date().getFullYear()} Angga Aria</div>
      </div>
    </footer>
  );
}