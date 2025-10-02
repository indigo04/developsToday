import { useState, useEffect } from "react";
import styles from "./SidebarMenu.module.css";

type MenuItem = {
  label: string;
  children?: MenuItem[];
};

type SidebarMenuProps = {
  items: MenuItem[];
  onClose: () => void;
};

export const SidebarMenu = ({ items, onClose }: SidebarMenuProps) => {
  const [open, setOpen] = useState(true);
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setOpen(false);
    setTimeout(() => {
      setVisible(false);
      onClose();
    }, 300);
  };

  const handleSidebarTransitionEnd = () => {
    if (!open) setVisible(false);
  };

  useEffect(() => {
    setOpen(true);
  }, []);

  if (!visible) return null;

  return (
    <div>
      <div
        className={`${styles.overlay} ${open ? styles.open : ""}`}
        onClick={handleClose}
      />

      <div
        className={`${styles.sidebar} ${open ? styles.open : ""}`}
        onTransitionEnd={handleSidebarTransitionEnd}
      >
        <button onClick={handleClose} className={styles.closeBtn}>
          ✕
        </button>

        <MenuList items={items} />
      </div>
    </div>
  );
};

const MenuList = ({ items }: { items: MenuItem[] }) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <ul className={styles.menu}>
      {items.map((item) => {
        const isOpen = expanded === item.label;

        return (
          <li key={item.label}>
            <div
              onClick={() => setExpanded(isOpen ? null : item.label)}
              className={styles.menuItem}
            >
              {item.label}
              {item.children && (
                <span className={styles.arrow}>{isOpen ? "▲" : "▼"}</span>
              )}
            </div>

            {item.children && isOpen && (
              <ul
                className={`${styles.submenu} ${
                  isOpen ? styles.submenuOpen : ""
                }`}
              >
                <MenuList items={item.children} />
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
};
