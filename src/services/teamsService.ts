import { Client } from "@microsoft/microsoft-graph-client";

export type ITeam = {
  id: string;
  displayName: string;
};

export type IChannel = {
  id: string;
  displayName: string;
};

export class TeamsService {
  private client: Client;

  constructor(client: Client) {
    this.client = client;
  }

  async getJoinedTeams(): Promise<ITeam[]> {
    const result = await this.client
      .api("/me/joinedTeams")
      .select("id,displayName")
      .get();
    return result.value;
  }

  async getChannels(teamId: string): Promise<IChannel[]> {
    const result = await this.client
      .api(`/teams/${teamId}/channels`)
      .select("id,displayName")
      .get();
    return result.value;
  }
}
