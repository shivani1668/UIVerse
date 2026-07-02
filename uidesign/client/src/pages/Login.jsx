import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(formData);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="max-w-md mx-auto card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold justify-center mb-4">Login to DesignVault</h2>

        {error && (
          <div className="alert alert-error mb-4">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-control w-full">
            <label className="label"><span className="label-text">Email</span></label>
            <input
              type="email"
              className="input input-bordered w-full"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="form-control w-full mt-4">
            <label className="label"><span className="label-text">Password</span></label>
            <input
              type="password"
              className="input input-bordered w-full"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          <div className="form-control mt-6">
            <button className={`btn btn-primary ${loading ? 'loading' : ''}`} type="submit" disabled={loading}>
              Login
            </button>
          </div>
        </form>

        <p className="text-center mt-4">
          Don't have an account? <Link to="/register" className="link link-primary" onClick={clearError}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
