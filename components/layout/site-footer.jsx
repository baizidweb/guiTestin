import Container from "@/components/ui/container";

export default function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <Container className="py-6">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} GUI Testin. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
