import { useMsal } from "@azure/msal-react";
import { APP_NAME } from "../../config/constants";
import styles from "./Header.module.css";

export function Header() {
  const { instance, accounts } = useMsal();
  const user = accounts[0];

  function handleLogout() {
    instance.logoutPopup().catch(console.error);
  }

  return (
    <header className={styles.header}>
      <span className={styles.appName}>{APP_NAME}</span>
      <div className={styles.right}>
        {user && (
          <span className={styles.userName}>{user.name}</span>
        )}
        <button className={styles.logoutButton} onClick={handleLogout}>
          Sign out
        </button>
      </div>
    </header>
  );
}
