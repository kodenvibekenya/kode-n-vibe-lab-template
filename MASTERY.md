# Lab Zero mastery contract

## Run the same grade locally

```sh
npm test
```

The untouched starter intentionally reports **1 pass / 3 fail**. A completed learning card reports **4 pass / 0 fail**.

## PASS requirements

One revision earns **PASS — NAILED IT** only when all four public check groups pass together:

1. the HTML keeps its metadata, linked stylesheet, `<main>` and learning-card `<article>`;
2. the browser title, single `<h1>` and introduction contain real learner content;
3. the unordered list contains exactly three meaningful goals; and
4. the required custom property, readable maximum width, visible keyboard focus and responsive grid CSS are complete.

The exact checks are visible in `test/mastery.test.mjs`. Read them to understand the contract. Do not delete, skip or weaken them.

## Receive the GitHub grade

The workflow runs when you push a branch matching `attempt/**`:

```sh
git switch -c attempt/lab-zero
npm test
git add index.html styles.css
git commit -m "Complete Lab Zero learning card"
git push -u origin attempt/lab-zero
```

Open **GitHub → Actions → Automated project grade → newest run**. Its summary reports either:

- **PASS — NAILED IT:** every required check passed for that commit; or
- **REVISE — KEEP BUILDING:** at least one check failed. Open the failed step, repair the smallest relevant issue, test locally and push again.

## Evidence to record

After the code commit passes, fill `SUBMISSION.md` with the repository URL, attempt branch, passing code commit SHA, successful Actions run URL and your explain-back. Never paste a password, access token, API key or private value.

PASS is evidence that the published automated checks passed on one commit. It does not prove authorship, complete accessibility, visual quality, understanding or production readiness. Open the page in a browser, use the keyboard and explain your choices too.
