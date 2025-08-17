import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Snackbar,
} from "@mui/material";

function EmployeeForm({ open, onClose, employee, apiUrl }) {
  const isEdit = Boolean(employee);
  const [form, setForm] = useState({ name: "", email: "", phoneNumber: "" });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  // Use HTTP for local development to avoid certificate issues
  const LOCAL_API_URL = "https://test-api-sndk.onrender.com/api/Employee";

  useEffect(() => {
    if (isEdit && employee) {
      setForm({
        name: employee.name || "",
        email: employee.email || "",
        phoneNumber: employee.phoneNumber || "",
      });
    } else {
      setForm({ name: "", email: "", phoneNumber: "" });
    }
  }, [employee, isEdit, open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const method = isEdit ? "PUT" : "POST";
      // Use local API URL for fetch
      const url = isEdit ? `${LOCAL_API_URL}/${employee.id}` : LOCAL_API_URL;
      const body = isEdit ? { id: employee.id, ...form } : form;
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok)
        throw new Error(
          isEdit ? "Failed to update employee" : "Failed to add employee"
        );
      setSnackbar({
        open: true,
        message: isEdit ? "Employee updated" : "Employee added",
        severity: "success",
      });
      setTimeout(() => {
        onClose(
          true,
          isEdit
            ? "Employee updated successfully"
            : "Employee added successfully",
          "success"
        );
      }, 800);
    } catch (err) {
      setSnackbar({ open: true, message: err.message, severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSnackbar({ open: false, message: "", severity: "success" });
    onClose(false);
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>{isEdit ? "Edit Employee" : "Add Employee"}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            name="name"
            label="Name"
            type="text"
            fullWidth
            required
            value={form.name}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            name="email"
            label="Email"
            type="email"
            fullWidth
            required
            value={form.email}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            name="phoneNumber"
            label="Phone Number"
            type="text"
            fullWidth
            required
            value={form.phoneNumber}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
          >
            {isEdit ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </form>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Dialog>
  );
}

export default EmployeeForm;
