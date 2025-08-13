// src/pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { getDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';

import InputGroup from '../components/ui/InputGroup';
import ButtonWithIcon from '../components/ui/ButtonWithIcon';
import TextActionLink from '../components/ui/TextActionLink';

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Eğer kullanıcı giriş yapmışsa login sayfasına gelmesine gerek yok
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const userData = userDoc.data();
        if (userData?.role === 'organizer') {
          navigate('/organization/dashboard');
        }
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        throw new Error('Kullanıcı bilgileri bulunamadı.');
      }

      const userData = userDoc.data();
      if (userData.role !== 'organizer') {
        throw new Error('Bu alana yalnızca organizatörler giriş yapabilir.');
      }

      console.log('✅ Giriş başarılı:', user.email);
      navigate('/organization/dashboard');
    } catch (err) {
      console.error('Giriş hatası:', err);
      setErrorMessage(err.message || 'Giriş başarısız oldu.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    console.log('Şifre sıfırlama sayfasına yönlendirilecek');
  };

  const handleRegister = () => {
    console.log('Kayıt sayfasına yönlendirilecek');
  };

  const handleGoogleLogin = () => {
    console.log('Google ile giriş yapılacak');
    // signInWithPopup(...) burada yapılabilir
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black px-4 font-['Poppins']">
      <div className="w-full max-w-md p-8 bg-black border border-gray-800 rounded-xl shadow-lg">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
            <Mail size={32} className="text-white" />
          </div>
        </div>

        {/* Başlık */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white">Organizatör Girişi</h1>
          <p className="text-gray-400 mt-2">Lütfen giriş bilgilerinizi girin</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <InputGroup
            label="E-posta"
            type="email"
            id="email"
            placeholder="ornek@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="relative">
            <InputGroup
              label="Şifre"
              type={showPassword ? 'text' : 'password'}
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[42px] text-gray-400 hover:text-white focus:outline-none"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="flex justify-end">
            <TextActionLink text="Şifreni mi unuttun?" onClick={handleForgotPassword} />
          </div>

          {errorMessage && (
            <div className="text-red-500 text-sm text-center">{errorMessage}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-5 rounded-md font-medium cursor-pointer transition-all duration-200 bg-red-600 text-white hover:bg-red-700 hover:-translate-y-0.5"
          >
            {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 text-gray-400 bg-black">veya şununla devam et</span>
          </div>
        </div>

        <ButtonWithIcon
          variant="secondary"
          onClick={handleGoogleLogin}
          icon={
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          }
        >
          Google ile devam et
        </ButtonWithIcon>

        <div className="mt-8 text-center">
          <TextActionLink
            text="Hesabın yok mu? Kayıt ol"
            onClick={handleRegister}
            className="text-gray-400 hover:text-white"
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
