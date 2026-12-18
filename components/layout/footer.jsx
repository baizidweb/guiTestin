

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-slate-900">
      <div className="py-6">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} GUI Testin. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
