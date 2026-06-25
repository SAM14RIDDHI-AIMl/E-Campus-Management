import React, { useState } from "react";
import PrimaryButton from "../../components/PrimaryButton";
import StatusMessage from "../../components/StatusMessage";
import TextField from "../../components/TextField";
import { supabase } from "../../services/supabase";

export default function ForgotPasswordScreen({ setAuthMode }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function resetPassword() {
    setLoading(true);
    setError("");
    setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    setLoading(false);
    if (error) setError(error.message);
    else setMessage("Password reset email sent.");
  }

  return (
    <div className="screen">
      <div>
        <p className="eyebrow">Account help</p>
        <h1 className="title">Reset password</h1>
        <p className="muted">Enter your email and Supabase will send a reset link.</p>
      </div>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          resetPassword();
        }}
      >
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <StatusMessage message={error} />
        <StatusMessage message={message} type="success" />
        <PrimaryButton title="Send reset link" loading={loading} onPress={resetPassword} />
      </form>
      <button className="link-button" type="button" onClick={() => setAuthMode("login")}>Back to login</button>
    </div>
  );
}
