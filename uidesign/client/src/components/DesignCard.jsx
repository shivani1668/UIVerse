import { motion } from 'framer-motion';
import { Heart, Bookmark, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const DesignCard = ({ design }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="break-inside-avoid mb-6"
    >
      <div className="card bg-base-100 shadow-md group relative overflow-hidden">
        <figure className="relative">
          <img src={design.image} alt={design.title} className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105" />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
            <div className="flex justify-end gap-2">
              <button className="btn btn-circle btn-sm bg-white hover:bg-white text-black border-none">
                <Bookmark size={18} />
              </button>
              <button className="btn btn-circle btn-sm bg-white hover:bg-white text-black border-none">
                <Heart size={18} />
              </button>
            </div>

            <div className="flex justify-between items-center text-white">
              <span className="font-semibold truncate mr-2">{design.title}</span>
              <Link to={`/design/${design._id}`} className="btn btn-circle btn-sm btn-primary">
                <ExternalLink size={18} />
              </Link>
            </div>
          </div>
        </figure>

        <div className="p-3 flex items-center justify-between bg-base-100">
          <div className="flex items-center gap-2">
            <div className="avatar">
              <div className="w-6 rounded-full bg-base-200">
                {design.user?.avatar ? <img src={design.user.avatar} /> : <div className="text-[10px] flex items-center justify-center h-full font-bold">{design.user?.name?.charAt(0)}</div>}
              </div>
            </div>
            <span className="text-sm font-medium">{design.user?.name}</span>
          </div>
          <div className="badge badge-outline badge-sm">{design.category}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default DesignCard;
