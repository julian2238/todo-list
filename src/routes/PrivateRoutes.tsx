import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuthStore from '../store/useAuthStore';

const PrivateRoutes = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = useAuthStore();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }
    return children;
};

export default PrivateRoutes;
