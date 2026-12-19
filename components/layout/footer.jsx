import BackToTop from "@/components/layout/back-to-top";

export default function Footer() {
  return (
    <>
      <footer className="border-t border-neutral-200 bg-indigo-600">
        <div className="container mx-auto px-4 py-6">
          <p className="text-sm text-white">
            © {new Date().getFullYear()} GUI Testin. All rights reserved.f
          </p>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
