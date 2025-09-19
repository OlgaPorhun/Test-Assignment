const initial = {
    list: [],         
    loading: false,    
    creating: false,
    updating: false,
    deleting: false,
    error: null,
  };
  
  export const clientReducer = (state = initial, action) => {
    switch (action.type) {
      case "CLIENT_LIST_REQUEST":
        return { ...state, loading: true, error: null };
  
      case "CLIENT_LIST_SUCCESS": {
       
        const list =
          Array.isArray(action.payload)
            ? action.payload
            : Array.isArray(action.payload?.result)
            ? action.payload.result
            : [];
        return { ...state, loading: false, list };
      }
  
      case "CLIENT_LIST_FAIL":
        return { ...state, loading: false, error: action.error };
  
      
      case "CLIENT_CREATE_REQUEST":
        return { ...state, creating: true, error: null };
  
      case "CLIENT_CREATE_SUCCESS": {
        const item = action.payload;
        const newId = item?._id ?? item?.id;
    
        const list = newId
          ? state.list.some((c) => (c._id ?? c.id) === newId)
            ? state.list.map((c) => ((c._id ?? c.id) === newId ? { ...c, ...item } : c))
            : [item, ...state.list]
          : [item, ...state.list];
        return { ...state, creating: false, list };
      }
  
      case "CLIENT_CREATE_FAIL":
        return { ...state, creating: false, error: action.error };
  
      case "CLIENT_UPDATE_REQUEST":
        return { ...state, updating: true, error: null };
  
      case "CLIENT_UPDATE_SUCCESS": {
        const updated = action.payload || {};
        const targetId = updated.id ?? updated._id;
        const list = targetId
          ? state.list.map((c) => ((c._id ?? c.id) === targetId ? { ...c, ...updated } : c))
          : state.list;
        return { ...state, updating: false, list };
      }
  
      case "CLIENT_UPDATE_FAIL":
        return { ...state, updating: false, error: action.error };
  
      case "CLIENT_DELETE_REQUEST":
        return { ...state, deleting: true, error: null };
  
      case "CLIENT_DELETE_SUCCESS": {
        const targetId = action.payload?.id ?? action.payload?._id;
        const list = targetId
          ? state.list.filter((c) => (c._id ?? c.id) !== targetId)
          : state.list;
        return { ...state, deleting: false, list };
      }
  
      case "CLIENT_DELETE_FAIL":
        return { ...state, deleting: false, error: action.error };
  
      default:
        return state;
    }
  };
  
  