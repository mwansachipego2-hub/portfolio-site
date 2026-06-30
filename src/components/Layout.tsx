import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="container py-8">{children}</main>
      <Footer />
    </>
  );
}

export default Layout;
