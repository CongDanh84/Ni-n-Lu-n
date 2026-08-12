import { useEffect, useState } from "react"
import  socket  from '../../util/socket.js'
// import axios from "../../util/axios.customize.js"
import { jwtDecode } from "jwt-decode"
import { toast } from "react-toastify" // nếu có, không thì dùng alert tạm
import {handleUserStatus, handleUserAll, handleApproveUser, handleRejectUser} from "../../util/api.js"

const AdminApprovalPage = () => {
    const [users, setUsers] = useState([])
    const [activeTab, setActiveTab] = useState('pending')
    const [loading, setLoading] = useState(false)
    const [stats, setStats] = useState({ pending: 0, active: 0, rejected: 0, total: 0 })

    // Fetch users theo tab
    const fetchUsers = async (status) => {
        setLoading(true)
        try {
            // const res = await axios.get(`/v1/api/admin/users?status=${status}`)
            const res = await handleUserStatus(status)

            if (res.data.EC === 0) {
                setUsers(res.data.data)
            }
        } catch (err) {
            console.error(err)
        }
        setLoading(false)
    }

    // Fetch stats (gọi all rồi đếm)
    const fetchStats = async () => {
        try {
            // const res = await axios.get('/v1/api/admin/users?status=all')
            const res = await handleUserAll();
            if (res.data.EC === 0) {
                const all = res.data.data
                setStats({
                    pending:  all.filter(u => u.status === 'pending').length,
                    active:   all.filter(u => u.status === 'active').length,
                    rejected: all.filter(u => u.status === 'rejected').length,
                    total:    all.length
                })
            }
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchUsers(activeTab)
        fetchStats()
    }, [activeTab])

    // Socket
    useEffect(() => {
        const token = localStorage.getItem('access_token')
        const decoded = jwtDecode(token)
        
        socket.connect()
        socket.emit('join_room', decoded.id)

        socket.on('new_staff_request', (data) => {
            toast.info(`🔔 ${data.message}`) // thông báo realtime
            fetchStats() // cập nhật stat card
            if (activeTab === 'pending') fetchUsers('pending') // refresh list nếu đang ở tab pending
        })

        return () => {
            socket.off('new_staff_request')
            socket.disconnect()
        }
    }, [activeTab]) // activeTab trong dep để fetchUsers dùng đúng tab

    const handleApprove = async (id) => {
        try {
            // const res = await axios.patch(`/v1/api/admin/users/${id}/approve`)
            const res = await handleApproveUser(id);
            if (res.data.EC === 0) {
                fetchUsers(activeTab)
                fetchStats()
            }
        } catch (err) {
            console.error(err)
        }
    }

    const handleReject = async (id) => {
        try {
            // const res = await axios.patch(`/v1/api/admin/users/${id}/reject`)
             const res = await handleRejectUser(id);
            if (res.data.EC === 0) {
                fetchUsers(activeTab)
                fetchStats()
            }
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="container-fluid py-4" style={{ background: '#F5EDE3', minHeight: '100vh' }}>
            <h4 className="fw-bold mb-4" style={{ color: '#3D2314' }}>Duyệt tài khoản nhân viên</h4>

            {/* Stat Cards */}
            <div className="row g-3 mb-4">
                {[
                    { label: 'Chờ duyệt',  value: stats.pending,  color: '#E8834A' },
                    { label: 'Đã duyệt',   value: stats.active,   color: '#27ae60' },
                    { label: 'Từ chối',    value: stats.rejected, color: '#e74c3c' },
                    { label: 'Tổng',       value: stats.total,    color: '#6B3A2A' },
                ].map(s => (
                    <div className="col-6 col-md-3" key={s.label}>
                        <div className="rounded-3 p-3 text-center" style={{ background: '#FDF6EE', border: `2px solid ${s.color}` }}>
                            <div className="fw-bold fs-3" style={{ color: s.color }}>{s.value}</div>
                            <div className="small" style={{ color: '#3D2314' }}>{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Tabs */}
            <div className="d-flex gap-2 mb-3">
                {['pending', 'active', 'rejected'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className="btn btn-sm"
                        style={{
                            background: activeTab === tab ? '#6B3A2A' : '#FDF6EE',
                            color:      activeTab === tab ? '#fff'     : '#6B3A2A',
                            border:     '1px solid #D4956A',
                            borderRadius: '20px'
                        }}
                    >
                        {{ pending: 'Chờ duyệt', active: 'Đã duyệt', rejected: 'Từ chối' }[tab]}
                    </button>
                ))}
            </div>

            {/* User List */}
            {loading ? (
                <div className="text-center py-5" style={{ color: '#6B3A2A' }}>Đang tải...</div>
            ) : users.length === 0 ? (
                <div className="text-center py-5" style={{ color: '#A0522D' }}>Không có tài khoản nào</div>
            ) : (
                <div className="row g-3">
                    {users.map(user => (
                        <div className="col-12 col-md-6 col-lg-4" key={user._id}>
                            <div className="rounded-3 p-3" style={{ background: '#FDF6EE', border: '1px solid #D4956A' }}>
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    {/* Avatar chữ cái đầu */}
                                    <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                        style={{ width: 44, height: 44, background: '#6B3A2A', color: '#fff', fontSize: 18 }}>
                                        {user.fullname?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="fw-semibold" style={{ color: '#3D2314' }}>{user.fullname}</div>
                                        <div className="small" style={{ color: '#A0522D' }}>@{user.username}</div>
                                    </div>
                                </div>
                                <div className="small mb-3" style={{ color: '#6B3A2A' }}>
                                    📧 {user.email}
                                </div>

                                {/* Nút action — chỉ hiện khi pending */}
                                {activeTab === 'pending' && (
                                    <div className="d-flex gap-2">
                                        <button
                                            onClick={() => handleApprove(user._id)}
                                            className="btn btn-sm flex-fill"
                                            style={{ background: '#6B3A2A', color: '#fff', border: 'none' }}
                                        >
                                            ✓ Duyệt
                                        </button>
                                        <button
                                            onClick={() => handleReject(user._id)}
                                            className="btn btn-sm flex-fill"
                                            style={{ background: '#FDF6EE', color: '#e74c3c', border: '1px solid #e74c3c' }}
                                        >
                                            ✕ Từ chối
                                        </button>
                                    </div>
                                )}

                                {/* Badge status cho tab khác */}
                                {activeTab !== 'pending' && (
                                    <span className="badge" style={{
                                        background: activeTab === 'active' ? '#27ae60' : '#e74c3c',
                                        fontSize: 12
                                    }}>
                                        {activeTab === 'active' ? 'Đã duyệt' : 'Từ chối'}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AdminApprovalPage