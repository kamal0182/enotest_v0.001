import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import './LoginPage.css';

interface LoginPageProps {
  onLogin: (credentials: { email: string; password: string }) => Promise<void>;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    try {
      setError('');
      setIsSubmitting(true);
      await onLogin({ email: email.trim(), password });
    } catch (loginError) {
      const message = loginError instanceof Error ? loginError.message : 'Unable to login.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-login-page">
      <div className="auth-top-accent" />

      <div className="auth-login-wrapper">
        <div className="auth-login-card">
          <div className="auth-login-header">
            <div className="auth-login-logo">
              <img src="/image_enosis.png" alt="Enosis Group Logo" className="auth-login-logo-image" />
            </div>
            <h1 className="auth-login-title">Connexion</h1>
            <p className="auth-login-subtitle">Connectez-vous a votre espace de travail</p>
          </div>

          {error && (
            <p className="auth-alert">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="auth-login-form">
            <label className="auth-form-group">
              <span className="auth-form-label">Adresse email</span>
              <div className="auth-input-wrap">
                <Mail className="auth-input-icon" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="auth-form-control"
                  placeholder="p.nom@enosis.ma"
                  autoComplete="email"
                />
              </div>
            </label>

            <label className="auth-form-group">
              <span className="auth-form-label">Mot de passe</span>
              <div className="auth-input-wrap">
                <Lock className="auth-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="auth-form-control auth-form-control-with-toggle"
                  placeholder="********"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="auth-toggle-password"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="auth-login-button"
            >
              {isSubmitting ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <p className="auth-support-text">
            Probleme de connexion ? <a href="mailto:support@enosis.ma">Contacter le support</a>
          </p>
        </div>
      </div>
    </div>
  );
};
