import { useMsal } from "@azure/msal-react";
import { graphScopes } from "../../config/authConfig";
import { APP_NAME } from "../../config/constants";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const { instance } = useMsal();

  function handleLogin() {
    instance.loginPopup({ scopes: graphScopes }).catch(console.error);
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>{APP_NAME}</h1>
        <p className={styles.subtitle}>
          Post menus to Teams, collect orders, forward to vendor — all automated.
        </p>
        <button className={styles.loginButton} onClick={handleLogin}>
          Sign in with Microsoft
        </button>
        <p className={styles.hint}>Use your M365 org account</p>
      </div>
    </div>
  );
}
