import { useState } from "react"
import "./RegisterForm.css"
import { Link, useNavigate } from "react-router-dom"
import { createUserApi } from "../../util/api"

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
        role: "customer",
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [fieldErrors, setFieldErrors] = useState({email: "", username: ""})
    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        setError("")
        if(fieldErrors[name]){
            setFieldErrors((prev) => ({...prev, [name] : ""}))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.fullname || !formData.email || !formData.username || !formData.password || !formData.confirmPassword) {
            setError("Vui lòng nhập đầy đủ thông tin.")
            return
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Mật khẩu xác nhận không khớp.")
            return
        }
        if (formData.password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự.")
            return
        }
        setLoading(true)
        try {
            // TODO: gọi API
            // const res = await axios.post("/api/auth/register", formData)
            // navigate("/login")
            
            console.log("Register:", formData)
            const res = await createUserApi(formData);
            if (!res) {
                setError("Tạo tài khoản thất bại. Vui lòng thử lại.")
                return
            }

            if (res.data.EC === 1) {
                setFieldErrors(prev => ({ ...prev, email: res.data.EM }))
            } else if (res.data.EC === 2) {
                setFieldErrors(prev => ({ ...prev, username: res.data.EM }))
            } else if (res.data.EC === 0) {
                if (formData.role === 'staff') {
                    console.log('res register:', res.data)
                    localStorage.setItem('pending_user_id',res.data.data.id)
                    navigate('/pending')
                } else {
                    navigate('/')
                }
            }
        } catch (err) {
            setError("Tạo tài khoản thất bại. Vui lòng thử lại.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-wrapper">
            <div className="login-card register-card">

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
                    <div className="mobile-header d-md-none">
                        <p className="mobile-brand">Ên Coffee</p>
                        <p className="mobile-slogan">Yên bình một chút</p>
                    </div>

                    <h5 className="form-title">Tạo tài khoản</h5>
                    <p className="form-subtitle">Tạo tài khoản để sử dụng dịch vụ</p>

                    <form onSubmit={handleSubmit} noValidate>

                        <div className="field-group">
                            <label className="field-label" htmlFor="fullName">Họ và tên</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </span>
                                <input id="fullname" name="fullname" type="text" className="field-input" placeholder="Fullname" value={formData.fullname} onChange={handleChange} autoComplete="name" />
                            </div>
                        </div>

                        <div className="field-group">
                            <label className="field-label" htmlFor="email">Email</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </span>
                                <input id="email" name="email" type="email" className={`field-input ${fieldErrors.email ? "input-error" : ""}`} placeholder="example@gmail.com" value={formData.email} onChange={handleChange} autoComplete="email" />
                            </div>
                            {fieldErrors.email && (<p className="field-hint error">{fieldErrors.email}</p>)}
                        </div>

                        <div className="field-group">
                            <label className="field-label" htmlFor="username">Tên đăng nhập</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <circle cx="12" cy="10" r="3" />
                                        <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
                                    </svg>
                                </span>
                                <input id="username" name="username" type="text" className={`field-input ${fieldErrors.username ? "input-error" : ""}`} placeholder="username" value={formData.username} onChange={handleChange} autoComplete="username" />
                            </div>
                            {fieldErrors.username && (<p className="field-hint error">{fieldErrors.username}</p>)}
                        </div>

                        <div className="field-group">
                            <label className="field-label" htmlFor="role">Vai trò</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </span>
                                <select id="role" name="role" className="field-input field-select" value={formData.role} onChange={handleChange}>
                                    <option value="staff">Nhân viên</option>
                                    <option value="customer">Khách hàng</option>
                                </select>
                            </div>
                        </div>

                        <div className="field-group">
                            <label className="field-label" htmlFor="password">Mật khẩu</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                </span>
                                <input id="password" name="password" type={showPassword ? "text" : "password"} className="field-input" placeholder="Ít nhất 6 ký tự" value={formData.password} onChange={handleChange} autoComplete="new-password" />
                                <button type="button" className="toggle-password" onClick={() => setShowPassword(v => !v)} aria-label="Toggle mật khẩu">
                                    {showPassword
                                        ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                                        : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                                    }
                                </button>
                            </div>
                        </div>

                        <div className="field-group">
                            <label className="field-label" htmlFor="confirmPassword">Xác nhận mật khẩu</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                </span>
                                <input
                                    id="confirmPassword" name="confirmPassword"
                                    type={showConfirm ? "text" : "password"}
                                    className={`field-input ${formData.confirmPassword && formData.password !== formData.confirmPassword ? "input-error" : ""} ${formData.confirmPassword && formData.password === formData.confirmPassword ? "input-success" : ""}`}
                                    placeholder="Nhập lại mật khẩu"
                                    value={formData.confirmPassword} onChange={handleChange} autoComplete="new-password"
                                />
                                <button type="button" className="toggle-password" onClick={() => setShowConfirm(v => !v)} aria-label="Toggle xác nhận">
                                    {showConfirm
                                        ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                                        : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                                    }
                                </button>
                            </div>
                            {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                                <p className="field-hint error">Mật khẩu không khớp</p>
                            )}
                            {formData.confirmPassword && formData.password === formData.confirmPassword && (
                                <p className="field-hint success">Mật khẩu khớp</p>
                            )}
                        </div>

                        {error && (
                            <div className="error-msg">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                                {error}
                            </div>
                        )}

                        <button type="submit" className="btn-login" disabled={loading}>
                            {loading ? <span className="spinner"></span> : "Tạo tài khoản"}
                        </button>
                    </form>

                    <p className="contact-admin">
                        Đã có tài khoản?{" "}
                        <Link to='/login' className="admin-link">Đăng nhập</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default RegisterForm