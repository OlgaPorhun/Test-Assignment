import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEmployee } from "../../redux/action/user";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
  IconButton,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const initialEmployeeState = {
  firstName: "",
  lastName: "",
  username: "",
  password: "",
  phone: "",
  email: "",
};

const CreateUser = ({ open, setOpen, scroll = "paper" }) => {
  const dispatch = useDispatch();
  const { isFetching } = useSelector((state) => state.user);

  const [employeeData, setEmployeeData] = useState(initialEmployeeState);
  const [errors, setErrors] = useState({});

  const handleClose = () => {
    setEmployeeData(initialEmployeeState);
    setErrors({});
    setOpen(false);
  };

  const handleChange = (field, value) => {
    setEmployeeData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const { [field]: _omit, ...rest } = prev;
      return rest;
    });
  };

  const validate = () => {
    const e = {};
    if (!employeeData.firstName.trim()) e.firstName = "First name is required";
    if (!employeeData.lastName.trim()) e.lastName = "Last name is required";
    if (!employeeData.username.trim()) e.username = "Username is required";
    if (!employeeData.password.trim()) e.password = "Password is required";

    const phoneDigits = employeeData.phone.replace(/\D/g, "");
    if (!phoneDigits) e.phone = "Phone number is required";
    else if (phoneDigits.length < 7) e.phone = "Enter a valid phone number";

    const email = employeeData.email.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Enter a valid email";
    }
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    const payload = {
      ...employeeData,
      firstName: employeeData.firstName.trim(),
      lastName: employeeData.lastName.trim(),
      username: employeeData.username.trim(),
      email: employeeData.email.trim(),
      phone: employeeData.phone.trim(),
    };

    dispatch(createEmployee(payload, setOpen));
    setEmployeeData(initialEmployeeState);
  };

  return (
    <Dialog
      scroll={scroll}
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">Add New Employee</div>
        <IconButton onClick={handleClose}>
          <PiXLight className="text-[25px]" />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 p-3 text-gray-600 font-primary">
            <div className="text-xl flex items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Employee Details</span>
            </div>
            <Divider />

            <table className="mt-4 w-full">
              <tbody>
                <tr>
                  <td className="pb-4 pr-4 align-top text-lg">First Name</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      autoFocus
                      value={employeeData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      error={!!errors.firstName}
                      helperText={errors.firstName}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 pr-4 align-top text-lg">Last Name</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      error={!!errors.lastName}
                      helperText={errors.lastName}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 pr-4 align-top text-lg">User Name</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.username}
                      onChange={(e) => handleChange("username", e.target.value)}
                      error={!!errors.username}
                      helperText={errors.username}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 pr-4 align-top text-lg">Email</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      placeholder="Optional"
                      value={employeeData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      error={!!errors.email}
                      helperText={errors.email}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 pr-4 align-top text-lg">Password</td>
                  <td className="pb-4">
                    <TextField
                      type="password"
                      size="small"
                      fullWidth
                      value={employeeData.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      error={!!errors.password}
                      helperText={errors.password}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-1 pr-4 align-top text-lg">Phone</td>
                  <td className="pb-1">
                    <TextField
                      size="small"
                      fullWidth
                      inputMode="tel"
                      value={employeeData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      error={!!errors.phone}
                      helperText={errors.phone}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <DialogActions>
            <button
              type="button"
              onClick={handleClose}
              className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-600 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400"
              disabled={isFetching}
            >
              {isFetching ? "Submitting..." : "Submit"}
            </button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUser;
