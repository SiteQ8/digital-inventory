<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Digital inventory">
  </picture>
</p>
<!-- /logo -->

# Digital inventory

When someone dies, their family loses track of their accounts, photos, subscriptions and wallets, because nobody knows what exists or how to reach it. This tool lists the digital assets a person owns, who receives each one, what should happen to it and where the way in is kept. It then prints a sheet to keep with the will, and a guide for the family's first days.

It runs in the browser, in Arabic and English: [siteq8.github.io/digital-inventory](https://siteq8.github.io/digital-inventory/).

<img src="docs/about/shot-en.webp" width="100%" alt="The front page of the tool, with the printed sheet: a table of assets, what each needs, and who receives it">

<div dir="rtl">

## بالعربية

حين يتوفى شخص تضيع على أهله حساباته وصوره واشتراكاته ومحافظه، لأنهم لا يعرفون ما الذي يملكه ولا كيف يصلون إليه.

تجرد بهذه الأداة أصولك الرقمية، وتحدد من يستلم كل أصل وماذا تريد له وأين يجد المستلم طريقة الدخول، ثم تطبع ورقة تحفظها مع وصيتك ومعها دليل لأهلك في الأيام الأولى.

لا تطلب الأداة كلمة مرور ولا رمزا ولا رقم بطاقة وليس فيها حقل لها، ولا ترسل شيئا إلى أي خادم، ولا تفتي ولا تقسم تركة، وما له قيمة مالية يراجع فيه المختص الشرعي أو القانوني.

</div>

## What it does

- Lists 19 kinds of assets in 9 categories, from Apple and Google accounts to banks, crypto wallets, domains and devices.
- Shows what each service offers after a death, with a link to its official page and, where the page could be read, the date.
- Shows what the owner can prepare today, such as an Apple Legacy Contact or Google's Inactive Account Manager.
- Counts what is still missing for each asset. The inventory is complete when nothing is missing, a copy is saved and the sheet is printed.
- Prints the inventory and the family guide on two pages, in Arabic or English.
- Saves a copy encrypted with a passphrase the owner chooses (AES-256-GCM, PBKDF2-SHA-256, 600,000 rounds).
- Opens with no connection after the first visit, and can be added to a phone's home screen.

## What it does not do

- It never asks for a password, a code, a recovery phrase or a card number. The inventory has no field for one, and the page warns when typed text looks like one.
- It sends nothing to any server. There is no account and no tracking, and the content security policy of the page forbids every connection.
- It gives no religious ruling and divides no estate. Anything with money value goes to a qualified adviser.

## Running it

The site is static files in `docs/`, with no build step and no dependencies. `docs/index.html` is the front page and `docs/app.html` is the tool.

```sh
npm run serve            # http://localhost:8899
npm test                 # 20 tests, no dependencies
node scripts/ui.mjs      # walks both pages in a browser (needs Playwright)
node scripts/stamp.mjs   # after any change under docs/, refreshes the offline copy
```

The tests fail when the two languages differ in keys, an Arabic sentence carries a full stop before its end, the page code names a network call, the inventory gains a field that could hold a secret, a service entry lacks its official source, the offline copy is out of date, or a colour or duration appears outside the design tokens.

## Sources

The services were read on 11 November 2026. Each entry in `docs/assets/js/engine/catalog.js` carries a level: `read` (the official page was read), `link` (the page exists but could not be read on that date, so the entry says only what its title states) or `advice` (general practice, no single source). Providers change these routes, so the page asks the reader to check the source.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Digital inventory is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The next edition of the book takes what companies offer the heirs from the lines of this tool, and each line links to the official page to go back to when a company changes something. It adds:

- What ten services, from Apple to Telegram, offer the heirs after a death, and what the owner can prepare in each today (chapter 10, Data Protection and Privacy Engineering)
- An inventory sheet the reader fills in for a home, with no place on it for a password or a code (chapter 10, Data Protection and Privacy Engineering)
- A guide for the family in the first days, with a warning about fraudsters who follow death notices and ask for a code (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/digital-inventory/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أداة تجرد بها الأسرة حساباتها وأجهزتها، فتحدد من يستلم كل أصل وماذا يراد له وأين حفظت طريقة الدخول إليه، ثم تطبع ورقة تحفظ مع الوصية ودليلا للأهل.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

ما تتيحه الشركات للورثة تأخذه الطبعة التالية من الكتاب من سطور هذه الأداة، ومع كل سطر رابط الصفحة الرسمية التي يرجع إليها إذا غيرت الشركة شيئا.

- ما تتيحه عشر خدمات للورثة بعد الوفاة، من Apple إلى Telegram، وما يجهزه صاحب الحساب اليوم في كل منها (الفصل 11، أمن البيانات والخصوصية)
- ورقة جرد يملؤها القارئ لبيته، وليس فيها موضع لكلمة مرور ولا رمز (الفصل 11، أمن البيانات والخصوصية)
- دليل الأيام الأولى للأهل، ومنه الحذر ممن يتتبعون أخبار الوفيات ويطلبون رمزا أو تحويلا (الفصل 17، العنصر البشري والتوعية الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/digital-inventory/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT for the code. The fonts are under the SIL Open Font License, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
