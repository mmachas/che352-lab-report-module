# CHE352 Lab Report Teaching Module

Open `index.html` in a browser. Choose a report type and quality level, then enable side-by-side comparison to see how passages correspond across examples.

Select underlined text or a figure caption with a click, Enter, or Space. The compact bottom bar shows the explanation and stays visible as you scroll. In comparison mode, the page title tucks away and the other report scrolls to the matching or related passage. On narrower screens, the report panels stack and include links for moving between them. Workshop prompts open from the controls.

Use **Hide sidebar** in the bottom bar to give the reports more width. **Show sidebar** brings the controls back.

To compare quality levels, select the same report type on both sides and set one to **Strong** and the other to **OK**. Select an underlined passage or figure caption to see a **Quality difference** note. The note also explains passages where the other example has no close match. Comparing the Strong Full Report with the Strong Memo shows **Genre difference** notes.

The Poor examples use the voice of a student submission. Select underlined passages to see rubric feedback on the gaps in reasoning, support, and reproducibility.

In the Strong Technical Memo, citations are numbered in first-use order and correspond to the memo's own reference list. Appendix Figure A1 in both Strong examples displays outlet conductivity through 30 seconds. The underlying traces retain their full duration.

## Publish to GitHub Pages

The module runs from static files. It can be a public GitHub Pages project site, with a link in Canvas for students. The Git ignore rules keep the Word exports, backups, and export tools out of the first commit. Review the selected files before publishing. Keep new figures in `assets/` and report content in `data/` so Git picks them up.

### First publish

1. Install GitHub Desktop and sign in to GitHub. In GitHub Desktop, choose **File → Add local repository** and select this project folder. If the folder has yet to be initialized, run `git init -b main` in PowerShell from this folder, then add it in Desktop. [GitHub Desktop download](https://desktop.github.com/) · [Add a local repository](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-a-repository-from-your-local-computer-to-github-desktop?platform=windows)
2. In **Changes**, review the files for the first commit. Expect `index.html`, `app.js`, `styles.css`, `assets/`, `data/`, `README.md`, `CHANGELOG.md`, `.gitignore`, and `.nojekyll`. Enter `feat: publish lab report teaching module` as the summary and click **Commit to main**. [Reviewing and committing changes](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop?platform=windows)
3. Click **Publish repository** in GitHub Desktop. For a public course resource, name it `che352-lab-report-module` and clear **Keep this code private**. Click **Publish repository**, then open the repository on GitHub. [Publishing from GitHub Desktop](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop?platform=windows)
4. In the repository on GitHub, open **Settings → Pages**. Set **Source** to **Deploy from a branch**, choose **main** and **/(root)**, then click **Save**. Once the deployment succeeds, use **Visit site** on that page to get the public link. For the suggested repository name, the address will be `https://YOUR-USERNAME.github.io/che352-lab-report-module/`. [Publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Project site addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

### Future updates

Edit the same local project folder and open `index.html` to preview. In GitHub Desktop, review the changed files, write a short commit summary such as `fix: clarify memo comparison guidance`, and click **Commit to main** and **Push origin**. For larger changes, work on a feature branch and merge it into `main` when ready. GitHub Pages republishes when `main` changes. Check the deployment under **Actions**, then refresh the same public link. [Committing and pushing changes](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop?platform=windows) · [GitHub Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
