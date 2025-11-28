import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import authService from '../../services/authService';
import AuthCard from '../../components/AuthCard';
import useAuthStore from '../../store/useAuthStore';
import './Register.css';

const Register: React.FC = () => {
  const [document, setDocument] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/todo');
    }
  }, [isAuthenticated]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await authService.register({ document, fullName, email, password });
      toast.success('¡Registro exitoso! Ahora inicia sesión.');
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Crear cuenta"
      subtitle="Regístrate para comenzar"
      footer={
        <>
          ¿Ya tienes cuenta? <Link to="/" className="login-link">Iniciar sesión</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="register-form">
        <div className="form-group">
          <label htmlFor="document" className="form-label">Documento</label>
          <input
            type="text"
            id="document"
            value={document}
            onChange={(e) => setDocument(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fullName" className="form-label">Nombre completo</label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Correo</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <button type="submit" className="register-button" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
    </AuthCard>
  );
};

export default Register;