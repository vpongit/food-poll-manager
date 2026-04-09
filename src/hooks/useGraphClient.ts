import { useCallback } from "react";
import { useAccessToken } from "./useAccessToken";
import { createGraphClient } from "../services/graphClient";
import { SharePointService } from "../services/sharePointService";
import { TeamsService } from "../services/teamsService";

export function useGraphClient() {
  const { getToken } = useAccessToken();

  const getSharePointService = useCallback(async () => {
    const token = await getToken();
    const client = createGraphClient(token);
    return new SharePointService(client);
  }, [getToken]);

  const getTeamsService = useCallback(async () => {
    const token = await getToken();
    const client = createGraphClient(token);
    return new TeamsService(client);
  }, [getToken]);

  return { getSharePointService, getTeamsService };
}
