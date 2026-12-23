# Set up your GitHub profile

1. Sign in to the account whose exact username is **ShreyansTiware**. This profile was prepared for that username as requested. Your earlier OmniAgent repository used a different username. If your actual profile username differs, change the username in `scripts/update-stats.mjs`, the README link, and the SVG header before publishing.
2. Create a **public** repository named **ShreyansTiware** in that account. A profile README requires the repository name to match the account username. If it already exists, back it up and merge these files instead of replacing unrelated content.
3. Extract the ZIP. Upload the contents of `ShreyansTiware-profile` into the repository root, preserving the `assets`, `scripts`, and `.github/workflows` folders. README.md must be at the root, not inside another folder. Your default branch should be `main` to match the workflow.
4. If uploading through GitHub's website does not include the hidden `.github` folder, use **Add file → Create new file** and name it `.github/workflows/stats.yml`. Copy the complete workflow from the supplied file.
5. Open **Settings → Actions → General → Workflow permissions**, select **Read and write permissions**, and save if your repository settings restrict writes. Branch rules must permit the workflow to push README updates. This workflow uses GitHub's built-in token. Do not put a password, personal token, or API key in these files.
6. Open **Actions → Update profile stats → Run workflow**. Wait for the green check, then refresh your profile. The stats section stays pending until a successful run. If the account is missing or the API fails, existing stats are retained and the run fails visibly.
7. The schedule runs daily around **03:23 UTC**, though GitHub can delay scheduled jobs. Schedules run from the default branch and may be disabled after 60 days of inactivity in a public repository. Re-enable the workflow if GitHub pauses it.

## What is included

- `README.md` contains the theme-aware picture, about section, skills, project placeholders and stats markers.
- `assets/terminal-dark.svg` and `assets/terminal-light.svg` contain the complete ASCII illustration and terminal text. No external images, fonts, scripts or trackers are loaded.
- `scripts/update-stats.mjs` obtains live public repository, star, follower and contribution counts.
- `.github/workflows/stats.yml` updates the stats on a schedule or manual run.

The illustration is derived from the image you supplied. It is not presented as a real photograph of you. The terminal card scales on narrow screens; the README includes selectable text for small screens and assistive technology. Expand the skills section to read the full list without zooming.

The three project entries intentionally remain “Coming soon”. Replace them only when you have actual projects to share. No experience, projects or numerical statistics have been invented.

## Metric definitions

Repositories and stars cover all owned public repositories, including forks, with pagination. Followers is the public follower count. Commit contributions use GitHub's contributions collection for its default preceding-year window and follow GitHub's contribution rules. This is not a lifetime commit count and does not promise private contribution coverage.

## References

- Profile setup: https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme
- Workflow schedule: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule
- API schema: https://docs.github.com/en/graphql/reference
