import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "../../components/PrimaryButton";
import StatusMessage from "../../components/StatusMessage";
import TextField from "../../components/TextField";
import { login } from "../../redux/authSlice";

export default function LoginScreen({ setAuthMode }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="screen">
      <div>
        <p className="eyebrow">Welcome back</p>
        <h1 className="title">Sign in to E-Campus</h1>
        <p className="muted">Manage attendance, campus updates, internships, and placement alerts from the web.</p>
      </div>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          dispatch(login({ email, password }));
        }}
      >
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <TextField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <StatusMessage message={error} />
        <PrimaryButton title="Login" loading={loading} onPress={() => dispatch(login({ email, password }))} />
      </form>
      <div className="actions">
        <button className="link-button" type="button" onClick={() => setAuthMode("forgot")}>Forgot password?</button>
        <button className="link-button" type="button" onClick={() => setAuthMode("signup")}>Create a student account</button>
      </div>
    </div>
  );
}
