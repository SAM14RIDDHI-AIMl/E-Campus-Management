import React from "react";

export default function TextField({ label, value, onChangeText, secureTextEntry, keyboardType = "text", placeholder, multiline = false }) {
  const inputType = secureTextEntry ? "password" : keyboardType === "email-address" ? "email" : keyboardType === "numeric" ? "number" : keyboardType;
  const Component = multiline ? "textarea" : "input";
  return (
    <div className="field">
      <label>{label}</label>
      <Component
        type={multiline ? undefined : inputType}
        value={value}
        onChange={(event) => onChangeText(event.target.value)}
        placeholder={placeholder}
        className={multiline ? "textarea" : "input"}
      />
    </div>
  );
}
