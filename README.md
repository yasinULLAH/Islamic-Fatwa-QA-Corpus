# Islamic Fatwa Q&A Corpus (Urdu & English)

A structured, multi-institution collection of **Islamic jurisprudence (Fatawa / Q&A)** datasets organized in descriptive per-institution folders, ready for **search engines, NLP research, RAG pipelines, and Islamic Q&A chatbots**.

> **Licensing & legal:** code is [MIT](./LICENSE), the compilation is CC BY-NC-SA 4.0, and all fatwa texts remain © their respective institutions, included for non-commercial education and research. Collection was `robots.txt`-compliant and honoured Content-Signals. Read the full [License, Copyright & Legal Notices](#license-copyright--legal-notices) before reuse.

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

---

---

---
