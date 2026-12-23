# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Digital inventory

<!-- film -->
![Ten seconds of the digital inventory: its owner chooses who receives the Google account, writes where the way in is kept, and prints the sheet](docs/about/flow-en.gif)

The family’s accounts and devices and who receives them, on a sheet to keep with the will.

**[Open it](https://siteq8.github.io/digital-inventory/)** | [How it works](https://siteq8.github.io/digital-inventory/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

When someone dies, their family loses track of their accounts, photos, subscriptions and wallets, because nobody knows what exists or how to reach it. This tool lists the digital assets a person owns, who receives each one, what should happen to it and where the way in is kept. It then prints a sheet to keep with the will, and a guide for the family's first days.

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من الجرد الرقمي، يختار صاحبه من يستلم حساب Google ويكتب أين يجد طريقة الدخول، ثم تظهر الورقة المطبوعة](docs/about/flow.gif)

حسابات العائلة وأجهزتها ومن يستلمها، في ورقة تحفظ مع الوصية.

**[افتحها](https://siteq8.github.io/digital-inventory/)** | [شرحها](https://siteq8.github.io/digital-inventory/about/)
<!-- /film-ar -->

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
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

In my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), the chapter on data protection takes the blank sheet and what each company offers the heirs. The chapter on people takes the guide for the first days.

Digital inventory is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## في كتابي

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يأخذ فصل أمن البيانات والخصوصية في كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) ورقة الجرد وما تتيحه الشركات للورثة، ويأخذ فصل العنصر البشري والتوعية الأمنية دليل الأيام الأولى.

الجرد الرقمي من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT for the code. The fonts are under the SIL Open Font License, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
