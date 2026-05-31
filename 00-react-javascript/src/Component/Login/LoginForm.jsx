
import { useState } from "react"
import "./LoginForm.css"
import { Link, useNavigate } from "react-router-dom"
import { handleLogin } from "../../util/api"

const LoginForm = () => {
    const [formData, setFormData] = useState({
        identifier: "",
        password: "",
        remember: false,
    })
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }))
        setError("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.identifier || !formData.password) {
            setError("Vui lòng nhập đầy đủ thông tin.")
            return
        }
        setLoading(true)
        try {
            // TODO: gọi API axios ở đây
            // const res = await axios.post("/api/auth/login", formData)
            // navigate("/dashboard")
            console.log("Submit:", formData)
            const res = await handleLogin(formData);
            if(res && res.data.EC===0){
                localStorage.setItem("access_token", res.data.access_token);
                const role = res.data.user.role
                if(role==='admin') navigate('/admin/approval')
                else if (role === 'staff') navigate('/staff/dashboard')
                else navigate('/')
            }   else if (res && res.data.EC === 1) {
                    setError("Tài khoản không tồn tại.")
                } else if (res && res.data.EC === 2) {
                    setError("Sai mật khẩu.")
                } else if (res && res.data.EC === 3) {
                    console.log('res login:', res.data)
                    localStorage.setItem('pending_user_id',res.data.user.id)
                    navigate('/pending')
                } else if (res && res.data.EC === 4) {
                    setError("Tài khoản đã bị từ chối.")
                }
        } catch (err) {
            setError("Tên đăng nhập hoặc mật khẩu không đúng.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-wrapper">
            <div className="login-card">

                {/* Banner trái */}
                <div className="login-banner d-none d-md-flex">
                    <div className="banner-inner">
                        <div className="brand-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FDF6EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
                                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                                <line x1="6" y1="2" x2="6" y2="4" />
                                <line x1="10" y1="2" x2="10" y2="4" />
                                <line x1="14" y1="2" x2="14" y2="4" />
                            </svg>
                        </div>
                        <h2 className="brand-name">Ên Coffee</h2>
                        <p className="brand-slogan">Yên bình một chút</p>
                        <div className="banner-dots">
                            <span className="dot dot--active"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    </div>
                </div>

                {/* Form phải */}
                <div className="login-form-side">
                    {/* Header nhỏ chỉ hiện trên mobile */}
                    <div className="mobile-header d-md-none">
                        <p className="mobile-brand">Ên Coffee</p>
                        <p className="mobile-slogan">Yên bình một chút</p>
                    </div>

                    <h5 className="form-title">Đăng nhập</h5>
                    <p className="form-subtitle">Vui lòng nhập tài khoản của bạn</p>

                    <form onSubmit={handleSubmit} noValidate>
                        {/* Identifier */}
                        <div className="field-group">
                            <label className="field-label" htmlFor="identifier">
                                Tên đăng nhập / Email
                            </label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </span>
                                <input
                                    id="identifier"
                                    name="identifier"
                                    type="text"
                                    className="field-input"
                                    placeholder="Nhập email hoặc username"
                                    value={formData.identifier}
                                    onChange={handleChange}
                                    autoComplete="username"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="field-group">
                            <label className="field-label" htmlFor="password">
                                Mật khẩu
                            </label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                </span>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    className="field-input"
                                    placeholder="Nhập mật khẩu"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="toggle-password"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                                >
                                    {showPassword ? (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember + Forgot */}
                        <div className="form-extras">
                            <label className="remember-label">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={formData.remember}
                                    onChange={handleChange}
                                    className="remember-checkbox"
                                />
                                <span>Ghi nhớ đăng nhập</span>
                            </label>
                            <a href="#" className="forgot-link">Quên mật khẩu?</a>
                        </div>

                        {/* Error message */}
                        {error && (
                            <div className="error-msg">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn-login"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="spinner"></span>
                            ) : (
                                "Đăng nhập"
                            )}
                        </button>
                    </form>

                    <p className="contact-admin">
                        Chưa có tài khoản?{" "}
                        <Link to="/register" className="admin-link">Tạo tài khoản</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LoginForm
