# Islamic Fatwa Q&A Corpus (Urdu & English)

A structured, multi-institution collection of **Islamic jurisprudence (Fatawa / Q&A)** datasets organized in descriptive per-institution folders, ready for **search engines, NLP research, RAG pipelines, and Islamic Q&A chatbots**.

> **Licensing & legal:** code is [MIT](./LICENSE), the compilation is CC BY-NC-SA 4.0, and all fatwa texts remain © their respective institutions, included for non-commercial education and research. Collection was `robots.txt`-compliant and honoured Content-Signals. Read the full [License, Copyright & Legal Notices](#license-copyright--legal-notices) before reuse.

> **Free use only, and a request for du'ā:** this corpus is shared for free apps, free websites, free research and free teaching — not for paid apps, subscriptions, paywalls or anything sold. We ask every user to make du'ā for the compilers and the institutions, and to keep the ṣalawāt line in their credits: **اللهم صلِّ على محمدٍ وعلى آل محمد**. Read [Copyright & Free-Use Request](./USAGE.md) for the full terms and copy-paste credit snippets.

---

<!-- README_STATS_START -->
*Last auto-updated on **2026-12-16 10:06:11 UTC***

## Corpus Overview & Counts Summary

| Metric | Value | Details |
| --- | ---: | --- |
| **Dataset Projects Tracked** | **`38`** | **`38`** completed · **`0`** in progress · **`0`** not started (+ `1` shared hub) |
| **Completed Q&A / Fatwa Records** | **`555,867`** | Committed & verified across `38` completed institutions |
| **Remaining Planned Records** | **`0`** | All sources complete |
| **Projected Total Corpus** | **`555,867`** | Completed + Remaining across all `38` sources |
| **Dataset Size (`.json` + `.jsonl`)** | **`3.75 GB`** | `4,028,989,126` bytes tracked under Git LFS |

### Breakdown by Sect & Fiqh

| Sect / Movement | Fiqh | Sources | Completed Sources | Completed Records | Share | Remaining | Dataset Size |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Deobandi** | Hanafi | 20 | 20 | **182,325** | 32.8% | 0 | 1.15 GB |
| **Salafi / Ahl-e-Hadees** | none | 10 | 10 | **143,010** | 25.7% | 0 | 1.21 GB |
| **Sunni (Multi-Madhab)** | Multi | 1 | 1 | **97,641** | 17.6% | 0 | 497.99 MB |
| **Sunni (Multi-Madhab)** | Multi-Madhab | 2 | 2 | **96,677** | 17.4% | 0 | 645.33 MB |
| **Sunni (Multi-Scholar)** | Multi | 1 | 1 | **17,075** | 3.1% | 0 | 110.98 MB |
| **Barelvi (Ahle Sunnat)** | Hanafi | 2 | 2 | **16,730** | 3.0% | 0 | 164.94 MB |
| **Sunni (Multi-Madhab)** | Hanafi / Shafi'i / Maliki | 1 | 1 | **1,939** | 0.3% | 0 | 10.54 MB |
| **Sunni (Hanafi)** | Hanafi | 1 | 1 | **470** | 0.1% | 0 | 1.69 MB |
| **Total** | — | **38** | **38** | **555,867** | **100.0%** | **0** | **3.75 GB** |

### Breakdown by Language & Content Format (Completed Records)

| Category | Bucket | Records | Share | Notes |
| --- | --- | ---: | ---: | --- |
| Language | English (`en`) | **211,339** | 38.0% | — |
| Language | Urdu (`ur`) | **183,828** | 33.1% | — |
| Language | ar | **138,528** | 24.9% | — |
| Language | fr | **7,867** | 1.4% | — |
| Language | id | **5,974** | 1.1% | — |
| Language | tr | **3,439** | 0.6% | — |
| Format | Full Text Q&A (`question` + `answer`) | **547,277** | 98.5% | Ready directly for RAG, search & embeddings |
| Format | Scanned PDF (`is_pdf: true`, `pdf_url`) | **3,342** | 0.6% | PDF URL + title/metadata (Jamia Binoria, Darul Uloom Karachi, etc.) |
| Format | Text Question + JPG Answer (`is_image: true`) | **356** | 0.1% | Text question + `answer_image_url` (Al-Jamiatul Ashrafia) |

---

## All Institutions & Datasets Directory

| Folder | Institution & Location | Sect | Fiqh | Lang | Status | Completed | Remaining | Dataset Size |
| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: |
| [`jamia_uloom_islamia_banuri_town_karachi/`](./jamia_uloom_islamia_banuri_town_karachi/) | Jamia Uloom-ul-Islamia Allama Muhammad Yousuf Banuri Town (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **68,830** | 0 | 499.09 MB |
| [`darulifta_ahlesunnat_dawateislami_fatwaqa/`](./darulifta_ahlesunnat_dawateislami_fatwaqa/) | Darul Ifta Ahlesunnat (Dawat-e-Islami) (Karachi, Pakistan (HQ)) | **Barelvi (Ahle Sunnat)** | Hanafi | `ur`, `en` | `completed` | **14,314** | 0 | 150.79 MB |
| [`darulifta_al_ikhlas_karachi/`](./darulifta_al_ikhlas_karachi/) | Darulifta Al-Ikhlas (Gulshan-e-Iqbal, Karachi, Pakistan) | **Deobandi** | Hanafi | `ur`, `en` | `completed` | **14,731** | 0 | 96.91 MB |
| [`darul_uloom_deoband/`](./darul_uloom_deoband/) | Darul Uloom Deoband — Darul Ifta (Deoband, UP, India) | **Deobandi** | Hanafi | `ur`, `en` | `completed` | **35,932** | 0 | 111.31 MB |
| [`jamia_binoria_aalamia_onlinefatawa/`](./jamia_binoria_aalamia_onlinefatawa/) | Darul Ifta Jamia Binoria Aalamia (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur`, `en` | `completed` | **16,935** | 0 | 104.47 MB |
| [`jamia_darul_uloom_karachi/`](./jamia_darul_uloom_karachi/) | Darul Ifta Jamia Darul Uloom Karachi (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **1,035** | 0 | 1.39 MB |
| [`jamia_ashrafia_lahore/`](./jamia_ashrafia_lahore/) | Darul Ifta Jamia Ashrafia Lahore (Lahore, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **983** | 0 | 4.67 MB |
| [`darul_uloom_waqf_deoband/`](./darul_uloom_waqf_deoband/) | Darul Ifta Darul Uloom Waqf Deoband (Deoband, UP, India) | **Deobandi** | Hanafi | `ur` | `completed` | **825** | 0 | 3.49 MB |
| [`darul_ifta_sadiqabad/`](./darul_ifta_sadiqabad/) | Darul Ifta Sadiqabad (Sadiqabad, Punjab, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **91** | 0 | 118.21 KB |
| [`jamia_khairul_madaris_multan/`](./jamia_khairul_madaris_multan/) | Darul Ifta Jamia Khair-ul-Madaris (Multan, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **56** | 0 | 75.18 KB |
| [`jamia_ashraful_madaris_karachi/`](./jamia_ashraful_madaris_karachi/) | Darul Ifta Jamia Ashraful Madaris (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **32** | 0 | 42.49 KB |
| [`jamia_darul_uloom_yaseenul_quran_karachi/`](./jamia_darul_uloom_yaseenul_quran_karachi/) | Darul Ifta Jamia Darul Uloom Yaseenul Quran (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **28** | 0 | 37.77 KB |
| [`darul_uloom_haqqania_akora_khattak/`](./darul_uloom_haqqania_akora_khattak/) | Darul Ifta Darul Uloom Haqqania (Akora Khattak, KP, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **6** | 0 | 7.47 KB |
| [`darulifta_info_multi_darulifta/`](./darulifta_info_multi_darulifta/) | *Darulifta.info Multi-Institution Hub (Multi-Institution Dataset)* | Deobandi | Hanafi | `ur` | `completed` *(shared hub)* | *19,991* | *0* | *57.14 MB* |
| [`jamia_farooqia_karachi/`](./jamia_farooqia_karachi/) | Darul Ifta Jamia Farooqia (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **3,861** | 0 | 25.62 MB |
| [`jamia_usmania_peshawar/`](./jamia_usmania_peshawar/) | Darul Ifta Jamia Usmania (Peshawar, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **7,613** | 0 | 53.67 MB |
| [`almuftionline_jamiatur_rasheed_karachi/`](./almuftionline_jamiatur_rasheed_karachi/) | Al Mufti Online — Darul Ifta Jamiatur Rasheed (Karachi, Pakistan) | **Deobandi** | Hanafi | `ur` | `completed` | **16,429** | 0 | 176.29 MB |
| [`askmahad_mahad_ul_faqeer_jhang/`](./askmahad_mahad_ul_faqeer_jhang/) | Ask Mahad — Mahad-ul-Faqeer Al-Islami (Jhang, Pakistan) | **Deobandi** | Hanafi | `ur`, `en` | `completed` | **3,029** | 0 | 15.09 MB |
| [`al_jamiatul_ashrafia_mubarakpur/`](./al_jamiatul_ashrafia_mubarakpur/) | Darul Ifta Al-Jamiatul Ashrafia (Mubarakpur, Azamgarh, UP, India) | **Barelvi (Ahle Sunnat)** | Hanafi | `ur`, `en` | `completed` | **2,416** | 0 | 14.14 MB |
| [`islamqa_org_hub/`](./islamqa_org_hub/) | IslamQA.org — Multi-Madhab Fatwa Hub (Global aggregator (47 Darul Iftas)) | **Sunni (Multi-Madhab)** | Multi | `en` | `completed` | **97,641** | 0 | 497.99 MB |
| [`darul_ifta_birmingham/`](./darul_ifta_birmingham/) | Darul Ifta Birmingham (Birmingham, United Kingdom) | **Deobandi** | Hanafi | `en` | `completed` | **9,547** | 0 | 65.79 MB |
| [`islamqa_info_urdu/`](./islamqa_info_urdu/) | Islam Q&A — Urdu (islamqa.info) (Global (Salafi / Ahl-e-Hadees)) | **Salafi / Ahl-e-Hadees** | none | `ur` | `completed` | **9,069** | 0 | 117.04 MB |
| [`seekersguidance_answers/`](./seekersguidance_answers/) | SeekersGuidance Answers (Global (Hanafi + Shafi'i scholars)) | **Sunni (Multi-Scholar)** | Multi | `en` | `completed` | **17,075** | 0 | 110.98 MB |
| [`jamiat_ulama_kzn/`](./jamiat_ulama_kzn/) | Jamiatul Ulama KZN — Fatwa Department (Durban, South Africa) | **Deobandi** | Hanafi | `en` | `completed` | **1,537** | 0 | 12.45 MB |
| [`darulfiqh_com/`](./darulfiqh_com/) | Darul Fiqh (Mufti Faraz Adam) (United Kingdom) | **Sunni (Hanafi)** | Hanafi | `en` | `completed` | **470** | 0 | 1.69 MB |
| [`assimalhakeem_net/`](./assimalhakeem_net/) | Sheikh Assim Al-Hakeem (Jeddah, Saudi Arabia (Global English Q&A)) | **Salafi / Ahl-e-Hadees** | none | `en` | `completed` | **25,297** | 0 | 71.74 MB |
| [`islamqa_info_english/`](./islamqa_info_english/) | Islam Q&A — English (islamqa.info) (Global (Salafi / Ahl-e-Hadees)) | **Salafi / Ahl-e-Hadees** | none | `en` | `completed` | **15,834** | 0 | 141.28 MB |
| [`mathabah_org/`](./mathabah_org/) | Mathabah Institute (Mufti Yusuf Badat) (Toronto, Canada) | **Deobandi** | Hanafi | `en` | `completed` | **706** | 0 | 5.55 MB |
| [`dar_alifta_org/`](./dar_alifta_org/) | Dar al-Ifta al-Misriyyah (English) (Cairo, Egypt) | **Sunni (Multi-Madhab)** | Hanafi / Shafi'i / Maliki | `en` | `completed` | **1,939** | 0 | 10.54 MB |
| [`islamweb_english/`](./islamweb_english/) | IslamWeb Fatwa Center — English (Doha, Qatar (Global English Q&A)) | **Sunni (Multi-Madhab)** | Multi-Madhab | `en` | `completed` | **29,182** | 0 | 168.54 MB |
| [`fatwa_online_com/`](./fatwa_online_com/) | Fatwa-Online (Global (Salafi / Ahl-e-Hadees English)) | **Salafi / Ahl-e-Hadees** | none | `en` | `completed` | **1,978** | 0 | 5.06 MB |
| [`binbaz_org_sa/`](./binbaz_org_sa/) | Shaykh Ibn Baz Official Archive (Saudi Arabia (binbaz.org.sa)) | **Salafi / Ahl-e-Hadees** | none | `ar` | `completed` | **24,133** | 0 | 119.92 MB |
| [`binothaimeen_net/`](./binothaimeen_net/) | Shaykh Ibn Uthaymeen Official Archive (Saudi Arabia (binothaimeen.net)) | **Salafi / Ahl-e-Hadees** | none | `ar` | `completed` | **16,793** | 0 | 227.25 MB |
| [`islamqa_info_arabic/`](./islamqa_info_arabic/) | Islam Q&A — Arabic (islamqa.info) (Global (Salafi / Ahl-e-Hadees)) | **Salafi / Ahl-e-Hadees** | none | `ar` | `completed` | **32,626** | 0 | 389.32 MB |
| [`islamqa_info_french/`](./islamqa_info_french/) | Islam Q&A — French (islamqa.info) (Global (Salafi / Ahl-e-Hadees)) | **Salafi / Ahl-e-Hadees** | none | `fr` | `completed` | **7,867** | 0 | 69.93 MB |
| [`islamqa_info_indonesian/`](./islamqa_info_indonesian/) | Islam Q&A — Indonesian (islamqa.info) (Global (Salafi / Ahl-e-Hadees)) | **Salafi / Ahl-e-Hadees** | none | `id` | `completed` | **5,974** | 0 | 61.51 MB |
| [`islamqa_info_turkish/`](./islamqa_info_turkish/) | Islam Q&A — Turkish (islamqa.info) (Global (Salafi / Ahl-e-Hadees)) | **Salafi / Ahl-e-Hadees** | none | `tr` | `completed` | **3,439** | 0 | 31.05 MB |
| [`sabeel_ur_rashad_bangalore/`](./sabeel_ur_rashad_bangalore/) | Darul Uloom Sabeel-ur-Rashad — Bangalore (Bangalore, India) | **Deobandi** | Hanafi | `ur` | `completed` | **119** | 0 | 729.78 KB |
| [`islamweb_arabic/`](./islamweb_arabic/) | IslamWeb Fatwa Center — Arabic (Doha, Qatar (Global Arabic Q&A)) | **Sunni (Multi-Madhab)** | Multi-Madhab | `ar` | `completed` | **67,495** | 0 | 476.79 MB |
| **Total (`38` datasets)** | **All Unique Institutions + IslamQA.org Hub** | — | — | `ur`, `en` | **`38` done** | **555,867** | **0** | **3.75 GB** |
<!-- README_STATS_END -->

---

## Using the Corpus for Chatbots, RAG & AI

### 1. Streaming All Datasets into a Unified Schema with Sect & Fiqh Metadata (Python)

```python
import json
from pathlib import Path

SOURCES = {
    "banuri_town": {
        "path": Path("jamia_uloom_islamia_banuri_town_karachi/banuri_qa.jsonl"),
        "institution": "Jamia Uloom-ul-Islamia Banuri Town, Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "fatwaqa_dawateislami": {
        "path": Path("darulifta_ahlesunnat_dawateislami_fatwaqa/fatwaqa_qa.jsonl"),
        "institution": "Darul Ifta Ahlesunnat (Dawat-e-Islami)",
        "sect": "Barelvi (Ahle Sunnat)",
        "fiqh": "Hanafi",
    },
    "al_ikhlas_karachi": {
        "path": Path("darulifta_al_ikhlas_karachi/alikhlasonline_qa.jsonl"),
        "institution": "Darulifta Al-Ikhlas, Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "darul_uloom_deoband": {
        "path": Path("darul_uloom_deoband/darulifta_deoband_qa.jsonl"),
        "institution": "Darul Uloom Deoband, India",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_binoria_onlinefatawa": {
        "path": Path("jamia_binoria_aalamia_onlinefatawa/onlinefatawa_qa.jsonl"),
        "institution": "Darul Ifta Jamia Binoria Aalamia, Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_darul_uloom_karachi": {
        "path": Path("jamia_darul_uloom_karachi/darululoomkarachi_qa.jsonl"),
        "institution": "Darul Ifta Jamia Darul Uloom Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_ashrafia_lahore": {
        "path": Path("jamia_ashrafia_lahore/ashrafia_lahore_qa.jsonl"),
        "institution": "Darul Ifta Jamia Ashrafia Lahore",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "darul_uloom_waqf_deoband": {
        "path": Path("darul_uloom_waqf_deoband/deobandw_qa.jsonl"),
        "institution": "Darul Uloom Waqf Deoband",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "darul_ifta_sadiqabad": {
        "path": Path("darul_ifta_sadiqabad/daruliftasadiqabad_qa.jsonl"),
        "institution": "Darul Ifta Sadiqabad",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_khairul_madaris_multan": {
        "path": Path("jamia_khairul_madaris_multan/khairulmadaris_qa.jsonl"),
        "institution": "Darul Ifta Jamia Khair-ul-Madaris Multan",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_ashraful_madaris_karachi": {
        "path": Path("jamia_ashraful_madaris_karachi/ashrafulmadaris_qa.jsonl"),
        "institution": "Darul Ifta Jamia Ashraful Madaris Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_yaseenul_quran_karachi": {
        "path": Path("jamia_darul_uloom_yaseenul_quran_karachi/yaseenulquran_qa.jsonl"),
        "institution": "Darul Ifta Jamia Darul Uloom Yaseenul Quran Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "darul_uloom_haqqania": {
        "path": Path("darul_uloom_haqqania_akora_khattak/haqqania_qa.jsonl"),
        "institution": "Darul Ifta Darul Uloom Haqqania Akora Khattak",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_farooqia_karachi": {
        "path": Path("jamia_farooqia_karachi/farooqia_qa.jsonl"),
        "institution": "Darul Ifta Jamia Farooqia Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "jamia_usmania_peshawar": {
        "path": Path("jamia_usmania_peshawar/usmaniapsh_qa.jsonl"),
        "institution": "Darul Ifta Jamia Usmania Peshawar",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "almuftionline_jamiatur_rasheed": {
        "path": Path("almuftionline_jamiatur_rasheed_karachi/almuftionline_qa.jsonl"),
        "institution": "Al Mufti Online — Darul Ifta Jamiatur Rasheed Karachi",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "askmahad_jhang": {
        "path": Path("askmahad_mahad_ul_faqeer_jhang/askmahad_qa.jsonl"),
        "institution": "Ask Mahad — Mahad-ul-Faqeer Al-Islami",
        "sect": "Deobandi",
        "fiqh": "Hanafi",
    },
    "al_jamiatul_ashrafia": {
        "path": Path("al_jamiatul_ashrafia_mubarakpur/aljamiatulashrafia_qa.jsonl"),
        "institution": "Darul Ifta Al-Jamiatul Ashrafia, Mubarakpur",
        "sect": "Barelvi (Ahle Sunnat)",
        "fiqh": "Hanafi",
    },
    "islamqa_org_hub": {
        "path": Path("islamqa_org_hub/islamqaorg_qa.jsonl"),
        "institution": "IslamQA.org (47 Multi-Madhab Darul Iftas)",
        "sect": "Sunni (Multi-Madhab)",
        "fiqh": "Multi",
    },
}

def iter_unified_fatwas():
    for source_name, meta in SOURCES.items():
        path = meta["path"]
        if not path.exists():
            continue
        with path.open("r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                rec = json.loads(line)
                category = rec.get("category") or " > ".join(rec.get("category_path", []))
                fatwa_id = rec.get("id") or rec.get("ref_no") or rec.get("fatwa_no") or rec.get("key")
                yield {
                    "doc_id": f"{source_name}:{rec.get('key', fatwa_id)}",
                    "source": source_name,
                    "institution": rec.get("institution") or meta["institution"],
                    "sect": rec.get("sect") or meta["sect"],
                    "fiqh": rec.get("fiqh") or meta["fiqh"],
                    "fatwa_id": str(fatwa_id),
                    "language": rec.get("language", "ur"),
                    "title": rec.get("title", ""),
                    "category": category,
                    "date": rec.get("date", ""),
                    "mufti": rec.get("mufti", ""),
                    "url": rec.get("url", ""),
                    "question": rec.get("question", ""),
                    "answer": rec.get("answer", ""),
                    "pdf_url": rec.get("pdf_url", ""),
                    "answer_image_url": rec.get("answer_image_url", ""),
                }
```

### 2. Recommended RAG Design for Islamic Q&A Chatbots

- **Filter by `sect`, `fiqh`, and `institution`:** The corpus spans **Deobandi**, **Barelvi (Ahle Sunnat)**, and **Sunni Multi-Madhab (Hanafi, Shafi'i, Maliki, Hanbali)** sources. Always store `sect`, `fiqh`, and `institution` in your vector DB metadata so users can filter by school of thought or compare clearly attributed answers.
- **Embed `title + question`:** Embed titles/questions for semantic matching while storing the full `answer`, `fatwa_id`, `mufti`, and `url` in metadata for grounded citations.
- **Multilingual / Urdu embeddings:** Pair hybrid BM25 + dense multilingual retrieval (`BAAI/bge-m3`, `intfloat/multilingual-e5-large`) to handle Urdu, Arabic quotations, Roman Urdu, and English queries cleanly.

---

## License, Copyright & Legal Notices

> **Summary:** the *code* is MIT-licensed; the *compilation layer* is CC BY-NC-SA 4.0; the *fatwa texts themselves* remain the property of the institutions that issued them and are reproduced here strictly for non-commercial education, research and reference. Everything is provided **as-is, without warranty**, nothing here constitutes a fatwa, legal advice or an official ruling, and any rights holder can have their material corrected or removed on request.

### 1. Licensing at a Glance

| Layer | Scope | Terms | Commercial use |
| --- | --- | --- | --- |
| **Viewer code** | `index.html` | **MIT** — see [`LICENSE`](./LICENSE) | Permitted, with copyright notice retained |
| **Compilation & metadata** | Selection, ordering, de-duplication, schema design, `status.json`, `repo_status.json`, README tables | **CC BY-NC-SA 4.0** | **Not permitted** without separate written permission |
| **Fatwa content** | `question`, `answer`, `title`, `mufti`, `date`, scans (`pdf_url`, `answer_image_url`) | **© respective Darul Ifta / institution — all rights reserved** | **Not permitted** without the institution's own consent |
| **Branding** | Project name, `summary.jpeg`, identity | **All rights reserved** | No licence granted |

**MIT (code).** Permission is hereby granted, free of charge, to any person obtaining a copy of the source code in this repository, to deal in it without restriction, including the rights to use, copy, modify, merge, publish, distribute, sublicense and sell copies, subject to the condition that the copyright notice and this permission notice are included in all copies or substantial portions. The code is provided "as is", without warranty of any kind. The full text is in [`LICENSE`](./LICENSE).

**CC BY-NC-SA 4.0 (compilation).** The original contribution of this project — deciding what to collect, how to normalise it, the unified schema, the catalogue and the accompanying documentation — is licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/). You may share and adapt that layer for non-commercial purposes provided you give appropriate credit, link to the licence, indicate changes, and license your own additions under the same terms.

**Scope limitation.** The CC licence applies **only** to the compilation layer described above. It does not purport to license, sublicense or transfer any rights in the underlying fatwa texts, which remain with their respective institutions. Where the two conflict, the rights of the original rights holder prevail.

### 2. Copyright & Ownership

- **No ownership is claimed** over any fatwa, question, answer, book excerpt, scan or image. All such material is the intellectual property of the institution, Darul Ifta or scholar that produced it.
- **Attribution is preserved per record.** Every row carries its `institution`, `mufti` (where published), `url`, `fatwa_id` and `date`, so downstream users can always trace an answer back to its authoritative source.
- **Only the original layer is asserted:** folder taxonomy, extraction/normalisation logic, schema, and documentation.
- **Corrections are welcome.** If a record misattributes an institution, scholar or reference number, report it (see §12) and it will be fixed promptly.

### 3. Ethical Collection, `robots.txt` & Content-Signals Compliance

Every dataset in this repository was assembled under a **robots.txt-first, minimum-footprint policy**. Concretely:

- **Public pages only.** No login-gated, members-only, paywalled, draft, deleted or leaked material is collected.
- **`robots.txt` is honoured per origin.** Every path listed under `Disallow` — including `/search`, `/api/`, `/admin`, `/wp-admin/`, `cgi-bin` and `*.pdf` binary paths where excluded — is never requested, and all URL discovery is sitemap-based rather than enumerated.
- **No access-control circumvention.** CAPTCHAs, managed challenges, authentication walls and anti-bot gates are never bypassed. Origins that block automated access are left alone (see `darulifta-deoband.com` below).
- **Content-Signals are respected.** Where an origin publishes `ai-train=no`, its content is **excluded from model training** and offered only for search, retrieval and reference use — the purpose the signal explicitly permits. Named AI crawlers that origins disallow (`GPTBot`, `ClaudeBot`, `CCBot`, `Bytespider`, `Google-Extended`, `Amazonbot`, `Applebot-Extended`, `Diffbot`, `omgili`, `anthropic-ai`, …) are **not** used by any script here.
- **Sitemap-first discovery.** URLs come from each site's own published `sitemap.xml`; nothing is guessed, enumerated or brute-forced.
- **Politeness by design.** At most `3` concurrent workers, adaptive randomised delays (`0.15`–`0.35 s`, escalating up to `15 s` under load), `30 s` timeouts, exponential backoff that honours `Retry-After`, and a circuit breaker that stops a run after `3` consecutive blocks.
- **Metadata over binaries.** PDF and JPEG answers are recorded as links (`pdf_url`, `answer_image_url`) rather than mirrored, so no bulk bandwidth is taken from the origin.

| Origin | `robots.txt` / signals observed | How this repository complies |
| --- | --- | --- |
| `darulifta.info` | `Content-Signal: search=yes, ai-train=no, use=reference`; named AI crawlers disallowed | Used only as a search/reference mirror (`37,961` records across 3 folders); excluded from training data |
| `www.fatwaqa.com` | `search=yes, ai-input=yes, ai-train=no, use=reference`; `Disallow: /search`, `/cgi-bin/` | `14,314` records from sitemap article URLs only; no search endpoints touched; training excluded |
| `farooqia.com` | `Content-Signal: search=yes, ai-train=no, use=reference`; named AI crawlers disallowed | `3,861` records; reference/RAG only; training excluded |
| `www.banuri.edu.pk` | `Allow: /`; `Disallow: /search/*`, `/api/`, `/*.pdf$` | `68,830` records from sitemap article pages; no API calls, no PDF retrieval |
| `usmaniapsh.com` | `Disallow: /admin`, `/darulifta/search_question` | `7,613` records; administrative and search form routes never requested |
| `alikhlasonline.com` | `Allow: /` | `14,731` records; low-concurrency crawl |
| `islamqa.org` | Standard WordPress exclusions (`/wp-admin/`, `xmlrpc.php`, `trackback`) | `97,641` records; only published fatwa pages |
| `almuftionline.com` | `Disallow:` (nothing blocked) | `16,429` records; adaptive delays retained regardless |
| `www.askmahad.org`, `aljamiatulashrafia.in` | No `robots.txt` served (`HTTP 404`) → default allow | `3,029` / `2,416` records; crawl kept minimal and rate-limited |
| `darulifta-deoband.com` | Origin bot protection (`HTTP 403`) | **Not crawled.** `35,932` records converted from an offline archive; no challenge, CAPTCHA or access control bypassed |
| `onlinefatawa.com`, `onlinedarulifta.com` | `HTTP 503` / question-form only, no public archive | **Not crawled.** Records obtained from the `darulifta.info` mirror instead |

If any origin changes its `robots.txt`, Content-Signal policy or terms, that policy governs the next run — the tables above describe the state observed at collection time and are reviewed whenever a scraper is re-executed.

### 4. Educational, Research & Non-Commercial Purpose

This project exists to **preserve and make searchable** publicly published Islamic jurisprudence for:

- academic and independent research in Islamic law, Urdu/English NLP and digital humanities;
- student and teacher study of comparative Fiqh across madhabs;
- development of **non-commercial** search engines, RAG pipelines and Q&A assistants that cite the original institution;
- archival redundancy, so published rulings remain accessible if a website goes offline.

It is **not** a commercial product, an official publication of any institution, or a replacement for the origin sites.

### 5. Permitted & Prohibited Uses

**Permitted**

- Reading, searching and quoting records with attribution to the issuing institution.
- Academic citation, teaching, and non-commercial research (including training/evaluation where the origin's `robots.txt` permits it).
- Building non-commercial RAG, chatbot or search tools that display the `url`, `institution` and `mufti` alongside each answer.
- Redistribution of the compilation for non-commercial purposes under CC BY-NC-SA 4.0.

**Prohibited**

- Selling, licensing, or monetising the datasets or any substantial portion of them without written permission from both this project and the originating institutions.
- Using content from origins that declare `ai-train=no` to train, fine-tune or distil a model.
- Altering, excerpting or re-attributing a fatwa in a way that changes its meaning or implies an institution endorsed your product, view or organisation.
- Removing or obscuring attribution, reference numbers or source URLs.
- Republishing the corpus wholesale in a way that substitutes for the original sites' traffic.
- Using the data to harass individuals, incite sectarian hostility, or misrepresent one school of thought as another.
- Circumventing the technical protections of any third-party website using code derived from this repository.

### 6. No Religious, Legal or Professional Advice — No Endorsement

A fatwa is a **contextual, scholarly opinion** issued in response to a specific question, and it is not a universal ruling. Nothing in this repository is:

- a substitute for consulting a qualified, living mufti about your own circumstances;
- legal, financial, medical or psychological advice;
- a statement by, on behalf of, or endorsed by any institution, Darul Ifta or scholar listed here.

**No affiliation or endorsement is implied** by the inclusion of an institution's name. Institutions are named solely for accurate attribution. Their trademarks and names remain theirs.

### 7. Accuracy & "As-Is" Data

The datasets are **machine-extracted and offered as-is**. Despite careful validation:

- HTML/OCR artefacts, truncated answers, duplicated entries or missing fields may exist;
- dates, reference numbers and mufti names may be incomplete or approximate;
- a record's presence does not imply it is current — rulings can be revised or withdrawn by the issuing institution;
- some records are metadata-only (PDF or image links) and contain no machine-readable answer text.

**Always verify against the original `url` before acting on any answer.** The maintainers are under no obligation to update, correct or keep the corpus current.

### 8. Disclaimer of Warranties

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THIS REPOSITORY AND ALL DATASETS, CODE AND DOCUMENTATION ARE PROVIDED **"AS IS" AND "AS AVAILABLE"**, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, TITLE, QUIET ENJOYMENT AND NON-INFRINGEMENT. NO WARRANTY IS GIVEN THAT THE DATA IS COMPLETE, ERROR-FREE, CURRENT, SECURE, OR THAT ITS USE WILL NOT INFRINGE THE RIGHTS OF ANY THIRD PARTY. YOU ASSUME THE ENTIRE RISK OF USING IT.

### 9. Limitation of Liability & Indemnification

TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL THE AUTHORS, MAINTAINERS OR CONTRIBUTORS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY — WHETHER IN CONTRACT, TORT, NEGLIGENCE OR OTHERWISE — ARISING FROM OR CONNECTED WITH THE DATA OR CODE, INCLUDING DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE OR EXEMPLARY DAMAGES, LOSS OF PROFITS, DATA, GOODWILL OR REPUTATION, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

You agree to **indemnify and hold harmless** the maintainers from any claim, demand or expense (including reasonable legal fees) arising from your use of the corpus in breach of this notice, or from your violation of any third party's rights.

Where a jurisdiction does not permit some of the exclusions above, they apply to the **maximum extent permitted** there, and the remaining provisions stay in force. Nothing here limits non-waivable rights you hold under mandatory law, including fair use, fair dealing, quotation and research exceptions.

### 10. Trademarks, Third-Party Links & No Affiliation

All institution names, marks, logos and titles referenced here belong to their respective owners and appear for identification and attribution only. Outbound `url` links point to third-party sites whose content, availability and privacy practices are outside this project's control; linking is not endorsement.

### 11. Personal Data & Privacy

- **Data minimisation:** only fields needed for scholarly use are stored (`question`, `answer`, `title`, `date`, `mufti`, `category`, `url`).
- **No enrichment:** no attempt is made to identify questioners, link records to individuals, or cross-reference external datasets.
- **Public origin:** where a questioner's name or contact detail appears, it is because the issuing institution published it on a public page; this project neither solicits nor adds such data.
- **No tracking:** the repository contains no analytics, telemetry or tracking code.
- **Redaction on request:** personal data can be redacted from a record without removing the fatwa itself — see §12.

### 12. Takedown, Correction & Notice-and-Removal Policy

This is a **voluntary, good-faith** policy: no legal action or formal notice is required to have material corrected or removed. Rights holders, institutions and individuals are asked to:

1. **Open an issue** at <https://github.com/yasinULLAH/Islamic-Fatwa-QA-Corpus/issues> titled `[TAKEDOWN] <institution or record>` (or `[CORRECTION]` / `[PRIVACY]`), identifying the affected folder, record `key`/`url`, or file and line.
2. **State the basis** briefly — copyright, attribution error, personal data, outdated ruling, or a `robots.txt`/terms change.
3. **Receive acknowledgement** within `5` working days, with verified removals typically applied within `72` hours.

On a valid request the affected records are removed (or redacted) from the live files, the change is recorded in the Git history so the removal is auditable, and — where the request reflects a source-wide policy change — the corresponding scraper is updated or retired so the material is not re-collected on the next run. Good-faith requests are honoured even where a legal defence might exist; the goal is to respect the scholarly institutions this corpus depends on.

### 13. Citation

If you use this corpus, please cite **both** the project and the original institution:

```bibtex
@misc{islamic_fatwa_qa_corpus,
  title        = {Islamic Fatwa Q\&A Corpus: A Multi-Institution Urdu \& English Fatwa Q\&A Dataset},
  author       = {{Islamic Fatwa Q\&A Corpus contributors}},
  year         = {2026},
  howpublished = {\url{https://github.com/yasinULLAH/Islamic-Fatwa-QA-Corpus}},
  note         = {Compiled from publicly published Fatawa; original texts \copyright\ their respective Darul Iftas}
}
```

> Islamic Fatwa Q&A Corpus contributors (2026). *Islamic Fatwa Q&A Corpus: A Multi-Institution Urdu & English Fatwa Q&A Dataset* [Data set]. GitHub. https://github.com/yasinULLAH/Islamic-Fatwa-QA-Corpus

Individual records should additionally cite the issuing institution and the record's `url`, which is always retained in the dataset.

### 14. Changes to This Notice & Contact

This notice is versioned alongside the code; material changes are recorded in Git history. It is a statement of project policy and intent, **not a contract**, and creates no obligation on the maintainers beyond the good-faith commitments described above. Questions, permissions and commercial licensing enquiries: open an issue at <https://github.com/yasinULLAH/Islamic-Fatwa-QA-Corpus/issues>.

*Notice version 1.0 — last reviewed 2026-12-14.*
