# Evan — Personal Website

Production: https://evanliu.page/ (redirects to https://www.evanliu.page/).
Editor: https://www.evanliu.page/admin/

The static site reads `content.json`. Vercel deploys commits on `main`.
GitHub Pages can also serve the files, but the custom domain uses Vercel.

## First login

1. In the **EvanLiiiu** GitHub account, create a fine-grained personal access token with access to **only EvanLiiiu/Personalweb**, **Contents: Read and write**, and an expiry such as 90 days. No account-wide or workflow permissions are needed.
2. Open the editor. Enter the token, choose a username and a unique strong password, and save. This writes `admin/auth.json` containing an AES-256-GCM encrypted token, using PBKDF2-SHA256 (600,000 iterations) to derive the key from the password and username.
3. Future visits use the username and password. The editor reads the latest login configuration from GitHub, so setup does not require waiting for Vercel.

This is a browser-based editor, not a server-side account system. The encrypted login configuration is public; a strong unique password matters. An unlocked session contains the GitHub token. By default the session lasts only for that tab; “Keep me signed in” opts into persistent browser storage. Log out on shared devices. Revoke an exposed token in GitHub and use “Forgot password” to replace the login. Changing the password does not revoke tokens or sessions on other devices.

## Edit and publish

- Edit Personal, Quirks, Photos or Engi Projects; add, remove or reorder cards, links, steps and media.
- Blank lines create paragraphs. `[label](https://example.com)` creates links.
- **Publish** commits `content.json` to `main`. The editor first confirms the GitHub save, then polls this site's `content.json` for that publication's unique ID. It says **已上线** only after the deployed file matches.
- If the commit succeeds but deployment is not confirmed, use **重新检查** or inspect the Vercel project. A timeout does not mean the GitHub save failed. Do not keep publishing to retry a deployment.
- A conflict does not overwrite newer GitHub changes. Keep a copy of your edits before refreshing.

Uploads commit media to `assets/uploads/`. Photos are resized; videos over 50 MB should use a Drive or video-host link. Press Publish after uploading to reference the media from the live content.

## Drive library

Source folder: https://drive.google.com/drive/folders/13rL-ny5g4Ujq81clZ4CECTbA9g9B06Ur

Observed categories: Aviation (photos), Drawings (Arts), Industrial Design, Music (Guitar & Bass), Photography, Research (Robotic Arm).

The **Drive 素材** tab links to the library. Paste the share link of an individual image or video into a media **File or URL** field. Set Type to `image` or `video`. Images use a Drive thumbnail; videos use Drive's preview player. The file must allow website visitors to view it. School-only or private files will not work for anonymous visitors; upload a public copy instead. Put folder links in project Links, not media fields.

The site does not automatically sync folders or change Drive permissions. Large videos may need time for Drive processing. Drive controls its image and player availability; uploading optimized images gives the site its own copies.

## Files

- `index.html`: homepage and interaction
- `media.js`: shared media URL handling
- `content.json`: published portfolio content
- `admin/index.html`: editor and login
- `admin/auth.json`: encrypted login configuration, generated during setup
- `vercel.json`: fresh content/admin response headers

To preview locally: `python3 -m http.server 8000`. Open `/admin/`. Local preview can edit GitHub when given a real token; use an isolated test repository for tests. The publication check verifies the origin hosting the editor.
