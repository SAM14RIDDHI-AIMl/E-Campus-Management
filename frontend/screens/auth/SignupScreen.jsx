import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "../../components/PrimaryButton";
import StatusMessage from "../../components/StatusMessage";
import TextField from "../../components/TextField";
import { register } from "../../redux/authSlice";

export default function SignupScreen({ setAuthMode }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: "", email: "", password: "", department: "", semester: "", enrollment_number: "" });
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="screen">
      <div>
        <p className="eyebrow">Student access</p>
        <h1 className="title">Create account</h1>
        <p className="muted">Faculty and admin accounts should be created by an administrator.</p>
      </div>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          dispatch(register({ ...form, role: "student" }));
        }}
      >
        <TextField label="Full name" value={form.name} onChangeText={(value) => update("name", value)} />
        <TextField label="Email" value={form.email} onChangeText={(value) => update("email", value)} keyboardType="email-address" />
        <TextField label="Password" value={form.password} onChangeText={(value) => update("password", value)} secureTextEntry />
        <TextField label="Department" value={form.department} onChangeText={(value) => update("department", value)} />
        <TextField label="Semester" value={form.semester} onChangeText={(value) => update("semester", value)} keyboardType="numeric" />
        <TextField label="Enrollment number" value={form.enrollment_number} onChangeText={(value) => update("enrollment_number", value)} />
        <StatusMessage message={error} />
        <PrimaryButton title="Create account" loading={loading} onPress={() => dispatch(register({ ...form, role: "student" }))} />
      </form>
      <button className="link-button" type="button" onClick={() => setAuthMode("login")}>Back to login</button>
    </div>
  );
}
