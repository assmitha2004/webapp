import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SEO } from '@/utils/seo';

const ContactPage = () => (
  <>
    <SEO title="Contact" />
    <Navbar />
    <main className="min-h-screen pt-32 section-padding">
      <div className="container-premium text-center">
        <span className="text-xs font-mono uppercase tracking-[0.4em] text-gold-400">
          Coming in Phase 5
        </span>
        <h1 className="text-display font-display mt-6 text-gradient-gold">Contact</h1>
      </div>
    </main>
    <Footer />
  </>
);
export default ContactPage;