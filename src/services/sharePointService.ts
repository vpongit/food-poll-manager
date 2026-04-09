import { Client } from "@microsoft/microsoft-graph-client";

type ColumnDefinition = {
  name: string;
  text?: { allowMultipleLines?: boolean; maxLength?: number };
  number?: { decimalPlaces?: number };
  boolean?: Record<string, never>;
  dateTime?: Record<string, never>;
};

export class SharePointService {
  private client: Client;

  constructor(client: Client) {
    this.client = client;
  }

  async getSiteId(teamId: string): Promise<string> {
    const result = await this.client
      .api(`/groups/${teamId}/sites/root`)
      .select("id")
      .get();
    return result.id;
  }

  async createList(
    siteId: string,
    displayName: string,
    columns: ColumnDefinition[]
  ): Promise<string> {
    // Exclude 'name' from each column entry since it's passed separately
    const columnDefs = columns.map(({ name, ...rest }) => ({
      name,
      ...rest,
    }));
    const result = await this.client.api(`/sites/${siteId}/lists`).post({
      displayName,
      list: { template: "genericList" },
      columns: columnDefs,
    });
    return result.id;
  }

  async getListByName(
    siteId: string,
    name: string
  ): Promise<{ id: string } | null> {
    const result = await this.client
      .api(`/sites/${siteId}/lists`)
      .filter(`displayName eq '${name}'`)
      .get();
    return result.value.length > 0 ? result.value[0] : null;
  }

  async getListItems(
    siteId: string,
    listId: string,
    filter?: string
  ): Promise<unknown[]> {
    let req = this.client
      .api(`/sites/${siteId}/lists/${listId}/items`)
      .expand("fields");

    if (filter) req = req.filter(filter);

    const items: unknown[] = [];
    let res = await req.get();
    items.push(...res.value);

    // Handle pagination
    while (res["@odata.nextLink"]) {
      res = await this.client.api(res["@odata.nextLink"]).get();
      items.push(...res.value);
    }

    return items;
  }

  async createItem(
    siteId: string,
    listId: string,
    fields: Record<string, unknown>
  ): Promise<{ id: string; fields: Record<string, unknown> }> {
    return this.client
      .api(`/sites/${siteId}/lists/${listId}/items`)
      .post({ fields });
  }

  async updateItem(
    siteId: string,
    listId: string,
    itemId: string,
    fields: Record<string, unknown>
  ): Promise<void> {
    await this.client
      .api(`/sites/${siteId}/lists/${listId}/items/${itemId}/fields`)
      .patch(fields);
  }

  async deleteItem(
    siteId: string,
    listId: string,
    itemId: string
  ): Promise<void> {
    await this.client
      .api(`/sites/${siteId}/lists/${listId}/items/${itemId}`)
      .delete();
  }
}
