import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { Search, Upload, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuthStore();

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-8 sticky top-0 z-50">
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold text-primary">DesignVault</Link>
      </div>
      <div className="flex-none gap-4">
        <div className="form-control hidden md:block">
          <div className="relative">
            <input type="text" placeholder="Search designs..." className="input input-bordered w-24 md:w-64 pl-10" />
            <Search className="absolute left-3 top-3 w-4 h-4 text-base-content/50" />
          </div>
        </div>

        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <Link to="/upload" className="btn btn-primary btn-sm md:btn-md gap-2">
              <Upload size={18} />
              <span className="hidden md:inline">Upload</span>
            </Link>
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full bg-base-200 flex items-center justify-center">
                  {user?.avatar ? <img src={user.avatar} alt={user.name} /> : <User />}
                </div>
              </div>
              <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
                <li><Link to="/profile">Profile</Link></li>
                <li><Link to="/collections">My Collections</Link></li>
                <li><a onClick={logout}>Logout</a></li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
