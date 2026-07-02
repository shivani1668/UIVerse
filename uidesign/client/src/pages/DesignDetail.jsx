import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/config';
import { Heart, Bookmark, Share2, Calendar, User, ChevronLeft } from 'lucide-react';

const DesignDetail = () => {
  const { id } = useParams();
  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDesign = async () => {
      try {
        const res = await api.get(`/designs/${id}`);
        setDesign(res.data.data);
      } catch (error) {
        console.error('Error fetching design:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDesign();
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><span className="loading loading-spinner loading-lg text-primary"></span></div>;
  if (!design) return <div className="text-center py-20">Design not found</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <Link to="/" className="btn btn-ghost btn-sm gap-2 mb-4">
        <ChevronLeft size={18} /> Back to feed
      </Link>

      <div className="bg-base-100 rounded-3xl shadow-xl overflow-hidden">
        {/* Main Image */}
        <div className="bg-base-200 p-4 md:p-12 flex justify-center border-b">
          <img src={design.image} alt={design.title} className="max-w-full h-auto rounded-xl shadow-2xl" />
        </div>

        {/* Content Section */}
        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold mb-2">{design.title}</h1>
                <div className="flex flex-wrap gap-2">
                  <span className="badge badge-primary">{design.category}</span>
                  {design.tags.map(tag => (
                    <span key={tag} className="badge badge-outline">#{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-circle btn-outline hover:btn-primary"><Heart size={20} /></button>
                <button className="btn btn-circle btn-outline hover:btn-secondary"><Bookmark size={20} /></button>
                <button className="btn btn-circle btn-outline"><Share2 size={20} /></button>
              </div>
            </div>

            <p className="text-lg opacity-80 leading-relaxed">
              {design.description}
            </p>

            <div className="divider"></div>

            {/* Comments Placeholder */}
            <div>
              <h3 className="text-xl font-bold mb-4">Comments (0)</h3>
              <div className="flex gap-4">
                <div className="avatar">
                  <div className="w-10 h-10 rounded-full bg-base-200">
                    <User size={20} className="m-auto" />
                  </div>
                </div>
                <div className="flex-grow">
                  <input type="text" placeholder="Add a comment..." className="input input-bordered w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Creator Info */}
          <div className="space-y-8">
            <div className="card bg-base-200 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="avatar">
                  <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    {design.user?.avatar ? <img src={design.user.avatar} /> : <div className="text-2xl flex items-center justify-center h-full font-bold">{design.user?.name?.charAt(0)}</div>}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">{design.user?.name}</h3>
                  <p className="text-sm opacity-50">Creator</p>
                </div>
              </div>
              <p className="text-sm mb-6">{design.user?.bio || "No bio available."}</p>
              <button className="btn btn-primary btn-block">Follow Creator</button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm opacity-70">
                <Calendar size={18} />
                <span>Published on {new Date(design.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignDetail;
