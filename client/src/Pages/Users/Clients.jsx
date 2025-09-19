import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getClients, createClient, updateClient, deleteClient } from "../../redux/action/client";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Divider,
  Slide,
  IconButton,
} from "@mui/material";
import { PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const initialForm = { name: "", email: "", phone: "" };

function ClientFormModal({ open, onClose, initialData, onSubmit, submitting, title }) {
  const [data, setData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setData(initialData ? { ...initialForm, ...initialData } : initialForm);
    setErrors({});
  }, [initialData, open]);

  const onChange = (field, value) => {
    setData((p) => ({ ...p, [field]: value }));
    setErrors((p) => {
      if (!p[field]) return p;
      const { [field]: _, ...rest } = p;
      return rest;
    });
  };

  const validate = useMemo(
    () => (values) => {
      const e = {};
      if (!values.name?.trim()) e.name = "Name is required";

      const email = values.email?.trim();
      if (!email) e.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";

      const phone = values.phone?.trim();
      if (!phone) e.phone = "Phone is required";
      else if (phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone";
      return e;
    },
    []
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate(data);
    setErrors(v);
    if (Object.keys(v).length) return;

    const clean = {
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      _id: data._id,
    };

    onSubmit(clean);
  };

  return (
    <Dialog open={open} onClose={onClose} TransitionComponent={Transition} keepMounted fullWidth maxWidth="sm">
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">{title}</div>
        <IconButton onClick={onClose}><PiXLight className="text-[22px]" /></IconButton>
      </DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 p-3 text-gray-600 font-primary">
            <Divider />
            <div className="mt-4 grid gap-4">
              <TextField
                label="Name"
                size="small"
                fullWidth
                autoFocus
                value={data.name}
                onChange={(e) => onChange("name", e.target.value)}
                error={!!errors.name}
                helperText={errors.name}
              />
              <TextField
                label="Email"
                size="small"
                fullWidth
                value={data.email}
                onChange={(e) => onChange("email", e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
              />
              <TextField
                label="Phone"
                size="small"
                fullWidth
                inputMode="tel"
                value={data.phone}
                onChange={(e) => onChange("phone", e.target.value)}
                error={!!errors.phone}
                helperText={errors.phone}
              />
            </div>
          </div>
          <DialogActions>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-600 mt-2 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-primary-red px-4 py-2 rounded-lg text-white mt-2 hover:bg-red-400"
              disabled={submitting}
            >
              {submitting ? "Saving..." : "Save"}
            </button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}

const Clients = () => {
  const dispatch = useDispatch();
  const { list, loading, error, creating, updating, deleting } = useSelector((s) => s.client);

  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selected, setSelected] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    dispatch(getClients());
  }, [dispatch]);

  useEffect(() => {
    if (!deleting) setDeletingId(null);
  }, [deleting]);

  const handleCreate = (formData) => {
    dispatch(createClient(formData));
    setOpenCreate(false);
  };

  const handleEdit = (formData) => {
    if (!selected?._id) return;
    dispatch(updateClient(selected._id, formData));
    setOpenEdit(false);
    setSelected(null);
  };

  const handleDelete = (id) => {
    if (!id) return;
    if (!window.confirm("Delete this client?")) return;
    setDeletingId(id);
    dispatch(deleteClient(id));
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-primary-blue text-[28px] font-semibold">Clients</h1>
        <button
          type="button"
          onClick={() => setOpenCreate(true)}
          className="bg-primary-red text-white px-4 py-2 rounded-lg hover:bg-red-400"
        >
          Add Client
        </button>
      </div>

      {loading && <div className="p-3">Loading...</div>}
      {error && <div className="p-3 text-red-500">Error: {error}</div>}

      <div className="overflow-auto border rounded-lg bg-white">
        <table className="min-w-[700px] w-full" aria-label="clients table">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3 w-[220px]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c._id || c.id || c.email} className="border-t">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.phone}</td>
                <td className="p-3 flex gap-2">
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-400"
                    onClick={() => {
                      setSelected(c);
                      setOpenEdit(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-60"
                    onClick={() => handleDelete(c._id)}
                    disabled={deleting && deletingId === c._id}
                  >
                    {deleting && deletingId === c._id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
            {list.length === 0 && !loading && (
              <tr>
                <td colSpan={4} className="p-4 text-gray-500">
                  No clients yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ClientFormModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        initialData={null}
        onSubmit={handleCreate}
        submitting={creating}
        title="Add Client"
      />
      <ClientFormModal
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setSelected(null);
        }}
        initialData={selected}
        onSubmit={handleEdit}
        submitting={updating}
        title="Edit Client"
      />
    </div>
  );
};

export default Clients;
