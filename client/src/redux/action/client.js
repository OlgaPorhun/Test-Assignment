import {
    getClients as apiGetClients,
    createClient as apiCreateClient,
    updateUser as apiUpdateUser, 
    deleteUser as apiDeleteUser, 
  } from "../api";
  
  export const getClients = () => async (dispatch) => {
    dispatch({ type: "CLIENT_LIST_REQUEST" });
    try {
      const { data } = await apiGetClients(); 
      dispatch({ type: "CLIENT_LIST_SUCCESS", payload: data });
    } catch (error) {
      dispatch({
        type: "CLIENT_LIST_FAIL",
        error: error?.response?.data?.message || error?.message || "Load failed",
      });
    }
  };
  
 
  export const createClient = (payload) => async (dispatch) => {
    dispatch({ type: "CLIENT_CREATE_REQUEST" });
    try {
      const { data } = await apiCreateClient(payload); 
      dispatch({ type: "CLIENT_CREATE_SUCCESS", payload: data });
    } catch (error) {
      dispatch({
        type: "CLIENT_CREATE_FAIL",
        error: error?.response?.data?.message || error?.message || "Create failed",
      });
    }
  };
  
  export const updateClient = (id, payload) => async (dispatch) => {
    dispatch({ type: "CLIENT_UPDATE_REQUEST" });
    try {
      const { data } = await apiUpdateUser(id, payload);
    
      dispatch({ type: "CLIENT_UPDATE_SUCCESS", payload: { id, ...data } });
    } catch (error) {
      dispatch({
        type: "CLIENT_UPDATE_FAIL",
        error: error?.response?.data?.message || error?.message || "Update failed",
      });
    }
  };
  
  export const deleteClient = (id) => async (dispatch) => {
    dispatch({ type: "CLIENT_DELETE_REQUEST", meta: { id } });
    try {
      await apiDeleteUser(id);
      dispatch({ type: "CLIENT_DELETE_SUCCESS", payload: { id } });
    } catch (error) {
      dispatch({
        type: "CLIENT_DELETE_FAIL",
        error: error?.response?.data?.message || error?.message || "Delete failed",
        meta: { id },
      });
    }
  };
  