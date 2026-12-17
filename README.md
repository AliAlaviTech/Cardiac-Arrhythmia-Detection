<div align="center">

# 🫀 Cardiac Arrhythmia Detection

### A C5.0 decision-tree model, trained in IBM SPSS Modeler 18 and running entirely in your browser.

**A modern, responsive Persian dashboard · Zero backend · Real SPSS model**

[![Open Live Dashboard](https://img.shields.io/badge/OPEN_LIVE_DASHBOARD-6D5BD0?style=for-the-badge&logo=githubpages&logoColor=white)](https://alialavitech.github.io/Cardiac-Arrhythmia-Detection/)
[![View Source](https://img.shields.io/badge/VIEW_SOURCE-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AliAlaviTech/Cardiac-Arrhythmia-Detection)

<br>

![SPSS Modeler 18](https://img.shields.io/badge/IBM_SPSS_Modeler-18-2970AD?style=flat-square)
![Algorithm](https://img.shields.io/badge/Algorithm-C5.0_Decision_Tree-7459C8?style=flat-square)
![Accuracy](https://img.shields.io/badge/Test_Accuracy-78.08%25-208B6E?style=flat-square)
![ROC AUC](https://img.shields.io/badge/ROC_AUC-0.8278-208B6E?style=flat-square)
![Frontend](https://img.shields.io/badge/Frontend-HTML_%2B_CSS_%2B_JavaScript-F0B243?style=flat-square)
![Language](https://img.shields.io/badge/UI-Persian_RTL-6D5BD0?style=flat-square)

</div>

---

## 🚀 Live Demo

### **[Launch the interactive dashboard →](https://alialavitech.github.io/Cardiac-Arrhythmia-Detection/)**

Use the four interactive sliders to explore a C5.0 arrhythmia classification, or upload a CSV to predict multiple rows at once. The inference engine is implemented in plain JavaScript using the **actual decision tree exported from SPSS Modeler**, not a separately trained or approximate model.

> **Deployment note:** The demo URL becomes active after GitHub Pages is enabled for this repository. See [Publish with GitHub Pages](#-publish-with-github-pages).

**فارسی:** رابط کاربری سایت کاملاً فارسی و راست‌چین است. برای اجرای مدل هیچ سرور، دیتابیس یا نصب پایتون نیاز نیست.

## ✨ Features

| Feature | What it does |
|:--|:--|
| 🎚️ **Live sliders** | Change four ECG-derived measurements and instantly update the prediction. |
| 🧠 **Authentic C5.0 inference** | Walk through the original 101-node decision tree exported by SPSS. |
| 🫀 **Animated ECG illustration** | Show a schematic ECG animation alongside the output. |
| 📂 **Batch CSV prediction** | Analyze multiple records locally and download the results. |
| 📈 **Model evaluation** | Explore accuracy, recall, precision, specificity, F1, ROC AUC, and a confusion matrix. |
| 🌐 **Persian-first interface** | Responsive RTL layout with Vazirmatn loaded from a CDN. |
| 🔒 **Browser-only processing** | No API, login, database, or backend is needed for inference. |

## 🧩 How It Works

```mermaid
flowchart TD
    A[Original arrhythmia dataset] --> B[IBM SPSS Modeler 18]
    B --> C[C5.0 training and evaluation]
    C --> D[Exported PMML tree]
    D --> E[Original JavaScript tree interpreter]
    E --> F[Static HTML dashboard]
    F --> G[Single sample and CSV batch prediction]
```

**Training and inference are separate:** SPSS Modeler 18 trains the model. The exported `model/model.pmml.xml` preserves the C5.0 tree, while the JavaScript embedded in `index.html` evaluates its decision rules in the browser. The browser does **not** retrain the model.

### Input features

| Feature | Description | Model importance |
|:--|:--|--:|
| `qt_interval` | QT interval | **40.94%** |
| `t_wave_inversion` | T-wave inversion | **39.56%** |
| `p_wave_amplitude` | P-wave amplitude | 10.41% |
| `lf_hf_ratio` | LF/HF ratio | 9.09% |

**Target:** `arrhythmia` (`0` / `1`). The `patient_id` column is **not** used by the model.

## 📊 Real Evaluation Results

The results below come from the **SPSS Modeler C5.0 model** and its exported predictions, not from a Python-trained replacement.

<div align="center">

| Metric | Held-out test result |
|:--|--:|
| **Accuracy** | **78.08%** |
| Precision | 71.93% |
| Recall / Sensitivity | 75.75% |
| Specificity | 79.68% |
| F1 score | 73.79% |
| **ROC AUC** | **0.8278** |

</div>

**Dataset:** 5,000 records · **Training:** 3,937 · **Test:** 1,063  
**C5.0 tree:** 101 nodes · 51 leaves

### ROC curve & confusion matrix

<div align="center">
  <img src="reports/roc_curve.png" alt="ROC curve generated from SPSS Modeler held-out test scores" width="64%">
  <br>
  <img src="reports/confusion_matrix.png" alt="Confusion matrix from the held-out test set" width="56%">
</div>

| Actual class ↓ / Predicted → | 0 | 1 |
|:--|--:|--:|
| **0** | **502** (TN) | 128 (FP) |
| **1** | 105 (FN) | **328** (TP) |

> The SPSS partition produced approximately 79% training and 21% testing. A perfectly stratified 80/20 split and five-fold cross-validation are **not claimed** for this exported model because they were not verified in the supplied SPSS artifacts.

## ✅ Verified Against SPSS

The JavaScript evaluator was compared with the SPSS exported predictions using the original full-precision input values:

| Verification | Result |
|:--|--:|
| Classification matches | **5,000 / 5,000** |
| Held-out test classification matches | **1,063 / 1,063** |
| Test classification differences | **0** |

A small number of differences appear if the **rounded numeric inputs** from the SPSS CSV export are used instead of the original full-precision values. The test-set class predictions still match. See [`reports/verification.json`](reports/verification.json) for the actual verification results.

**Important:** 100% agreement with SPSS means the web implementation reproduces the model—it does **not** mean the model is 100% accurate on unseen data.

## 🖥️ Run Locally

No installation is required to use the web interface:

1. Clone or [download the repository ZIP](https://github.com/AliAlaviTech/Cardiac-Arrhythmia-Detection/archive/refs/heads/main.zip).
2. Open `index.html` with Chrome or Edge.
3. Adjust the sliders or import a CSV containing the four input columns.

Example CSV header:

```csv
qt_interval,p_wave_amplitude,t_wave_inversion,lf_hf_ratio
415,0.15,0.60,2.25
441,0.20,0.80,1.00
```

An additional demonstration file is provided in [`data/example_batch.csv`](data/example_batch.csv).

## 🌍 Publish with GitHub Pages

This project is a **static website**. Its `index.html` is already in the repository root, so **no build command, Node.js server, Python host, or GitHub Actions workflow is necessary**.

1. Open [**Repository Settings → Pages**](https://github.com/AliAlaviTech/Cardiac-Arrhythmia-Detection/settings/pages).
2. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
3. Choose **Branch:** `main` and **Folder:** `/(root)`.
4. Click **Save**, then open:

   **https://alialavitech.github.io/Cardiac-Arrhythmia-Detection/**

After enabling Pages, future pushes to `main` update the hosted site automatically.

> If the page shows a 404, check the **Pages** settings and the repository's deployment status. The URL above is the expected GitHub Pages address, not a claim that deployment has already succeeded.

## 📁 Repository Structure

```text
Cardiac-Arrhythmia-Detection/
├── index.html                 # Persian UI + CSS + JavaScript + embedded C5.0 tree
├── README.md
├── model/
│   ├── arrhythmia.str         # IBM SPSS Modeler stream
│   └── model.pmml.xml         # Original C5.0 PMML model
├── data/
│   └── example_batch.csv      # Synthetic example records
├── reports/
│   ├── metrics.json
│   ├── RESULTS.md
│   ├── roc_curve.png
│   ├── confusion_matrix.png
│   └── verification.json
└── tests/
    └── verify.cjs            # Optional Node.js parity test
```

### Reproduce the SPSS workflow

1. Open `model/arrhythmia.str` in **IBM SPSS Modeler 18**.
2. Point its source node to your original local data file (the public repository does **not** contain the source dataset).
3. Review the Type, Partition and C5.0 nodes, and execute the training stream.
4. Export the resulting model as PMML and evaluate the test predictions.
5. Rebuild the website's embedded tree if you retrain: **replacing the XML file alone does not update `index.html`**.

Optional inference parity check (requires Node.js and access to your original local files):

```powershell
node .\tests\verify.cjs "C:\path\to\arrhythmia.csv" "C:\path\to\predictions.csv"
```

## ⚠️ Limitations & Responsible Use

- This is a **university AI project**, **not a medical device**. It is not suitable for diagnosing patients or making clinical decisions.
- Dataset provenance and real-world external validation have not been established.
- The ECG waveform shown on the page is an **illustration**, not a recorded patient ECG.
- Leaf confidence scores are **model outputs**, not clinically calibrated probabilities.
- Browser inference rejects missing/non-numeric inputs; it does not implement the PMML weighted-confidence strategy for missing values.
- The underlying patient-level dataset and exported prediction rows are intentionally **not included** in the public repository.

---

<div align="center">

**Built with IBM SPSS Modeler 18 , C5.0 , and vanilla web technologies.**

[**✨ Explore the Dashboard**](https://alialavitech.github.io/Cardiac-Arrhythmia-Detection/) · [**📚 Read the Model Report**](reports/RESULTS.md) · [**💻 View the Source**](https://github.com/AliAlaviTech/Cardiac-Arrhythmia-Detection)

<sub>Cardiac Arrhythmia Detection · An independently implemented SPSS-to-browser project.</sub>

</div>
