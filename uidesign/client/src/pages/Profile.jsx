import { useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';
import api from '../api/config';
import DesignCard from '../components/DesignCard';
import { AnimatePresence } from 'framer-motion';

const Profile = () => {
  const { user } = useAuthStore();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDesigns = async () => {
      if (!user) return;
      try {
        const res = await api.get(`/designs?user=${user.id}`);
        setDesigns(res.data.data);
      } catch (error) {
        console.error('Error fetching user designs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDesigns();
  }, [user]);

  if (!user) return <div className="text-center py-20 text-xl">Please login to view your profile.</div>;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Profile Header */}
      <div className="flex flex-col items-center mb-12 py-10 bg-base-100 rounded-3xl shadow-sm">
        <div className="avatar mb-6">
          <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            {user.avatar ? <img src={user.avatar} /> : <div className="text-4xl flex items-center justify-center h-full font-bold">{user.name.charAt(0)}</div>}
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
        <p className="opacity-60 mb-6">{user.bio || "UI/UX Designer & Developer"}</p>

        <div className="flex gap-4">
          <button className="btn btn-outline btn-sm">Edit Profile</button>
          <button className="btn btn-primary btn-sm">Share Portfolio</button>
        </div>
      </div>

      <div className="divider text-xl font-bold">My Designs</div>

      {loading ? (
        <div className="flex justify-center py-20"><span className="loading loading-spinner loading-lg text-primary"></span></div>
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
          <h3 className="text-xl font-semibold opacity-50">You haven't uploaded any designs yet.</h3>
        </div>
      )}
    </div>
  );
};

export default Profile;
