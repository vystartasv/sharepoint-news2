import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { IProvisionResult } from '../models/INewsTypes';

const CONTENT_TYPE_ID: string = '0x01007E4A9D2C8B1F4A659B3E1C2D4F8A9B01';
const CONTENT_TYPE_NAME: string = 'PulseNews Article';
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
          Options: 8
        }
      })
    }
  );
  return createRes.ok;
}

async function ensureContentType(
  spHttpClient: SPHttpClient,
  siteUrl: string
): Promise<boolean> {
  const getCtUrl: string = `${siteUrl}/_api/web/contenttypes('${CONTENT_TYPE_ID}')?$select=StringId,Name`;
  const getCtRes: SPHttpClientResponse = await spHttpClient.get(getCtUrl, SPHttpClient.configurations.v1);
  let createdOrExists: boolean = getCtRes.ok;

  if (!createdOrExists) {
    const createCtRes: SPHttpClientResponse = await spHttpClient.post(
      `${siteUrl}/_api/web/contenttypes`,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=verbose',
          'Content-Type': 'application/json;odata=verbose',
          'odata-version': ''
        },
        body: JSON.stringify({
          __metadata: { type: 'SP.ContentType' },
          Id: {
            __metadata: { type: 'SP.ContentTypeId' },
            StringValue: CONTENT_TYPE_ID
          },
          Name: CONTENT_TYPE_NAME,
          Description: 'Structured editorial news item for PulseNews Hub and Breaking Ticker',
          Group: SITE_COLUMN_GROUP
        })
      }
    );
    createdOrExists = createCtRes.ok;
  }

  if (!createdOrExists) {
    return false;
  }

  // Link each site column to the content type
  for (const field of EDITORIAL_FIELDS) {
    const fieldRes: SPHttpClientResponse = await spHttpClient.get(
      `${siteUrl}/_api/web/fields/GetByInternalNameOrTitle('${escapeOData(field.internalName)}')?$select=Id`,
      SPHttpClient.configurations.v1
    );
    if (!fieldRes.ok) {
      continue;
    }
    const fieldJson = (await fieldRes.json()) as { Id?: string };
    if (!fieldJson.Id) {
      continue;
    }
    await spHttpClient.post(
      `${siteUrl}/_api/web/contenttypes('${CONTENT_TYPE_ID}')/fieldlinks`,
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
    ).catch(() => undefined);
  }

  return true;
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
    await ensureFieldOnEndpoint(spHttpClient, `${siteUrl}/_api/web`, field);
  }

  // 2. Ensure PulseNews Article content type exists
  const contentTypeCreated: boolean = await ensureContentType(spHttpClient, siteUrl);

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

  // 4. Attach Content Type to List if available
  if (contentTypeCreated) {
    await spHttpClient.post(
      `${listEndpoint}/contenttypes/addavailablecontenttype`,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=verbose',
          'Content-Type': 'application/json;odata=verbose',
          'odata-version': ''
        },
        body: JSON.stringify({
          contentTypeId: CONTENT_TYPE_ID
        })
      }
    ).catch(() => undefined);
  }

  // 5. Ensure all fields exist directly on the list as a safeguard
  for (const field of EDITORIAL_FIELDS) {
    await ensureFieldOnEndpoint(spHttpClient, listEndpoint, field);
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
    contentTypeCreated,
    seededCount,
    listUrl,
    message: listCreated
      ? `Created "${cleanListTitle}" list${contentTypeCreated ? ` with "${CONTENT_TYPE_NAME}" content type` : ''} and seeded ${seededCount} sample articles.`
      : `Verified "${cleanListTitle}" list schema${seededCount > 0 ? ` and seeded ${seededCount} sample articles` : ''}.`
  };
}
