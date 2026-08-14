# Lab Zero — ship your first graded change

Lab Zero is a small, low-risk rehearsal for every KODE N VIBE graded lab. You will make a learning card, run the same checks that GitHub runs, push an attempt branch, and collect evidence of the result.

The starter is **supposed to say REVISE**. That first result proves the grader is working; it is not a punishment.

## What you will practise

- read a task before editing;
- make a small HTML and CSS change;
- run an automated grade locally;
- inspect exactly what Git will commit;
- push an `attempt/**` branch to GitHub; and
- find a PASS or REVISE result in GitHub Actions.

## Before you start

You need:

- Git (`git --version`);
- Node.js 22 or newer (`node --version`);
- a GitHub account with two-factor authentication enabled; and
- GitHub authentication configured on your computer.

Never put a password, access token, API key, or `.env` value in this project. GitHub will never need a token pasted into `SUBMISSION.md`.

## Know the files

| File | Why it exists |
| --- | --- |
| `index.html` | The page structure and learner content. |
| `styles.css` | The visual design and responsive rules. |
| `MASTERY.md` | The exact PASS contract and automatic-grade instructions. |
| `test/mastery.test.mjs` | The public rules used for the automatic grade. |
| `.github/workflows/mastery.yml` | Runs the grade after an attempt branch is pushed. |
| `SUBMISSION.md` | A template for recording your final evidence. |

The tests are visible so you can learn from them. Do not delete or weaken a test to make the result green; change the page so it meets the requirement.

## 1. Create your attempt branch

When this project is hosted as a GitHub template, choose **Use this template → Create a new repository**. Clone the repository URL GitHub gives you. Replace the example URL below with your real username and repository name:

```sh
git clone https://github.com/YOUR-USERNAME/YOUR-LAB-ZERO-REPOSITORY.git
cd YOUR-LAB-ZERO-REPOSITORY
git switch -c attempt/first-lab
```

`git switch -c` creates a new branch and moves you onto it. The `attempt/` prefix matters because the grading workflow listens for attempt branches and does not run on a direct push to `main`.

Check where you are:

```sh
git branch --show-current
```

Expected output:

```text
attempt/first-lab
```

## 2. Run the starter grade

```sh
npm test
```

Expected summary before you edit:

```text
# pass 1
# fail 3
```

Read the three failing messages. They point to the unfinished content and CSS. This is the local version of **REVISE — KEEP BUILDING**.

## 3. Type the HTML

Open `index.html`. Replace the unfinished heading, introduction, and three goals. You may use your own words. This is a complete example—type it yourself and replace `Amina` with your name:

```html
<h1 id="card-title">Amina’s first graded lab</h1>

<p class="intro" data-introduction>
  I am learning how a small code change becomes a graded GitHub submission.
</p>

<ul class="goals" aria-label="My learning goals">
  <li>Read the task before I start editing.</li>
  <li>Run the local grade before I push.</li>
  <li>Use feedback to improve one thing at a time.</li>
</ul>
```

Why we use these elements:

- `<h1>` names the page for people and assistive technology. A page should have one clear main heading.
- `<p>` holds a complete thought. `data-introduction` gives the grader a stable way to find this specific paragraph without changing its visual appearance.
- `<ul>` means the order of the three goals is not important; each `<li>` is one goal.
- `aria-label` gives the list a useful accessible name.

Also replace the unfinished `<title>` in `<head>`:

```html
<title>Amina’s Lab Zero learning card</title>
```

The `<title>` appears in the browser tab and helps people distinguish this page from other open tabs.

## 4. Type the CSS

Open `styles.css` and complete each numbered CSS comment.

Inside `:root`, add the accent colour:

```css
--accent: #6d28d9;
```

A custom property stores one reusable value. `var(--accent)` can then use the same purple in several rules.

Inside `.learning-card`, add:

```css
max-width: 42rem;
```

The maximum width stops long text lines from becoming tiring to read on a wide screen.

Complete the keyboard focus rule:

```css
a:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}
```

The outline shows keyboard users which link is active. `outline-offset` separates the ring from the link so it stays easy to see.

Finally, complete the responsive rule:

```css
@media (min-width: 40rem) {
  .goals {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

The goals remain one column on small screens. At `40rem` and above, three equal `1fr` tracks share the available width.

Open `index.html` in a browser. You should see a centred white learning card, purple accents, three goal panels, and a visible focus ring when you press <kbd>Tab</kbd>.

## 5. Reach PASS locally

Run the same command again:

```sh
npm test
```

Expected summary after every task is complete:

```text
# pass 4
# fail 0
```

If a check fails, read the message, fix the smallest relevant issue, and rerun the command. Do not edit the test.

## 6. Inspect and commit your change

```sh
git status --short
git diff -- index.html styles.css
git add index.html styles.css
git diff --staged
git commit -m "Complete Lab Zero learning card"
git push -u origin attempt/first-lab
```

Why this sequence matters:

- `git status --short` shows which files changed.
- `git diff` shows unstaged lines before you select them.
- `git add` copies only the named files into Git’s staging area.
- `git diff --staged` previews the exact snapshot you are about to commit.
- `git commit` saves that snapshot locally with a useful message.
- `git push` uploads the attempt branch so GitHub Actions can grade that commit.

Using explicit file names is safer while learning than staging the whole directory without inspecting it.

## 7. Read the GitHub grade

On GitHub:

1. open your repository;
2. select **Actions**;
3. open **Automated project grade**;
4. open the latest run for `attempt/first-lab`; and
5. read the job summary.

A complete submission shows **PASS — NAILED IT**, the tested commit SHA, and a successful result. A failed check shows **REVISE — KEEP BUILDING**. Open the failed step, make the smallest correction locally, commit, and push again.

GitHub Actions checks the published requirements for one commit. It does not prove authorship, visual quality in every browser, or complete understanding. You still need to open the page, use the keyboard, and explain your choices.

## 8. Record your evidence

After your code commit receives PASS, complete `SUBMISSION.md` with:

- your repository URL;
- the `attempt/first-lab` branch;
- the full SHA of the passing code commit;
- the URL of its GitHub Actions run; and
- a short explanation of what you learned.

Commit the evidence separately:

```sh
git add SUBMISSION.md
git diff --staged
git commit -m "Document Lab Zero submission evidence"
git push
```

The evidence should point to the earlier passing **code commit**. Never paste a secret or authentication value into the submission.
