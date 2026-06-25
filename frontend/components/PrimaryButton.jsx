import React from "react";

export default function PrimaryButton({ title, onPress, loading = false, variant = "primary", disabled = false, className = "" }) {
  const styles = variant === "danger" ? "danger" : variant === "ghost" || variant === "secondary" ? "secondary" : "";
  const isDisabled = disabled || loading;
  return (
    <button type="button" disabled={isDisabled} onClick={onPress} className={`button ${styles} ${className}`}>
      {loading ? "Please wait..." : title}
    </button>
  );
}
