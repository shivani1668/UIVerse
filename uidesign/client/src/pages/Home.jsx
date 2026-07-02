import { useEffect } from 'react';
import useDesignStore from '../store/designStore';
import DesignCard from '../components/DesignCard';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  'All',
  'Landing Page',
  'Dashboard',
  'Mobile App',
  'E-commerce',
  'Login/Signup',
  'Cards',
  'Nav/Sidebar',
];

const Home = () => {
  const { designs, loading, fetchDesigns } = useDesignStore();

  useEffect(() => {
    fetchDesigns({}, true);
  }, []);

  const handleCategoryClick = (category) => {
    const params = category === 'All' ? {} : { category };
    fetchDesigns(params, true);
  };

  return (
    <div>
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className="btn btn-ghost btn-sm rounded-full border border-base-300 hover:btn-primary"
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && designs.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 w-full">
          <AnimatePresence>
            {designs.map((design) => (
              <DesignCard key={design._id} design={design} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {designs.length === 0 && !loading && (
        <div className="text-center py-20">
          <h3 className="text-xl font-semibold opacity-50">No designs found. Be the first to upload!</h3>
        </div>
      )}
    </div>
  );
};

export default Home;
