# Publish VELTRIX legal pages

The website is static. Publish the HTML files and style.css together. No server-side code or build step is needed for hosting.

## Before publishing

1. Add your official Discord invite to SUPPORT_URL in build.cjs.
2. Run `node build.cjs` to regenerate the pages. Alternatively, edit the contact links directly in the HTML files.
3. Verify that the policies accurately describe your bot's actual data practices and that users can contact you for deletion requests.

## Publish with GitHub Pages

1. Create a GitHub repository for the website. A public repository works with GitHub Free.
2. Upload index.html, terms.html, privacy.html and style.css to the repository root. You may include this README, build.cjs and policies.json for future edits.
3. Open the repository's Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch, then main and / (root). Save.
5. Wait for deployment and open the URL shown in Settings → Pages.
6. Test both links in a private browser window.

## Discord Developer Portal

Open your application at https://discord.com/developers/applications and find the Terms of Service URL and Privacy Policy URL fields in its settings.

For a Pages site at `https://6WAY-DEVELOPMENT.github.io/veltrix-site/`, enter:

- Terms of Service URL: `https://6WAY-DEVELOPMENT.github.io/veltrix-site/terms.html`
- Privacy Policy URL: `https://6WAY-DEVELOPMENT.github.io/veltrix-site/privacy.html`

Replace the username and repository name with your actual values. Save the application settings. If you use another host, use its public HTTPS addresses instead.

GitHub Pages documentation: https://docs.github.com/en/pages/quickstart
