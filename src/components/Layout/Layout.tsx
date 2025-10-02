"use client";
import { useState } from "react";
import { Input } from "../Input/Input";
import { SidebarMenu } from "../SidebarMenu/SidebarMenu";
import { Toast } from "../Toast/Toast";

export const Layout = () => {
  const [isOpenedMenu, setIsOpenedMenu] = useState(true);
  const [isOpenedToast, setIsOpenedToast] = useState(true);
  return (
    <>
      <Input type="password" />
      {isOpenedMenu && (
        <SidebarMenu
          onClose={() => setIsOpenedMenu(false)}
          items={[{ label: "Support" }]}
        />
      )}

      {isOpenedToast && (
        <Toast
          message="Йоу"
          onClose={() => setIsOpenedToast(false)}
          duration={500}
        />
      )}
    </>
  );
};
