import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../components/Card";
import PrimaryButton from "../../components/PrimaryButton";
import Screen from "../../components/Screen";
import { logoutLocal } from "../../redux/authSlice";

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  return (
    <Screen title="Profile" eyebrow="Account">
      <Card>
        <h2>{user?.name}</h2>
        <p className="muted">{user?.email}</p>
        <span className="pill">{user?.role}</span>
      </Card>
      <PrimaryButton title="Logout" variant="danger" onPress={() => dispatch(logoutLocal())} />
    </Screen>
  );
}
