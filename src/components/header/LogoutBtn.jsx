import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authSlice'
import { Button } from '../index'

const LogoutBtn = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const logoutHandler = async () => {
        setLoading(true);
        try {
            await authService.logout();
            dispatch(logout());
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={logoutHandler}
            loading={loading}
            disabled={loading}
            className="text-secondary-700 hover:text-red-600 hover:bg-red-50"
        >
            {loading ? 'Signing out...' : 'Sign out'}
        </Button>
    )
}

export default LogoutBtn
