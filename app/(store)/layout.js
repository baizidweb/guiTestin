import Footer from "@/components/layout/footer";

export default function StoreLayout({ children }) {
  return (
    <>
      <main className="min-h-[70vh]">{children}</main>
      <Footer />
    </>
  );
}
