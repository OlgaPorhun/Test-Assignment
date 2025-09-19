import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../redux/action/user";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  Divider,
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
  email: "",
  phone: "",
  role: "employee",
};

const EditModal = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const { currentEmployee, isFetching } = useSelector((state) => state.user);

  const [employeeData, setEmployeeData] = useState(initialEmployeeState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (currentEmployee?._id) {
      setEmployeeData({
        firstName: currentEmployee.firstName || "",
        lastName: currentEmployee.lastName || "",
        username: currentEmployee.username || "",
        email: currentEmployee.email || "",
        phone: currentEmployee.phone || "",
        role: currentEmployee.role || "employee",
      });
    } else {
      setEmployeeData(initialEmployeeState);
    }
    setErrors({});
  }, [currentEmployee]);

  const handleClose = () => {
    setErrors({});
    setOpen(false);
  };

  const handleInputChange = (field, value) => {
    setEmployeeData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const { [field]: _omit, ...rest } = prev;
      return rest;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!employeeData.firstName?.trim()) newErrors.firstName = "First name is required";
    if (!employeeData.lastName?.trim()) newErrors.lastName = "Last name is required";
    if (!employeeData.username?.trim()) newErrors.username = "Username is required";

    const email = employeeData.email?.trim();
    if (!email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Enter a valid email";

    const phone = employeeData.phone?.trim();
    if (!phone) newErrors.phone = "Phone number is required";
    else if (phone.replace(/\D/g, "").length < 7) newErrors.phone = "Enter a valid phone number";

    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    if (!currentEmployee?._id) return;

    dispatch(updateUser(currentEmployee._id, employeeData, employeeData.role));
    setOpen(false);
  };

  return (
    <Dialog
      scroll="paper"
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">Edit Employee</div>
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
                      value={employeeData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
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
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      error={!!errors.lastName}
                      helperText={errors.lastName}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 pr-4 align-top text-lg">Email</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      error={!!errors.email}
                      helperText={errors.email}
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
                      onChange={(e) => handleInputChange("username", e.target.value)}
                      error={!!errors.username}
                      helperText={errors.username}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-1 pr-4 align-top text-lg">Phone</td>
                  <td className="pb-1">
                    <TextField
                      inputMode="tel"
                      size="small"
                      fullWidth
                      value={employeeData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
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

export default EditModal;
