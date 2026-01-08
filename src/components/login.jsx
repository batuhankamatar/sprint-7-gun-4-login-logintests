import { useState } from 'react'
import Success from './success'

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [terms, setTerms] = useState(false);

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const validateEmail = (inputEmail) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(inputEmail)) {
            setEmailError("Lütfen geçerli bir e-mail adresi girin.")
        } else {
            setEmailError("");
        }
    }

    const validatePassword = (inputPass) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;

        if (!passwordRegex.test(inputPass)) {
            setPasswordError("Lütfen güçlü bir şifre girin.")
        } else {
            setPasswordError("");
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoggedIn(true);
    }

    return (
        <>
            {isLoggedIn ? (
                <Success />
            ) : (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">E-mail</label>
                        <input 
                            type="email" 
                            name="formEmail" 
                            id="email" 
                            value = {email} 
                            onChange = {(e) => {
                                const value = e.target.value;
                                setEmail(value);
                                validateEmail(value);
                            }}
                        />
                        {emailError && <p style = {{color: 'red'}}>{emailError}</p>}
                    </div>
                    <div>
                        <label htmlFor="password">Şifre</label>
                        <input 
                            type="password" 
                            name="formPassword" 
                            id="password" 
                            value = {password} 
                            onChange = {(e) => { 
                                const value = e.target.value;
                                setPassword(value);
                                validatePassword(value);
                            }}
                        />
                        <small style={{display: 'block', color: 'gray'}}>
                            En az 8 karakter, bir büyük, bir küçük harf ve bir rakam kullanın.
                        </small>
                        {passwordError && <p style={{color: 'red'}}>{passwordError}</p>}
                    </div>
                    <div>
                        <input 
                            type="checkbox" 
                            id="terms" 
                            checked = {terms}    
                            onChange = {(e) => setTerms(e.target.checked)}
                        />
                        <label htmlFor="terms">Okudum, anladım.</label>
                    </div>

                    <button 
                        type="submit"
                        disabled = {emailError !== "" || passwordError !== "" || terms === false || email === "" || password === ""}
                    >
                        Giriş yap
                    </button>
                </form>
            )}
        </>
    )
}

export default Login