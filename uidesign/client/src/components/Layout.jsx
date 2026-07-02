import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-base-200 flex flex-col w-full">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="footer footer-center p-4 bg-base-100 text-base-content border-t">
        <aside>
          <p>Copyright © 2026 - DesignVault</p>
        </aside>
      </footer>
    </div>
  );
};

export default Layout;
