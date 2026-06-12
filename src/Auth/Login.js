import { useContext, useEffect, useState } from "react";
import "./login.css";
import { User } from "../Context/usertContext";
import syrianLogo from '../Assets/mg(2).jpg';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [accept, setAccept] = useState(false);
    const [blocked, setBlocked] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [loginAttempts, setLoginAttempts] = useState(0);
    
    const { login, loading, error, setError } = useContext(User);

    useEffect(() => {
        let timer;
        if (blocked && countdown > 0) {
            timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
        } else if (countdown === 0 && blocked) {
            setBlocked(false);
            setError('');
            setLoginAttempts(0); 
        }
        return () => clearTimeout(timer);
    }, [blocked, countdown, setError]);

    async function handleSubmit(e) {
        e.preventDefault();
        
        if (blocked) return;
        
        setAccept(true);
        
      
        if (password.length < 8) {
            setError('Password must be more than 8 characters');
            return;
        }

     
        setLoginAttempts(prev => prev + 1);
        

        const result = await login(email, password);
        
    
        if (!result.success) {
            if (result.blocked) {
                setBlocked(true);
                setCountdown(result.countdown);
            } else if (loginAttempts >= 9) { 
               
                setBlocked(true);
                setCountdown(30);
                setError('Too many login attempts. Please wait 30 seconds.');
            }
        } else {
    
            setLoginAttempts(0);
        }
    }

   
    const remainingAttempts = 10 - loginAttempts;

    return ( 
        <div>
            <div className="father login">
                <div className="register login">
                    <form onSubmit={handleSubmit} className="login-form">
                            <div className="syrian-logo">
                        <img src={syrianLogo} />
                    </div>
                        <div className="inputBox">
                            <label htmlFor="email">Email:</label>
                            <input
                                id="email"
                                type="text"
                                placeholder="Email..."
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={blocked || loading}
                            />
                        </div>

                        <div className="inputBox">
                            <label htmlFor="password">Password:</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Password..."
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={blocked || loading}
                            />
                        </div>

                        {password.length < 8 && accept && (
                            <p className="error">Password must be more than 8 characters</p>
                        )}

                       
                        {!blocked && loginAttempts > 0 && (
                            <p className="attempts-info">
                                Remaining attempts: {remainingAttempts}
                            </p>
                        )}

                        {error && (
                            <div className="error-message">
                                <p className="error">{error}</p>
                                {blocked && (
                                    <p className="countdown">
                                        Please wait <strong>{countdown}</strong> seconds before trying again.
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="inputBox" style={{ textAlign: "center" }}>
                            <button 
                                id="btn" 
                                type="submit" 
                                disabled={loading || blocked}
                            >
                                {loading ? (
                                    <>
                                        <span className="loading-spinner"></span>
                                        Processing...
                                    </>
                                ) : blocked ? (
                                    `Please wait (${countdown}s)`
                                ) : (
                                    "Login"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}