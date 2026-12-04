# Settings Jen makes

All in a web browser: the Cloudflare dashboard (dash.cloudflare.com) and github.com. No commands, anywhere. In the order they're needed. Cloudflare sometimes renames menus: if a name here doesn't match, pick the closest one or send Claude a screenshot.

## Session 0: put Feast Planner online (about 15 minutes)

**1. Merge the pull request** on github.com (the one Claude opens for session 0): open it, tap **Merge pull request**, then **Confirm merge**.

**2. Connect the repo to Cloudflare.** At dash.cloudflare.com:
1. In the left menu, open **Workers & Pages**, then tap **Create** (or **Create application**).
2. Choose **Import a repository** (under Workers), then **GitHub**. If asked, let Cloudflare see the **NoliCommoveri/Feast-Planner** repo.
3. Pick **Feast-Planner**. Set **Project name** to `feast-planner` exactly (it must match the repo's settings). Leave every other box as it is.
4. Tap **Create and deploy** (or **Save and deploy**). It takes a minute or two. From now on every merge on github.com deploys by itself.

**3. Add the ops password.** In the left menu: **Workers & Pages** → **feast-planner** → **Settings** → **Variables and Secrets** → **Add**.
- **Type**: **Secret**. **Variable name**: `OPS_TOKEN`. **Value**: a long random password (30+ letters and numbers; your password manager's "generate" works). Save it in your password manager: it signs you in to the ops page.
- Tap **Deploy**.

**4. Give it its address.** **Workers & Pages** → **feast-planner** → **Settings** → **Domains & Routes** → **Add** → **Custom domain**. Type `feast.immotus.app` and tap **Add domain**. It can take a few minutes to start working.

**5. Create the database.** In the left menu: **Storage & databases** → **D1 SQL database** → **Create Database**. Name it `feast-planner` and tap **Create**. On its page, copy the **Database ID** (a long string of letters, numbers and dashes) and send it to Claude. Claude adds it and opens a small pull request; merge it.

**6. Create the storage for photos.** **Storage & databases** → **R2 object storage** → **Overview** → **Create bucket**. Name it `feast-planner-files`, leave **Location** on **Automatic** and **Default storage class** on **Standard**, and tap **Create bucket**. (The first time, Cloudflare may ask to turn R2 on and add a payment method; the free allowance still applies.) Tell Claude it's done; nothing to copy. Claude connects it in the same small pull request as the database.

**7. Check it.**
- https://feast.immotus.app opens the prototype.
- https://feast.immotus.app/ops asks for the ops password; after it, the page says **Database is up to date** (once step 5's pull request is merged).

## Weekly Lifehack check (only if an issue asks)

Every Monday GitHub compares the rules copied from Lifehack with Lifehack's own. If an issue titled **Weekly check could not read Lifehack** appears, the check needs permission to read Lifehack:
1. On github.com, tap your picture (top right) → **Settings** → **Developer settings** (bottom of the left menu) → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. **Token name**: `Feast Planner Lifehack check`. **Expiration**: the longest offered. **Repository access**: **Only select repositories** → **Lifehack**. **Permissions** → **Repository permissions** → **Contents**: **Read-only**. Tap **Generate token** and copy it.
3. Open the **Feast-Planner** repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. **Name**: `LIFEHACK_READ_TOKEN`. **Secret**: the token. Tap **Add secret**, then close the issue.

## Later sessions

Added here when each session needs it: the Resend email key (session 1), Turnstile for the rating page (session 5b), an Anthropic key for reading Feast pages if Lifehack's isn't reused (session 3).
