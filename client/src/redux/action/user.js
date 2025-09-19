import toast from "react-hot-toast";
import * as api from "../api";
import {
  start,
  end,
  error,
  registerReducer,
  loginReducer,
  logoutReducer,
  getUserReducer,
  getClientsReducer,
  getUsersReducer,
  getEmployeesReducer,
  createClientReducer,
  createEmployeeReducer,
  updateUserReducer,
  deleteUserReducer,
} from "../reducer/user";
import Cookies from "js-cookie";

export const register = (userData, navigate) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.register(userData);
    dispatch(registerReducer(data.result));
    navigate("/auth/login");
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const login = (userData, navigate) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.login(userData);
    const { token, ...result } = data.result || {};
    Cookies.set("crm_profile", JSON.stringify(data.result));
    dispatch(loginReducer(result));
    navigate("/");
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const changePassword = (passwordData, navigate) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.changePassword(passwordData);
    if (data?.result) dispatch(loginReducer(data.result));
    if (navigate) navigate("/");
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const forget_password = (email) => async (dispatch) => {
  dispatch(start());
  try {
    await api.forget_password(email);
    localStorage.setItem("otpSendToEmail", JSON.stringify(email));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const newpassword = ({ otp, password }, navigate) => async (dispatch) => {
  dispatch(start());
  try {
    const emailObject = localStorage.getItem("otpSendToEmail");
    const emailObject2 = emailObject ? JSON.parse(emailObject) : null;
    const email = emailObject2?.email;

    await api.newpassword({ email, otp, password });
    localStorage.removeItem("otpSendToEmail");
    navigate("/auth/login");
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const logout = (navigate) => async (dispatch) => {
  dispatch(start());
  try {
    Cookies.remove("crm_profile");
    dispatch(logoutReducer());
    navigate("/auth/login");
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const getUsers = () => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.getUsers();
    dispatch(getUsersReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const getClients = () => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.getClients();
    dispatch(getClientsReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const getEmployeeClients = () => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.getEmployeeClients();
    dispatch(getClientsReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const getEmployees = () => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.getEmployees();
    dispatch(getEmployeesReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const getUser = (userId) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.getUser(userId);
    dispatch(getUserReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const createClient = (clientData, navigate) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.createClient(clientData);
    dispatch(createClientReducer(data.result));
    if (navigate) navigate("/clients");
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const createEmployee = (employeeData, setOpen) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.createEmployee(employeeData);
    dispatch(createEmployeeReducer(data.result));
    setOpen?.(false);
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const updateRole = (userId, role) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.updateRole(userId, role);
    dispatch(updateUserReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const updateUser = (userId, userData, role) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.updateUser(userId, userData);
    dispatch(updateUserReducer(data.result));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};

export const deleteUser = (userId) => async (dispatch) => {
  dispatch(start());
  try {
    const { data } = await api.deleteUser(userId);
    const payload = data?.result ?? { _id: userId };
    dispatch(deleteUserReducer(payload));
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || "Something went wrong";
    toast.error(message);
    dispatch(error(message));
  } finally {
    dispatch(end());
  }
};
