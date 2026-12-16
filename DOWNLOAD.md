# Download the corpus

The Q&A datasets are **not committed to this repository**. They are published as versioned assets on the [Releases](../../releases) page — 1.92 GB across 555,867 records.

## How to get the data

1. Open the [`data-latest` release](../../releases/latest). It is updated in place, so the download links never change.
2. Download the `*_qa.jsonl` file(s) for the institutions you need.
3. Open [`index.html`](../index.html) in a browser and import the file(s) for offline, private, in-browser search. Nothing is uploaded anywhere.

Each release asset is `*_qa.jsonl` — UTF-8 **JSON Lines**, one complete record per line, which streams and imports cleanly. Every line is a self-contained JSON object with `url`, `title`, `question`, `answer`, `institution`, `sect`, `fiqh` and `language` fields.

## Datasets

| Folder | Institution | Sect | Fiqh | Lang | Records | Size | Files |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| [`islamqa_org_hub/`](./islamqa_org_hub/) | IslamQA.org — Multi-Madhab Fatwa Hub | Sunni (Multi-Madhab) | Multi | `en` | **97,641** | 248.95 MB | `islamqaorg_qa.jsonl` |
| [`jamia_uloom_islamia_banuri_town_karachi/`](./jamia_uloom_islamia_banuri_town_karachi/) | Jamia Uloom-ul-Islamia Allama Muhammad Yousuf Banuri Town | Deobandi | Hanafi | `ur` | **68,830** | 249.51 MB | `banuri_qa.jsonl` |
| [`islamweb_arabic/`](./islamweb_arabic/) | IslamWeb Fatwa Center — Arabic | Sunni (Multi-Madhab) | Multi-Madhab | `ar` | **67,495** | 234.44 MB | `islamweb_ar_qa.jsonl` |
| [`darul_uloom_deoband/`](./darul_uloom_deoband/) | Darul Uloom Deoband — Darul Ifta | Deobandi | Hanafi | `ur`, `en` | **35,932** | 55.64 MB | `darulifta_deoband_qa.jsonl` |
| [`islamqa_info_arabic/`](./islamqa_info_arabic/) | Islam Q&A — Arabic (islamqa.info) | Salafi / Ahl-e-Hadees | none | `ar` | **32,626** | 194.65 MB | `islamqainfoar_qa.jsonl` |
| [`islamweb_english/`](./islamweb_english/) | IslamWeb Fatwa Center — English | Sunni (Multi-Madhab) | Multi-Madhab | `en` | **29,182** | 82.61 MB | `islamweb_en_qa.jsonl` |
| [`assimalhakeem_net/`](./assimalhakeem_net/) | Sheikh Assim Al-Hakeem | Salafi / Ahl-e-Hadees | none | `en` | **25,297** | 35.86 MB | `assimalhakeem_qa.jsonl` |
| [`binbaz_org_sa/`](./binbaz_org_sa/) | Shaykh Ibn Baz Official Archive | Salafi / Ahl-e-Hadees | none | `ar` | **24,133** | 58.84 MB | `binbaz_qa.jsonl` |
| [`darulifta_info_multi_darulifta/`](./darulifta_info_multi_darulifta/) | Darulifta.info Multi-Institution Hub | Deobandi | Hanafi | `ur` | **19,991** | 57.14 MB | `darulifta_info_qa.jsonl` |
| [`seekersguidance_answers/`](./seekersguidance_answers/) | SeekersGuidance Answers | Sunni (Multi-Scholar) | Multi | `en` | **17,075** | 55.66 MB | `seekersguidance_qa.jsonl` |
| [`jamia_binoria_aalamia_onlinefatawa/`](./jamia_binoria_aalamia_onlinefatawa/) | Darul Ifta Jamia Binoria Aalamia | Deobandi | Hanafi | `ur`, `en` | **16,935** | 52.23 MB | `onlinefatawa_qa.jsonl` |
| [`binothaimeen_net/`](./binothaimeen_net/) | Shaykh Ibn Uthaymeen Official Archive | Salafi / Ahl-e-Hadees | none | `ar` | **16,793** | 113.13 MB | `binothaimeen_qa.jsonl` |
| [`almuftionline_jamiatur_rasheed_karachi/`](./almuftionline_jamiatur_rasheed_karachi/) | Al Mufti Online — Darul Ifta Jamiatur Rasheed | Deobandi | Hanafi | `ur` | **16,429** | 88.14 MB | `almuftionline_qa.jsonl` |
| [`islamqa_info_english/`](./islamqa_info_english/) | Islam Q&A — English (islamqa.info) | Salafi / Ahl-e-Hadees | none | `en` | **15,834** | 70.63 MB | `islamqainfoen_qa.jsonl` |
| [`darulifta_al_ikhlas_karachi/`](./darulifta_al_ikhlas_karachi/) | Darulifta Al-Ikhlas | Deobandi | Hanafi | `ur`, `en` | **14,731** | 48.45 MB | `alikhlasonline_qa.jsonl` |
| [`darulifta_ahlesunnat_dawateislami_fatwaqa/`](./darulifta_ahlesunnat_dawateislami_fatwaqa/) | Darul Ifta Ahlesunnat (Dawat-e-Islami) | Barelvi (Ahle Sunnat) | Hanafi | `ur`, `en` | **14,314** | 75.39 MB | `fatwaqa_qa.jsonl` |
| [`darul_ifta_birmingham/`](./darul_ifta_birmingham/) | Darul Ifta Birmingham | Deobandi | Hanafi | `en` | **9,547** | 32.89 MB | `daruliftabirmingham_qa.jsonl` |
| [`islamqa_info_urdu/`](./islamqa_info_urdu/) | Islam Q&A — Urdu (islamqa.info) | Salafi / Ahl-e-Hadees | none | `ur` | **9,069** | 58.51 MB | `islamqainfourdu_qa.jsonl` |
| [`islamqa_info_french/`](./islamqa_info_french/) | Islam Q&A — French (islamqa.info) | Salafi / Ahl-e-Hadees | none | `fr` | **7,867** | 34.96 MB | `islamqainfofr_qa.jsonl` |
| [`jamia_usmania_peshawar/`](./jamia_usmania_peshawar/) | Darul Ifta Jamia Usmania | Deobandi | Hanafi | `ur` | **7,613** | 26.83 MB | `usmaniapsh_qa.jsonl` |
| [`islamqa_info_indonesian/`](./islamqa_info_indonesian/) | Islam Q&A — Indonesian (islamqa.info) | Salafi / Ahl-e-Hadees | none | `id` | **5,974** | 30.75 MB | `islamqainfoid_qa.jsonl` |
| [`jamia_farooqia_karachi/`](./jamia_farooqia_karachi/) | Darul Ifta Jamia Farooqia | Deobandi | Hanafi | `ur` | **3,861** | 12.81 MB | `farooqia_qa.jsonl` |
| [`islamqa_info_turkish/`](./islamqa_info_turkish/) | Islam Q&A — Turkish (islamqa.info) | Salafi / Ahl-e-Hadees | none | `tr` | **3,439** | 15.52 MB | `islamqainfotr_qa.jsonl` |
| [`askmahad_mahad_ul_faqeer_jhang/`](./askmahad_mahad_ul_faqeer_jhang/) | Ask Mahad — Mahad-ul-Faqeer Al-Islami | Deobandi | Hanafi | `ur`, `en` | **3,029** | 7.54 MB | `askmahad_qa.jsonl` |
| [`al_jamiatul_ashrafia_mubarakpur/`](./al_jamiatul_ashrafia_mubarakpur/) | Darul Ifta Al-Jamiatul Ashrafia | Barelvi (Ahle Sunnat) | Hanafi | `ur`, `en` | **2,416** | 7.07 MB | `aljamiatulashrafia_qa.jsonl` |
| [`fatwa_online_com/`](./fatwa_online_com/) | Fatwa-Online | Salafi / Ahl-e-Hadees | none | `en` | **1,978** | 2.45 MB | `fatwaonline_qa.jsonl` |
| [`dar_alifta_org/`](./dar_alifta_org/) | Dar al-Ifta al-Misriyyah (English) | Sunni (Multi-Madhab) | Hanafi / Shafi'i / Maliki | `en` | **1,939** | 5.20 MB | `daralifta_qa.jsonl` |
| [`jamiat_ulama_kzn/`](./jamiat_ulama_kzn/) | Jamiatul Ulama KZN — Fatwa Department | Deobandi | Hanafi | `en` | **1,537** | 6.23 MB | `jamiatkzn_qa.jsonl` |
| [`jamia_darul_uloom_karachi/`](./jamia_darul_uloom_karachi/) | Darul Ifta Jamia Darul Uloom Karachi | Deobandi | Hanafi | `ur` | **1,035** | 710.67 KB | `darululoomkarachi_qa.jsonl` |
| [`jamia_ashrafia_lahore/`](./jamia_ashrafia_lahore/) | Darul Ifta Jamia Ashrafia Lahore | Deobandi | Hanafi | `ur` | **983** | 2.34 MB | `ashrafia_lahore_qa.jsonl` |
| [`darul_uloom_waqf_deoband/`](./darul_uloom_waqf_deoband/) | Darul Ifta Darul Uloom Waqf Deoband | Deobandi | Hanafi | `ur` | **825** | 1.74 MB | `deobandw_qa.jsonl` |
| [`mathabah_org/`](./mathabah_org/) | Mathabah Institute (Mufti Yusuf Badat) | Deobandi | Hanafi | `en` | **706** | 2.77 MB | `mathabah_qa.jsonl` |
| [`darulfiqh_com/`](./darulfiqh_com/) | Darul Fiqh (Mufti Faraz Adam) | Sunni (Hanafi) | Hanafi | `en` | **470** | 864.29 KB | `darulfiqh_qa.jsonl` |
| [`sabeel_ur_rashad_bangalore/`](./sabeel_ur_rashad_bangalore/) | Darul Uloom Sabeel-ur-Rashad — Bangalore | Deobandi | Hanafi | `ur` | **119** | 359.31 KB | `sabeel_qa.jsonl` |
| [`darul_ifta_sadiqabad/`](./darul_ifta_sadiqabad/) | Darul Ifta Sadiqabad | Deobandi | Hanafi | `ur` | **91** | 59.06 KB | `daruliftasadiqabad_qa.jsonl` |
| [`jamia_khairul_madaris_multan/`](./jamia_khairul_madaris_multan/) | Darul Ifta Jamia Khair-ul-Madaris | Deobandi | Hanafi | `ur` | **56** | 37.56 KB | `khairulmadaris_qa.jsonl` |
| [`jamia_ashraful_madaris_karachi/`](./jamia_ashraful_madaris_karachi/) | Darul Ifta Jamia Ashraful Madaris | Deobandi | Hanafi | `ur` | **32** | 21.23 KB | `ashrafulmadaris_qa.jsonl` |
| [`jamia_darul_uloom_yaseenul_quran_karachi/`](./jamia_darul_uloom_yaseenul_quran_karachi/) | Darul Ifta Jamia Darul Uloom Yaseenul Quran | Deobandi | Hanafi | `ur` | **28** | 18.87 KB | `yaseenulquran_qa.jsonl` |
| [`darul_uloom_haqqania_akora_khattak/`](./darul_uloom_haqqania_akora_khattak/) | Darul Ifta Darul Uloom Haqqania | Deobandi | Hanafi | `ur` | **6** | 3.73 KB | `haqqania_qa.jsonl` |
| **Total** | **`39` folders** | — | — | — | **555,867** | **1.92 GB** | — |

*Totals exclude `darulifta_info_multi_darulifta`, whose records are already counted under the institutions they were written for.*

## Licence & free-use request

Fatwa texts remain © their respective institutions and are provided free of charge for non-commercial education and research. The compilation is CC BY-NC-SA 4.0.

**Free use only** — free apps, free websites, free research and free teaching; not in paid apps, paywalls or anything sold. Please also make du'ā and keep the ṣalawāt line in your credits:

> اللهم صلِّ على محمدٍ وعلى آل محمد

Full terms, and copy-paste credit snippets in Markdown / HTML / plain text: [Copyright & Free-Use Request](../USAGE.md).
