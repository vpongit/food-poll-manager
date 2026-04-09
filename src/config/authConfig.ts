export const msalConfig = {
  auth: {
    clientId: "PASTE_YOUR_CLIENT_ID_HERE",
    authority: "https://login.microsoftonline.com/PASTE_YOUR_TENANT_ID_HERE",
    redirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: "localStorage" as const,
    storeAuthStateInCookie: false,
  },
};

export const graphScopes = [
  "User.Read",
  "Sites.ReadWrite.All",
  "Sites.Manage.All",
  "Team.ReadBasic.All",
  "Channel.ReadBasic.All",
];
