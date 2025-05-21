import React from 'react';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <header>
            <Outlet/>
        </header>
    );
};

export default AuthLayout;