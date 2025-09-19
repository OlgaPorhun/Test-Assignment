import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import {
  DashBoard,
  Leads,
  FollowUps,
  Tasks,
  CashBook,
  Sales,
  Vouchers,
  Login,
  Register,
  CreateSale,
  User,
  Request,
  Refunds,
  Employees,
  Clients,
  CreateCashBook,
  ViewCashBook,
  Lead,
  Notifications,
  Ledger,
  AllFollowUps,
  ForgotPassword,
  InputCode,
  ResetPassword,
  Transcript,
} from "./Pages";
import { Navbar, Sidebar } from "./Components";
import { useSelector } from "react-redux";
import LeadRefunds from "./Pages/Leads/Refund/Refund";
import VoucherPage from "./Pages/Vouchers/VoucherPage";
import Home from "./ClientPanel/Home";
import TranscriptPage from "./Pages/Transcript/TranscriptPage";

const App = () => {
  const { loggedUser } = useSelector((state) => state.user);
  const { pathname } = useLocation();
  const [showSidebar, setShowSidebar] = useState(true);

  useEffect(() => {
    const onResize = () => setShowSidebar(window.innerWidth >= 768);
    onResize(); 
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const hideLayout =
    pathname.startsWith("/client") ||
    pathname.includes("download") ||
    pathname.startsWith("/settings");
  return (
    <div className="flex flex-col w-full h-screen bg-[#f6f9fa]">
      {!loggedUser ? (
        <div className="flex justify-center items-center w-full">
          <Routes>
            <Route path="/auth/register" element={<Register />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/forgot_password" element={<ForgotPassword />} />
            <Route path="/auth/newpassword" element={<ResetPassword />} />
            <Route path="/auth/forgot_password/enter_code" element={<InputCode />} />
            <Route path="/auth/change_password" element={<Navigate to="/auth/register" />} />
            <Route path="/" element={<Navigate to="/auth/login" />} />
            <Route path="*" element={<Navigate to="/auth/login" />} />
          </Routes>
        </div>
      ) : loggedUser.role !== "client" ? (
        <div className={`flex h-screen font-primary ${hideLayout ? "hidden" : "visible"}`}>
          <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
          <div className="w-full flex flex-col overflow-y-scroll">
            <Navbar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
            <div className="flex p-[1rem] w-full">
              <Routes>
                <Route path="/" element={<DashBoard />} />
                <Route path="/dashboard" element={<DashBoard />} />
                <Route path="/auth/register" element={<Navigate to="/" />} />
                <Route path="/auth/login" element={<Navigate to="/" />} />
                <Route path="/myLeads" element={<Leads />} />
                <Route path="/leads" element={<Leads />} />
                <Route path="/leads/call-reminders" element={<AllFollowUps />} />
                <Route path="/leads/ledger" element={<Navigate to="/leads" />} />
                <Route path="/leads/ledger/:leadId" element={<Ledger />} />
                <Route path="/leads/:leadId" element={<Lead />} />
                <Route path="/leads/followUps" element={<Navigate to="/leads" />} />
                <Route path="/leads/followUps/:leadId" element={<FollowUps />} />
                <Route path="/leads/refund" element={<Navigate to="/leads" />} />
                <Route path="/leads/refund/:leadId" element={<LeadRefunds />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/users/:userId" element={<User />} />
                <Route path="/authorization/request" element={<Request />} />
                <Route path="/authorization/refund" element={<Refunds />} />
                <Route path="/cashbook" element={<CashBook />} />
                <Route path="/cashbook/create" element={<CreateCashBook />} />
                <Route path="/view/cashbook" element={<ViewCashBook />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/sales/create" element={<CreateSale />} />
                <Route path="/transcript" element={<Transcript />} />
                <Route path="/voucher" element={<Vouchers showSidebar={showSidebar} />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/client" element={<Home />} />
              </Routes>
            </div>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      )}
      <Routes>
        <Route path="/download/transcript" element={<TranscriptPage />} />
        <Route path="/download/voucher" element={<VoucherPage />} />
      </Routes>
    </div>
  );
};

export default App;