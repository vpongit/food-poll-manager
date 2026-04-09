import { useMsal } from "@azure/msal-react";
import { graphScopes } from "../config/authConfig";

export function useAccessToken() {
  const { instance, accounts } = useMsal();

  async function getToken(): Promise<string> {
    const account = accounts[0];
    if (!account) throw new Error("No active account. Please sign in.");

    try {
      const response = await instance.acquireTokenSilent({
        scopes: graphScopes,
        account,
      });
      return response.accessToken;
    } catch {
      // Silent token acquisition failed — try popup
      const response = await instance.acquireTokenPopup({
        scopes: graphScopes,
        account,
      });
      return response.accessToken;
    }
  }

  return { getToken };
}
