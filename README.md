# Mo Liu · 刘陌

A bilingual personal site and lab website for Guangzhou Medical University. Open `index.html` in a browser to preview. All styles, fonts, images and scripts are local. No build step is required.

## GitHub Pages

1. For the account [liumoLM](https://github.com/liumoLM), use a repository called `liumolm.github.io`. GitHub requires lowercase letters in the site repository name.
2. Place this directory’s contents in the root of the `main` branch. The root should contain `index.html`, `assets/` and the other files alongside them.
3. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**. Select **main** and **/ (root)**, then save.
4. Once the Pages deployment succeeds, open [the site](https://liumolm.github.io/) and check both language versions.

GitHub documents [site creation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Editing

| Content | English | 简体中文 |
| --- | --- | --- |
| Profile, publications, background | `index.html` | `zh.html` |
| Research, people, tools, student inquiries | `lab.html` | `lab-zh.html` |

- Update the two language files together. Shared styles live in `style.css`. The mobile menu, language switch and publication filters use `site.js`.
- To add a publication, duplicate an `article` under `id="papers"` in both homepage files. Update the title, authors, journal, year and DOI. Set `data-topic` to 1 for cancer genomics, 2 for genome evolution or 3 for methods.
- To add a team member, copy a complete child `div` within the `people` list and edit the names and role in both lab files.
- To change the contact email, replace all occurrences across the four HTML files, including mail links.
- Replace `assets/mo-liu.jpg` to change the portrait. The circular framing is controlled by CSS.

## Replacing a publication screenshot

Save the new header as a PNG, preferably at least 1,080 pixels wide. Include the title and author line with a small white margin. Open [assets/publications](https://github.com/liumoLM/liumolm.github.io/tree/main/assets/publications), choose **Add file → Upload files**, upload the PNG under the exact filename below and commit the change to `main`. Both languages use the same file. The lab research illustrations are separate.

| Paper | Filename | Header source |
| --- | --- | --- |
| DrosGB | `drosgb.png` | [hLife](https://pmc.ncbi.nlm.nih.gov/articles/PMC13681706/) |
| RNA virus mutational signatures | `rna-viruses.png` | [Molecular Biology and Evolution](https://pmc.ncbi.nlm.nih.gov/articles/PMC11796089/) |
| Liver cancer atlas | `liver-cancer.png` | [Nature](https://doi.org/10.1038/s41586-024-07054-3) via a [public first-page reproduction](https://developer.cloud.tencent.com/article/2397531) |
| mSigHdp | `msighdp.png` | [NAR Genomics and Bioinformatics](https://pmc.ncbi.nlm.nih.gov/articles/PMC9869330/) |
| Topoisomerase IIα | `topoisomerase.png` | [PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC8795545/) |
| Signature-QBiC | `signature-qbic.png` | [Scientific Reports](https://pmc.ncbi.nlm.nih.gov/articles/PMC7870974/) |

The citation count, h-index and i10-index refer to the entire Google Scholar profile. To refresh them, update the numbers and date in the `scholar` section of both `index.html` and `zh.html`.

## Sources and artwork

The biography, contact details and team information draw on the [institute profile](https://sfhi.gzhmu.edu.cn/info/1156/3073.htm) and [graduate school faculty page](https://yjs.gzhmu.edu.cn/info/1797/24852.htm), which also supplies the portrait. The selection of papers draws on [Google Scholar](https://scholar.google.com/citations?hl=en&user=02CFfJsAAAAJ&view_op=list_works&sortby=pubdate) and the linked journal records.

The circular genome motifs and the lab research illustrations use simulated patterns. Publication headers are excerpts from the papers credited above. DM Sans and Source Serif 4 are included with their open font licenses under `assets/fonts/`.

