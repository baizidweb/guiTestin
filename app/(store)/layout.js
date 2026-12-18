import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function StoreLayout({ children }) {
  return (
    <>
      <Header />
      <main className="min-h-[70vh]">{children}</main>
      <Footer />
    </>
  );
}
