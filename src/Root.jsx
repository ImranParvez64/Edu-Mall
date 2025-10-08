import React from 'react';
import TopHeader from './Components/Shared/TopHeader';
import MainHeader from './Components/Shared/MainHeader';
import Footer from './Components/Shared/Footer';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
           <TopHeader></TopHeader>
           <MainHeader></MainHeader>
           <Outlet></Outlet>
           <Footer></Footer>
        </div>
    );
};

export default Root;