import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { IProvisionResult } from '../models/INewsTypes';

const CONTENT_TYPE_NAME: string = 'PulseNews Article';
const ITEM_CONTENT_TYPE_ID: string = '0x01';
const SITE_COLUMN_GROUP: string = 'PulseNews Editorial';

interface IFieldDefinition {
  internalName: string;
  displayName: string;
  schemaXml: string;
}

const EDITORIAL_FIELDS: ReadonlyArray<IFieldDefinition> = [
  {
    internalName: 'PulseCategory',
    displayName: 'Category',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000001}" Name="PulseCategory" StaticName="PulseCategory" DisplayName="Category" Type="Choice" Format="Dropdown" Group="${SITE_COLUMN_GROUP}"><Default>Announcements</Default><CHOICES><CHOICE>Announcements</CHOICE><CHOICE>Engineering</CHOICE><CHOICE>Product</CHOICE><CHOICE>People &amp; Culture</CHOICE><CHOICE>Security</CHOICE><CHOICE>Events</CHOICE></CHOICES></Field>`
  },
  {
    internalName: 'PulsePriority',
    displayName: 'Priority',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000002}" Name="PulsePriority" StaticName="PulsePriority" DisplayName="Priority" Type="Choice" Format="Dropdown" Group="${SITE_COLUMN_GROUP}"><Default>Standard</Default><CHOICES><CHOICE>Standard</CHOICE><CHOICE>Featured</CHOICE><CHOICE>Breaking</CHOICE></CHOICES></Field>`
  },
  {
    internalName: 'PulseSummary',
    displayName: 'Summary',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000003}" Name="PulseSummary" StaticName="PulseSummary" DisplayName="Summary" Type="Note" NumLines="3" RichText="FALSE" Group="${SITE_COLUMN_GROUP}" />`
  },
  {
    internalName: 'PulseBodyHtml',
    displayName: 'Body Content',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000004}" Name="PulseBodyHtml" StaticName="PulseBodyHtml" DisplayName="Body Content" Type="Note" NumLines="10" RichText="TRUE" RichTextMode="FullHtml" Group="${SITE_COLUMN_GROUP}" />`
  },
  {
    internalName: 'PulseCoverUrl',
    displayName: 'Cover Image URL',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000005}" Name="PulseCoverUrl" StaticName="PulseCoverUrl" DisplayName="Cover Image URL" Type="Text" MaxLength="255" Group="${SITE_COLUMN_GROUP}" />`
  },
  {
    internalName: 'PulseReadMinutes',
    displayName: 'Read Minutes',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000006}" Name="PulseReadMinutes" StaticName="PulseReadMinutes" DisplayName="Read Minutes" Type="Number" Min="1" Max="60" Decimals="0" Group="${SITE_COLUMN_GROUP}"><Default>3</Default></Field>`
  },
  {
    internalName: 'PulsePinned',
    displayName: 'Pinned',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000007}" Name="PulsePinned" StaticName="PulsePinned" DisplayName="Pinned" Type="Boolean" Group="${SITE_COLUMN_GROUP}"><Default>0</Default></Field>`
  },
  {
    internalName: 'PulseExpiresOn',
    displayName: 'Expires On',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000008}" Name="PulseExpiresOn" StaticName="PulseExpiresOn" DisplayName="Expires On" Type="DateTime" Format="DateTime" Group="${SITE_COLUMN_GROUP}" />`
  },
  {
    internalName: 'PulseTags',
    displayName: 'Tags',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000009}" Name="PulseTags" StaticName="PulseTags" DisplayName="Tags" Type="Text" MaxLength="255" Group="${SITE_COLUMN_GROUP}" />`
  },
  {
    internalName: 'PulseCtaLabel',
    displayName: 'CTA Label',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000010}" Name="PulseCtaLabel" StaticName="PulseCtaLabel" DisplayName="CTA Label" Type="Text" MaxLength="120" Group="${SITE_COLUMN_GROUP}" />`
  },
  {
    internalName: 'PulseCtaUrl',
    displayName: 'CTA URL',
    schemaXml: `<Field ID="{A8E12001-4B2A-4D2B-9A11-110000000011}" Name="PulseCtaUrl" StaticName="PulseCtaUrl" DisplayName="CTA URL" Type="Text" MaxLength="255" Group="${SITE_COLUMN_GROUP}" />`
  }
];

interface ISeedEditorialItem {
  Title: string;
  PulseCategory: string;
  PulsePriority: 'Breaking' | 'Featured' | 'Standard';
  PulseSummary: string;
  PulseBodyHtml: string;
  PulseReadMinutes: number;
  PulsePinned: boolean;
  PulseTags: string;
  PulseCtaLabel?: string;
}

const SEED_ARTICLES: ReadonlyArray<ISeedEditorialItem> = [
  {
    Title: 'PulseNews Hub Launches: Six Editorial Views & Site-Wide Breaking Bar',
    PulseCategory: 'Announcements',
    PulsePriority: 'Breaking',
    PulseSummary: 'Communications teams now have Front Page Hero, Bento Mosaic, Card Grid, Newsroom Wire, Story Deck, and Chronicle Timeline backed by Site Pages and the PulseNews Article content type.',
    PulseBodyHtml: '<p><strong>PulseNews Hub</strong> is now live on this SharePoint site. It combines native Site Pages news posts with the structured <em>PulseNews Article</em> content type so urgent bulletins, executive updates, and department stories surface with clarity.</p><p>Use the view switcher at the top right to compare density across all six editorial layouts, filter by topic or bookmarks, or open any article in the calm reader drawer.</p>',
    PulseReadMinutes: 3,
    PulsePinned: true,
    PulseTags: 'Launch, Intranet, Editorial',
    PulseCtaLabel: 'View Editorial List'
  },
  {
    Title: 'SPFx 1.24 & Heft Build Pipeline: Modernizing Intranet Extensions',
    PulseCategory: 'Engineering',
    PulsePriority: 'Featured',
    PulseSummary: 'A breakdown of our migration to Rush Stack Heft, TypeScript 5.8, and unified multi-component packaging for faster CI builds and cleaner bundles.',
    PulseBodyHtml: '<p>Migrating from legacy Gulp pipelines to SPFx 1.24 and Heft reduced build variance and allowed our Web Part, Application Customizer, and ListView Command Set to share strict models and helpers in a single package.</p>',
    PulseReadMinutes: 4,
    PulsePinned: true,
    PulseTags: 'SPFx, Heft, Engineering'
  },
  {
    Title: 'Zero-Trust Access Update: Hardware Passkey Enrollment Milestone',
    PulseCategory: 'Security',
    PulsePriority: 'Featured',
    PulseSummary: 'More than 96% of engineering and operations accounts have completed FIDO2 passkey registration ahead of the quarterly compliance check.',
    PulseBodyHtml: '<p>Security operations confirmed 96% FIDO2 passkey enrollment across global teams. Remaining shared conference terminals will transition to conditional access policies next Tuesday.</p>',
    PulseReadMinutes: 2,
    PulsePinned: false,
    PulseTags: 'Security, Passkeys, Compliance'
  },
  {
    Title: 'Editorial Style Guide: Writing Scannable Headlines for Busy Teams',
    PulseCategory: 'Product',
    PulsePriority: 'Standard',
    PulseSummary: 'Practical guidance on pairing crisp 8–12 word headlines with two-sentence summaries so readers absorb key updates in under ten seconds.',
    PulseBodyHtml: '<p>Great intranet journalism respects the reader’s clock. Lead with the outcome, state who is affected, and include an exact date or call to action whenever action is required.</p>',
    PulseReadMinutes: 3,
    PulsePinned: false,
    PulseTags: 'Writing, Editorial, Guidelines'
  },
  {
    Title: 'Annual Accessibility & Inclusive Design Sprint Highlights',
    PulseCategory: 'People & Culture',
    PulsePriority: 'Standard',
    PulseSummary: 'Cross-functional teams shipped keyboard-first navigation audits, high-contrast theme checks, and plain-language templates across internal portals.',
    PulseBodyHtml: '<p>During last week’s accessibility sprint, product and workplace teams audited core SharePoint hubs for WCAG AA contrast, keyboard focus paths, and screen-reader announcements.</p>',
    PulseReadMinutes: 3,
    PulsePinned: false,
    PulseTags: 'Accessibility, Culture, Design'
  },
  {
    Title: 'All-Hands Architecture Briefing: Highlights & Recording',
    PulseCategory: 'Events',
    PulsePriority: 'Standard',
    PulseSummary: 'Catch the replay and Q&A summary covering Q4 roadmap priorities, open-source tooling, and upcoming regional engineering summits.',
    PulseBodyHtml: '<p>The full recording and timestamped Q&A transcript from yesterday’s Architecture Briefing are now available in the portal archive.</p>',
    PulseReadMinutes: 2,
    PulsePinned: false,
    PulseTags: 'Events, Briefing, Roadmap'
  }
];

function escapeOData(value: string): string {
  return value.replace(/'/g, "''");
}

async function ensureFieldOnEndpoint(
  spHttpClient: SPHttpClient,
  endpointBase: string,
  field: IFieldDefinition
): Promise<boolean> {
  const checkUrl: string = `${endpointBase}/fields/GetByInternalNameOrTitle('${escapeOData(field.internalName)}')?$select=Id,InternalName`;
  const checkRes: SPHttpClientResponse = await spHttpClient.get(checkUrl, SPHttpClient.configurations.v1);
  if (checkRes.ok) {
    return true;
  }

  const createRes: SPHttpClientResponse = await spHttpClient.post(
    `${endpointBase}/fields/createfieldasxml`,
    SPHttpClient.configurations.v1,
    {
      headers: {
        Accept: 'application/json;odata=verbose',
        'Content-Type': 'application/json;odata=verbose',
        'odata-version': ''
      },
      body: JSON.stringify({
        parameters: {
          __metadata: { type: 'SP.XmlSchemaFieldCreationInformation' },
          SchemaXml: field.schemaXml,
          // New list fields should join the list's available content types.
          // Site columns use AddFieldInternalNameHint (8); list fields use
          // AddToAllContentTypes (4).
          Options: endpointBase.indexOf('/_api/web/lists/') >= 0 ? 4 : 8
        }
      })
    }
  );
  return createRes.ok;
}

async function ensureContentType(
  spHttpClient: SPHttpClient,
  siteUrl: string
): Promise<{ id: string; created: boolean }> {
  const collectionUrl: string = `${siteUrl}/_api/web/contenttypes?$select=StringId,Name`;
  const getCtRes: SPHttpClientResponse = await spHttpClient.get(collectionUrl, SPHttpClient.configurations.v1);
  if (!getCtRes.ok) {
    throw new Error(`Failed to check for the "${CONTENT_TYPE_NAME}" content type (${getCtRes.status}).`);
  }
  const getCtJson = await getCtRes.json() as {
    d?: { results?: Array<{ StringId: string; Name: string }> };
    value?: Array<{ StringId: string; Name: string }>;
  };
  const availableTypes = getCtJson.d?.results || getCtJson.value || [];
  const existing = availableTypes.find((contentType) => contentType.Name === CONTENT_TYPE_NAME);
  if (existing) {
    return { id: existing.StringId, created: false };
  }

  const createCtRes: SPHttpClientResponse = await spHttpClient.post(
      `${siteUrl}/_api/web/contenttypes/Create`,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=verbose',
          'Content-Type': 'application/json;odata=verbose',
          'odata-version': ''
        },
        body: JSON.stringify({
          parameters: {
            '@odata.type': '#SP.ContentTypeEntityData',
            ParentContentTypeId: ITEM_CONTENT_TYPE_ID,
            Name: CONTENT_TYPE_NAME,
            Description: 'Structured editorial news item for PulseNews Hub and Breaking Ticker',
            Group: SITE_COLUMN_GROUP
          }
        })
      }
    );
  if (!createCtRes.ok) {
    throw new Error(`Failed to create the "${CONTENT_TYPE_NAME}" content type (${createCtRes.status}).`);
  }

  // Verify by name and use SharePoint's generated child ID. This avoids a
  // false positive from GetById returning an OData error with HTTP 200.
  const verifyRes: SPHttpClientResponse = await spHttpClient.get(collectionUrl, SPHttpClient.configurations.v1);
  if (!verifyRes.ok) {
    throw new Error(`Failed to verify the "${CONTENT_TYPE_NAME}" content type (${verifyRes.status}).`);
  }
  const verifyJson = await verifyRes.json() as {
    d?: { results?: Array<{ StringId: string; Name: string }> };
    value?: Array<{ StringId: string; Name: string }>;
  };
  const created = (verifyJson.d?.results || verifyJson.value || [])
    .find((contentType) => contentType.Name === CONTENT_TYPE_NAME);
  if (!created?.StringId) {
    throw new Error(`SharePoint did not return the created "${CONTENT_TYPE_NAME}" content type.`);
  }
  return { id: created.StringId, created: true };
}

export async function provisionEditorialBackend(
  spHttpClient: SPHttpClient,
  rawSiteUrl: string,
  listTitle: string = 'PulseNews'
): Promise<IProvisionResult> {
  const siteUrl: string = rawSiteUrl.replace(/\/+$/, '');
  const cleanListTitle: string = (listTitle || 'PulseNews').trim();
  const safeListTitle: string = escapeOData(cleanListTitle);
  const listUrl: string = `${siteUrl}/Lists/${encodeURIComponent(cleanListTitle)}`;

  // 1. Ensure site columns exist
  for (const field of EDITORIAL_FIELDS) {
    if (!await ensureFieldOnEndpoint(spHttpClient, `${siteUrl}/_api/web`, field)) {
      throw new Error(`Failed to create or verify site column "${field.internalName}".`);
    }
  }

  // 2. Ensure PulseNews Article content type exists
  const ensuredContentType = await ensureContentType(spHttpClient, siteUrl);

  // 3. Ensure list exists
  const listCheckRes: SPHttpClientResponse = await spHttpClient.get(
    `${siteUrl}/_api/web/lists/GetByTitle('${safeListTitle}')?$select=Id,Title`,
    SPHttpClient.configurations.v1
  );

  let listCreated: boolean = false;
  if (!listCheckRes.ok) {
    const createListRes: SPHttpClientResponse = await spHttpClient.post(
      `${siteUrl}/_api/web/lists`,
      SPHttpClient.configurations.v1,
      {
        headers: {
          'Content-Type': 'application/json;odata=nometadata'
        },
        body: JSON.stringify({
          Title: cleanListTitle,
          Description: 'Structured editorial articles and breaking bulletins for PulseNews Hub.',
          BaseTemplate: 100,
          ContentTypesEnabled: true
        })
      }
    );
    if (!createListRes.ok) {
      const errorText: string = await createListRes.text().catch(() => '');
      throw new Error(`Failed to create list "${cleanListTitle}" (${createListRes.status}): ${errorText}`);
    }
    listCreated = true;
  }

  const listEndpoint: string = `${siteUrl}/_api/web/lists/GetByTitle('${safeListTitle}')`;
  const warnings: string[] = [];

  // 4. Attach the site content type to the list when it is not present yet.
  const contentTypesUrl: string = `${listEndpoint}/contenttypes?$select=StringId,Name`;
  const listContentTypesRes: SPHttpClientResponse = await spHttpClient.get(contentTypesUrl, SPHttpClient.configurations.v1);
  if (!listContentTypesRes.ok) {
    throw new Error(`Failed to read content types for "${cleanListTitle}" (${listContentTypesRes.status}).`);
  }
  const listContentTypesJson = await listContentTypesRes.json() as {
    d?: { results?: Array<{ StringId: string; Name: string }> };
    value?: Array<{ StringId: string; Name: string }>;
  };
  const listContentTypes = listContentTypesJson.d?.results || listContentTypesJson.value || [];
  if (!listContentTypes.some((contentType) => contentType.Name === CONTENT_TYPE_NAME)) {
    const addContentTypeRes: SPHttpClientResponse = await spHttpClient.post(
      `${listEndpoint}/contenttypes/addavailablecontenttype('${ensuredContentType.id}')`,
      SPHttpClient.configurations.v1,
      { headers: { Accept: 'application/json;odata=verbose', 'odata-version': '' } }
    );
    if (!addContentTypeRes.ok) {
      throw new Error(`Failed to attach "${CONTENT_TYPE_NAME}" to the list (${addContentTypeRes.status}).`);
    }
  }

  // 5. Ensure all fields exist directly on the list as a safeguard
  for (const field of EDITORIAL_FIELDS) {
    if (!await ensureFieldOnEndpoint(spHttpClient, listEndpoint, field)) {
      throw new Error(`Failed to create or verify list column "${field.internalName}".`);
    }
  }

  const verifiedListTypesRes: SPHttpClientResponse = await spHttpClient.get(contentTypesUrl, SPHttpClient.configurations.v1);
  if (!verifiedListTypesRes.ok) {
    throw new Error(`Failed to verify content types for "${cleanListTitle}" (${verifiedListTypesRes.status}).`);
  }
  const verifiedListTypesJson = await verifiedListTypesRes.json() as {
    d?: { results?: Array<{ StringId: string; Name: string }> };
    value?: Array<{ StringId: string; Name: string }>;
  };
  const verifiedListType = (verifiedListTypesJson.d?.results || verifiedListTypesJson.value || [])
    .find((contentType) => contentType.Name === CONTENT_TYPE_NAME);
  if (!verifiedListType) {
    throw new Error(`SharePoint did not attach "${CONTENT_TYPE_NAME}" to the list.`);
  }
  {
    const listContentTypeUrl: string = `${listEndpoint}/contenttypes('${verifiedListType.StringId}')`;

    const fieldLinksRes: SPHttpClientResponse = await spHttpClient.get(
      `${listContentTypeUrl}/fieldlinks?$select=Name`, SPHttpClient.configurations.v1
    );
    if (!fieldLinksRes.ok) {
      throw new Error(`Failed to read field links for "${CONTENT_TYPE_NAME}" (${fieldLinksRes.status}).`);
    }
    const fieldLinksJson = (await fieldLinksRes.json()) as { d?: { results?: Array<{ Name: string }> }; value?: Array<{ Name: string }> };
    const existingFieldNames: string[] = (fieldLinksJson.d?.results || fieldLinksJson.value || []).map((link) => link.Name);
    for (const field of EDITORIAL_FIELDS) {
      if (existingFieldNames.indexOf(field.internalName) >= 0) {
        continue;
      }
      const fieldLinkRes: SPHttpClientResponse = await spHttpClient.post(
        `${listContentTypeUrl}/fieldlinks`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            Accept: 'application/json;odata=verbose',
            'Content-Type': 'application/json;odata=verbose',
            'odata-version': ''
          },
          body: JSON.stringify({
            __metadata: { type: 'SP.FieldLink' },
            FieldInternalName: field.internalName
          })
        }
      );
      if (!fieldLinkRes.ok && fieldLinkRes.status !== 409) {
        // SharePoint Online currently returns an error from this REST operation
        // for some existing list fields. Keep the list column and attached
        // content type, but report the incomplete field link explicitly.
        warnings.push(`SharePoint did not add "${field.displayName}" to the ${CONTENT_TYPE_NAME} content type. The column remains on the list.`);
      }
    }
  }

  // 6. Add key columns to default view
  const viewFields: string[] = ['PulseCategory', 'PulsePriority', 'PulsePinned', 'PulseReadMinutes', 'PulseSummary'];
  for (const fieldName of viewFields) {
    await spHttpClient.post(
      `${listEndpoint}/DefaultView/ViewFields/addviewfield('${fieldName}')`,
      SPHttpClient.configurations.v1,
      {}
    ).catch(() => undefined);
  }

  // 7. Seed sample items if the list currently has 0 items
  const existingItemsRes: SPHttpClientResponse = await spHttpClient.get(
    `${listEndpoint}/items?$select=Id&$top=1`,
    SPHttpClient.configurations.v1
  );
  let seededCount: number = 0;
  let shouldSeed: boolean = listCreated;
  if (existingItemsRes.ok) {
    const existingJson = (await existingItemsRes.json()) as { value?: Array<{ Id: number }> };
    shouldSeed = (existingJson.value?.length || 0) === 0;
  }

  if (shouldSeed) {
    for (const seed of SEED_ARTICLES) {
      const postRes: SPHttpClientResponse = await spHttpClient.post(
        `${listEndpoint}/items`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            'Content-Type': 'application/json;odata=nometadata'
          },
          body: JSON.stringify(seed)
        }
      );
      if (postRes.ok) {
        seededCount += 1;
      }
    }
  }

  return {
    listCreated,
    contentTypeCreated: ensuredContentType.created,
    seededCount,
    listUrl,
    warnings,
    message: listCreated
      ? `Created "${cleanListTitle}" list with "${CONTENT_TYPE_NAME}" content type and seeded ${seededCount} sample articles.`
      : `Verified "${cleanListTitle}" list and attached "${CONTENT_TYPE_NAME}" content type${seededCount > 0 ? `; seeded ${seededCount} sample articles` : ''}.`
  };
}
