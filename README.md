# PulseNews

**A multi-view news hub and editorial extension pack for SharePoint Online.** PulseNews brings six layouts, useful reader controls, and an optional structured editorial backend to modern SharePoint pages.

## What’s included

- **Six editorial views:** Front Page, Bento, Cards, Newsroom Wire, Story Carousel, and Chronicle Timeline.
- **Reader tools:** search, category and priority filters, sorting, bookmarks, read tracking, and an in-place article drawer.
- **Two content sources:** native SharePoint `Site Pages` news posts, plus an optional `PulseNews` list using the `PulseNews Article` content type.
- **Breaking News Ticker:** an Application Customizer that places active breaking items in the page header.
- **Editorial commands:** a ListView Command Set for previewing stories and changing their editorial priority.
- **Theme-aware UI:** responsive layouts that follow the current SharePoint theme, with no external runtime fonts or CDN assets.

The web part works with native news pages by default. The editorial list and content type are optional and can be created from the web part by a site owner.

## Requirements

- SharePoint Online modern pages and a tenant or site App Catalog.
- SPFx 1.24.2, React 18.3.1, and Node.js 22.14+ (22.x), 24.12+ (24.x), or 26 for development. The repository uses the SPFx Heft build toolchain.
- Site owner permissions to provision the optional editorial list and content type.

## Install the app

1. Download `pulse-news-spfx.sppkg` from the [latest GitHub release](https://github.com/vystartasv/sharepoint-news2/releases/latest).
2. Upload it to your SharePoint App Catalog and deploy it.
3. Add the app to the target site. This applies the **PulseNews Editorial Pack Feature** and registers the companion extensions there.
4. Add **PulseNews Hub** to a modern page and publish the page.

Tenant-wide availability alone does not activate the site-scoped extension feature on every site.

## Editorial backend

PulseNews can read native news posts from the site’s `Site Pages` library. In the web part properties, choose **Auto** to combine Site Pages with the optional editorial list, **Site Pages** to use native news only, **Editorial List** to use the structured list, or **Demo** to preview the supplied sample stories.

Use **Set up editorial list** in the web part to create the `PulseNews Article` content type, its editorial columns, and the `PulseNews` list with a small set of sample items. This requires site owner permissions. You can change the list title in the web part properties. Bookmarks and read tracking are stored in the current browser’s local storage for that user and site.

## Develop

```bash
npm install
npm run build
```

The production build runs the Jest suites and packages the solution at `sharepoint/solution/pulse-news-spfx.sppkg`. Use `npm test` to run the tests separately. For local SharePoint Framework workbench development, run `npm start` and follow the project’s `config/serve.json` settings.

The project was scaffolded with `@microsoft/spfx-cli` and uses SPFx 1.24.2. See [Microsoft’s SPFx 1.24.2 release notes](https://learn.microsoft.com/sharepoint/dev/spfx/release-1.24.2) and [compatibility reference](https://learn.microsoft.com/sharepoint/dev/spfx/compatibility) for supported versions.

PulseNews is also an open-source, real-world project for evaluating model-family capabilities on SharePoint Framework development tasks.

## License

[MIT](LICENSE) © 2026 Vilius Vystartas and contributors.
