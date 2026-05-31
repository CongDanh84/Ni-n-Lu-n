import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
// import { checkStatus } from "../../util/api"
import "./Pending.css"
import socket from '../../util/socket.js'
// import { jwtDecode } from "jwt-decode"
const PendingPage = () => {
    const [approved, setApproved] = useState(false)
    const [rejected, setRejected] = useState(false)
    const [countdown, setCountdown] = useState(3)
    const navigate = useNavigate()

    useEffect(() => {
        const userID = localStorage.getItem('pending_user_id')
        // const token = localStorage.getItem("access_token")
        
        // if (!token) {
        //     navigate('/login')
        //     return
        // }
        // const decoded = jwtDecode(token)
       
        if(!userID){
            navigate('/login')
            return
        }
      socket.connect(); 

      socket.on('connect', () => {
        console.log('connected, socket id:', socket.id)
        socket.emit('join_room', userID)
      })
        console.log('socket id:', socket.id)
        console.log('emitting join_room with:', userID)

        socket.on('account_approved', () => {
            setApproved(true);
        })

        socket.on('account_rejected', () => {
            setRejected(true)
        })



        return () => {
            socket.off('connect')
            socket.off('account_approved');
            socket.off('account_rejected')
            socket.disconnect();
            localStorage.removeItem("pending_user_id")
        } 
    }, [])

    // Đếm ngược 3 giây rồi tự navigate khi approved
    useEffect(() => {
        if (!approved && !rejected) return

        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timer)
                    navigate('/login')
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [approved, rejected])

    // ===== UI KHI ĐÃ ĐƯỢC DUYỆT =====
    if (approved) {
        return (
            <div className="pending-wrapper">
                <div className="pending-card">
                    <div className="pending-icon-wrap approved-icon">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#27ae60" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    </div>

                    <h2 className="pending-title approved-title">Tài khoản đã được phê duyệt!</h2>
                    <p className="pending-desc">
                        Chào mừng bạn đến với <strong>Ên Coffee</strong>.<br />
                        Tự động chuyển về trang đăng nhập sau <strong>{countdown}</strong> giây...
                    </p>

                    <div className="countdown-bar-wrap">
                        <div
                            className="countdown-bar"
                            style={{ animationDuration: '3s' }}
                        ></div>
                    </div>

                    <div className="pending-actions">
                        <Link to="/login" className="btn-back-login btn-approved">
                            Đăng nhập ngay
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    // ===== UI KHI BỊ TỪ CHỐI =====
    if (rejected) {
        return (
            <div className="pending-wrapper">
                <div className="pending-card">
                    <div className="pending-icon-wrap" style={{background: '#fdecea'}}>
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="15" y1="9" x2="9" y2="15" />
                            <line x1="9" y1="9" x2="15" y2="15" />
                        </svg>
                    </div>
                    <h2 className="pending-title" style={{color: '#e74c3c'}}>Tài khoản bị từ chối</h2>
                    <p className="pending-desc">
                        Rất tiếc, tài khoản của bạn không được phê duyệt.<br />
                        Vui lòng liên hệ <strong>Admin</strong> để biết thêm chi tiết.
                    </p>
                    <div className="pending-actions">
                        <Link to="/login" className="btn-back-login">
                            Quay về đăng nhập
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    // ===== UI KHI ĐANG CHỜ =====
    return (
        <div className="pending-wrapper">
            <div className="pending-card">

                <div className="pending-icon-wrap">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                    </svg>
                </div>

                <h2 className="pending-title">Đang chờ phê duyệt</h2>
                <p className="pending-desc">
                    Tài khoản nhân viên của bạn đã được tạo thành công.<br />
                    Vui lòng chờ <strong>Admin</strong> xét duyệt trước khi đăng nhập.
                </p>

                <div className="pending-steps">
                    <div className="step step--done">
                        <div className="step-dot">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </div>
                        <span>Tạo tài khoản</span>
                    </div>
                    <div className="step-line"></div>
                    <div className="step step--active">
                        <div className="step-dot">
                            <span className="step-pulse"></span>
                        </div>
                        <span>Chờ phê duyệt</span>
                    </div>
                    <div className="step-line step-line--inactive"></div>
                    <div className="step step--inactive">
                        <div className="step-dot"></div>
                        <span>Bắt đầu làm việc</span>
                    </div>
                </div>

                <div className="pending-note">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    Trang này tự động cập nhật mỗi 10 giây. Bạn sẽ được thông báo ngay khi tài khoản được duyệt.
                </div>

                <div className="pending-actions">
                    <Link to="/login" className="btn-back-login">
                        Quay về đăng nhập
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default PendingPage