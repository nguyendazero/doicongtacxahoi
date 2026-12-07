import GallerySection from '../components/GallerySection';
import Footer from '../components/Footer';

/** GalleryPage - Trang riêng cho Thư viện ảnh */
export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <main className="pt-16">
        <GallerySection />
      </main>

      <Footer />
    </div>
  );
}
