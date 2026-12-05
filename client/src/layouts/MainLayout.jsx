import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Snowfall from '../components/Snowfall';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8E7] text-[#0B3D2E] relative">
      <Snowfall count={22} />
      <Navbar />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
