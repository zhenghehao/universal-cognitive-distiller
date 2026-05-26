'use client';
import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BrainCircuit, Sparkles, Key, FileText, Download, CheckCircle2, AlertCircle, Settings2, Link as LinkIcon, Cpu, BookOpen, Plus, Trash2, Upload, Globe, ChevronDown } from 'lucide-react';

export const languages = [
  {
    "code": "zh-CN",
    "name": "简体中文"
  },
  {
    "code": "en-US",
    "name": "English (US)"
  },
  {
    "code": "fr-FR",
    "name": "Français"
  },
  {
    "code": "de-DE",
    "name": "Deutsch"
  },
  {
    "code": "hi-IN",
    "name": "हिन्दी"
  },
  {
    "code": "id-ID",
    "name": "Indonesia"
  },
  {
    "code": "it-IT",
    "name": "Italiano"
  },
  {
    "code": "ja-JP",
    "name": "日本語"
  },
  {
    "code": "ko-KR",
    "name": "한국어"
  },
  {
    "code": "pt-BR",
    "name": "Português"
  },
  {
    "code": "es-419",
    "name": "Español (LatAm)"
  },
  {
    "code": "es-ES",
    "name": "Español (ES)"
  }
];
export const uiDict = {
  "zh-CN": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ 系统状态: 联网在线 ]",
    "subtitle2": "启动数字人神经提取程序...",
    "whoToDistill": "想蒸馏谁？",
    "targetPlaceholder": "例如：张一鸣 / Elon Musk / 查理·芒格",
    "privateData": "专属资料投喂舱 (优先学习这些材料)",
    "customLinks": "指定解析网页链接",
    "linksLimit": "仅限文字解析，不可解析视频",
    "linkPlaceholder": "https://... (仅支持图文网页，不支持视频)",
    "addLink": "添加链接",
    "localFiles": "本地文稿片段与文件",
    "parsing": "解析文件中...",
    "uploadFiles": "上传 TXT/MD/EPUB/Word (<4MB)",
    "pasteText": "您也可以直接在这里粘贴文本段落...",
    "advancedConfig": "高级配置 (API Key)",
    "collapseConfig": "收起配置",
    "expandConfig": "展开自定义配置",
    "apiKeyReq": "LLM API Key (必填)",
    "serperApi": "Serper API Key (防拦截)",
    "howToGet": "如何获取？",
    "serperHelp1": "获取免费联网搜索 Key：",
    "serperHelp2": "1. 点击访问 ",
    "serperHelp2b": " 并注册。",
    "serperHelp3": "2. 复制控制台中的 API Key 并填入下方。",
    "serperHelp4": "*有了它系统才能无阻碍地爬取万字长文，彻底解决 0 篇文献的报错。",
    "serperPlaceholder": "填入获取 of Key",
    "baseUrl": "自定义 Base URL (选填)",
    "model": "指定大模型",
    "testConfig": "测试配置",
    "testing": "测试中...",
    "warningTitle": "⚠️ 检索风险警告",
    "warningText": "您没有配置 Serper API Key，极易触发反爬拦截导致检索失败。",
    "forceRun": "仍要强行运行",
    "runBtn": "▷ 启动认知蒸馏",
    "runningBtn": "正在深度蒸馏...",
    "outputTitle": "蒸馏结果 (SKILL.md)",
    "downloadBtn": "下载 SKILL.md",
    "presetProvider": "预设 API 服务商",
    "apiKeyHelp": "部分平台如 Ollama 不需要 Key，可随便填。"
  },
  "en-US": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "Who to distill?",
    "targetPlaceholder": "e.g. Elon Musk / Charlie Munger",
    "privateData": "Private Corpus Ingestion (Prioritized Facts)",
    "customLinks": "Target Web Links",
    "linksLimit": "Text only, no videos",
    "linkPlaceholder": "https://... (Articles/Blogs only)",
    "addLink": "Add Link",
    "localFiles": "Local Documents & Text",
    "parsing": "Parsing files...",
    "uploadFiles": "Upload TXT/MD/EPUB/Word (<4MB)",
    "pasteText": "Or paste text paragraphs here...",
    "advancedConfig": "Advanced Config (API Key)",
    "collapseConfig": "Collapse Config",
    "expandConfig": "Expand Config",
    "apiKeyReq": "LLM API Key (Required)",
    "serperApi": "Serper API Key (Bypass blocks)",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "Custom Base URL (Optional)",
    "model": "Model (Default: gpt-4o)",
    "testConfig": "Test Config",
    "testing": "Testing...",
    "warningTitle": "⚠️ Search Risk Warning",
    "warningText": "No Serper API Key provided. Default scraper may be blocked.",
    "forceRun": "Force Run Anyway",
    "runBtn": "▷ Start Neural Distillation",
    "runningBtn": "Distilling...",
    "outputTitle": "Distillation Result (SKILL.md)",
    "downloadBtn": "Download SKILL.md",
    "presetProvider": "API Service Provider",
    "apiKeyHelp": "Ollama doesn't require a real API Key (type anything)."
  },
  "fr-FR": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "Qui distiller ?",
    "targetPlaceholder": "ex: Elon Musk / Charlie Munger",
    "privateData": "Corpus privé (Priorité)",
    "customLinks": "Liens Web Cibles",
    "linksLimit": "Analyse de texte uniquement",
    "linkPlaceholder": "https://... (Articles/Blogs uniquement)",
    "addLink": "Ajouter un lien",
    "localFiles": "Documents et Textes Locaux",
    "parsing": "Analyse des fichiers...",
    "uploadFiles": "Télécharger TXT/MD/EPUB/Word (<4Mo)",
    "pasteText": "Ou collez des paragraphes de texte ici...",
    "advancedConfig": "Configuration Avancée",
    "collapseConfig": "Masquer la configuration",
    "expandConfig": "Afficher la configuration",
    "apiKeyReq": "Clé API LLM (Requis)",
    "serperApi": "Clé API Serper",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "URL de base personnalisée",
    "model": "Modèle",
    "testConfig": "Tester la configuration",
    "testing": "Test en cours...",
    "warningTitle": "⚠️ Avertissement de recherche",
    "warningText": "Aucune clé API Serper fournie. Le scraper par défaut peut être bloqué.",
    "forceRun": "Forcer l'exécution quand même",
    "runBtn": "▷ Démarrer la Distillation",
    "runningBtn": "Distillation...",
    "outputTitle": "Résultat de la Distillation (SKILL.md)",
    "downloadBtn": "Télécharger SKILL.md",
    "presetProvider": "Fournisseur d'API",
    "apiKeyHelp": "Ollama ne nécessite pas de clé réelle."
  },
  "de-DE": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "Wen destillieren?",
    "targetPlaceholder": "z.B. Elon Musk / Charlie Munger",
    "privateData": "Privater Korpus (Priorisiert)",
    "customLinks": "Ziel-Web-Links",
    "linksLimit": "Nur Textanalyse, keine Videos",
    "linkPlaceholder": "https://... (Nur Artikel/Blogs)",
    "addLink": "Link hinzufügen",
    "localFiles": "Lokale Dokumente & Texte",
    "parsing": "Dateien werden analysiert...",
    "uploadFiles": "TXT/MD/EPUB/Word hochladen (<4MB)",
    "pasteText": "Oder fügen Sie hier Textabsätze ein...",
    "advancedConfig": "Erweiterte Konfiguration",
    "collapseConfig": "Konfiguration ausblenden",
    "expandConfig": "Konfiguration einblenden",
    "apiKeyReq": "LLM API Key (Erforderlich)",
    "serperApi": "Serper API Key",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "Benutzerdefinierte Basis-URL",
    "model": "Modell",
    "testConfig": "Konfiguration testen",
    "testing": "Wird getestet...",
    "warningTitle": "⚠️ Suchrisiko Warnung",
    "warningText": "Kein Serper API Key angegeben. Standard-Scraper könnte blockiert werden.",
    "forceRun": "Trotzdem erzwingen",
    "runBtn": "▷ Neuronale Destillation starten",
    "runningBtn": "Wird destilliert...",
    "outputTitle": "Destillationsergebnis (SKILL.md)",
    "downloadBtn": "SKILL.md herunterladen",
    "presetProvider": "API-Dienstleister",
    "apiKeyHelp": "Ollama erfordert keinen echten Schlüssel."
  },
  "hi-IN": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "किसे डिस्टिल करें?",
    "targetPlaceholder": "उदा. एलोन मस्क",
    "privateData": "निजी कॉर्पस (प्राथमिकता)",
    "customLinks": "लक्ष्य वेब लिंक",
    "linksLimit": "केवल टेक्स्ट पार्सिंग",
    "linkPlaceholder": "https://...",
    "addLink": "लिंक जोड़ें",
    "localFiles": "स्थानीय दस्तावेज़ और टेक्स्ट",
    "parsing": "फ़ाइलों का विश्लेषण...",
    "uploadFiles": "अपलोड करें (<4MB)",
    "pasteText": "या यहाँ टेक्स्ट पेस्ट करें...",
    "advancedConfig": "उन्नत सेटिंग्स",
    "collapseConfig": "सेटिंग्स छिपाएं",
    "expandConfig": "सेTINGS दिखाएं",
    "apiKeyReq": "LLM API Key (आवश्यक)",
    "serperApi": "Serper API Key",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "कस्टम बेस URL (वैकल्पिक)",
    "model": "मॉडल",
    "testConfig": "टेस्ट कॉन्फ़िगरेशन",
    "testing": "परीक्षण...",
    "warningTitle": "⚠️ खोज जोखिम चेतावनी",
    "warningText": "कोई सर्पर API कुंजी नहीं।",
    "forceRun": "फिर भी चलाएँ",
    "runBtn": "▷ डिस्टिलेशन शुरू करें",
    "runningBtn": "डिस्टिल कर रहा है...",
    "outputTitle": "परिणाम (SKILL.md)",
    "downloadBtn": "SKILL.md डाउनलोड करें",
    "presetProvider": "API सेवा प्रदाता",
    "apiKeyHelp": "ओलामा को कुंजी की आवश्यकता नहीं है।"
  },
  "id-ID": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "Siapa yang akan didistilasi?",
    "targetPlaceholder": "contoh: Elon Musk",
    "privateData": "Korpus Pribadi (Diprioritaskan)",
    "customLinks": "Tautan Web Target",
    "linksLimit": "Hanya parsing teks",
    "linkPlaceholder": "https://...",
    "addLink": "Tambah Tautan",
    "localFiles": "Dokumen & Teks Lokal",
    "parsing": "Mengurai file...",
    "uploadFiles": "Unggah file (<4MB)",
    "pasteText": "Atau tempel teks di sini...",
    "advancedConfig": "Konfigurasi Lanjutan",
    "collapseConfig": "Sembunyikan Konfigurasi",
    "expandConfig": "Tampilkan Konfigurasi",
    "apiKeyReq": "API Key LLM (Wajib)",
    "serperApi": "API Key Serper",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "URL Basis Kustom",
    "model": "Model",
    "testConfig": "Tes Konfigurasi",
    "testing": "Menguji...",
    "warningTitle": "⚠️ Peringatan Risiko Pencarian",
    "warningText": "Tidak ada Kunci API Serper.",
    "forceRun": "Tetap Jalankan",
    "runBtn": "▷ Mulai Distilasi Neural",
    "runningBtn": "Mendistilasi...",
    "outputTitle": "Hasil Distilasi (SKILL.md)",
    "downloadBtn": "Unduh SKILL.md",
    "presetProvider": "Penyedia Layanan API",
    "apiKeyHelp": "Ollama tidak memerlukan kunci API."
  },
  "it-IT": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "Chi distillare?",
    "targetPlaceholder": "es. Elon Musk / Charlie Munger",
    "privateData": "Corpus Privato (Priorizzato)",
    "customLinks": "Link Web di Destinazione",
    "linksLimit": "Solo analisi del testo",
    "linkPlaceholder": "https://... (Solo articoli/blog)",
    "addLink": "Aggiungi Link",
    "localFiles": "Documenti e Testi Locali",
    "parsing": "Analisi dei file...",
    "uploadFiles": "Carica TXT/MD/EPUB/Word (<4MB)",
    "pasteText": "Oppure incolla paragrafi di testo qui...",
    "advancedConfig": "Configurazione Avanzata",
    "collapseConfig": "Nascondi Configurazione",
    "expandConfig": "Mostra Configurazione",
    "apiKeyReq": "Chiave API LLM",
    "serperApi": "Chiave API Serper",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "URL di base personalizzato",
    "model": "Modello",
    "testConfig": "Testa Configurazione",
    "testing": "Test in corso...",
    "warningTitle": "⚠️ Avviso di rischio di ricerca",
    "warningText": "Nessuna chiave API Serper fornita. Lo scraper potrebbe essere bloccato.",
    "forceRun": "Esegui comunque",
    "runBtn": "▷ Avvia Distillazione",
    "runningBtn": "Distillazione...",
    "outputTitle": "Risultato della Distillazione (SKILL.md)",
    "downloadBtn": "Scarica SKILL.md",
    "presetProvider": "Fornitore di API",
    "apiKeyHelp": "Ollama non richiede una chiave API."
  },
  "ja-JP": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "誰を蒸留しますか？",
    "targetPlaceholder": "例: イーロン・マスク",
    "privateData": "プライベートコーパス（優先）",
    "customLinks": "ターゲットWebリンク",
    "linksLimit": "テキスト解析のみ",
    "linkPlaceholder": "https://... (記事/ブログのみ)",
    "addLink": "링크를 추가",
    "localFiles": "ローカルドキュメントとテキスト",
    "parsing": "ファイルを解析中...",
    "uploadFiles": "TXT/MD/EPUB/Wordをアップロード (<4MB)",
    "pasteText": "またはここにテキストを貼り付けます...",
    "advancedConfig": "詳細設定 (API Key)",
    "collapseConfig": "設定を折りたたむ",
    "expandConfig": "設定を展開する",
    "apiKeyReq": "LLM API Key (必須)",
    "serperApi": "Serper API Key (ブロック回避)",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "カスタム Base URL (任意)",
    "model": "モデル",
    "testConfig": "設定をテスト",
    "testing": "テスト中...",
    "warningTitle": "⚠️ 検索リスク警告",
    "warningText": "Serper APIキーがありません。デフォルトのスクレイパーはブロックされる可能性があります。",
    "forceRun": "とにかく実行",
    "runBtn": "▷ 認知蒸留を開始",
    "runningBtn": "蒸留中...",
    "outputTitle": "蒸留結果 (SKILL.md)",
    "downloadBtn": "SKILL.mdをダウンロード",
    "presetProvider": "API サービスプロバイダー",
    "apiKeyHelp": "OllamaなどのローカルAPIはキーを必要としません。"
  },
  "ko-KR": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "누구를 증류하시겠습니까?",
    "targetPlaceholder": "예: 일론 머스크",
    "privateData": "개인 코퍼스 (우선순위)",
    "customLinks": "대상 웹 링크",
    "linksLimit": "텍스트 분석만 가능",
    "linkPlaceholder": "https://... (기사/블로그만 해당)",
    "addLink": "링크 추가",
    "localFiles": "로컬 문서 및 텍스트",
    "parsing": "파일 분석 중...",
    "uploadFiles": "TXT/MD/EPUB/Word 업로드 (<4MB)",
    "pasteText": "또는 여기에 텍스트를 붙여넣으세요...",
    "advancedConfig": "고급 설정 (API Key)",
    "collapseConfig": "구성 접기",
    "expandConfig": "구성 펼치기",
    "apiKeyReq": "LLM API Key (필수)",
    "serperApi": "Serper API Key",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "사용자 지정 Base URL",
    "model": "모델",
    "testConfig": "구성 테스트",
    "testing": "테스트 중...",
    "warningTitle": "⚠️ 검색 위험 경고",
    "warningText": "Serper API 키가 제공되지 않았습니다.",
    "forceRun": "강제 실행",
    "runBtn": "▷ 신경 증류 시작",
    "runningBtn": "증류 중...",
    "outputTitle": "증류 결과 (SKILL.md)",
    "downloadBtn": "SKILL.md 다운로드",
    "presetProvider": "API 서비스 제공업체",
    "apiKeyHelp": "Ollama는 실제 키가 필요하지 않습니다."
  },
  "pt-BR": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "Quem destilar?",
    "targetPlaceholder": "ex: Elon Musk",
    "privateData": "Corpus Privado (Priorizado)",
    "customLinks": "Links da Web Alvo",
    "linksLimit": "Apenas análise de texto",
    "linkPlaceholder": "https://...",
    "addLink": "Adicionar Link",
    "localFiles": "Documentos e Textos Locais",
    "parsing": "Analisando arquivos...",
    "uploadFiles": "Enviar TXT/MD/EPUB/Word (<4MB)",
    "pasteText": "Ou cole parágrafos de texto aqui...",
    "advancedConfig": "Configuração Avançada",
    "collapseConfig": "Ocultar Configuração",
    "expandConfig": "Mostrar Configuração",
    "apiKeyReq": "Chave API LLM (Obrigatório)",
    "serperApi": "Chave API Serper",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "URL Base Personalizada",
    "model": "Modelo",
    "testConfig": "Testar Configuração",
    "testing": "Testando...",
    "warningTitle": "⚠️ Aviso de risco de pesquisa",
    "warningText": "Nenhuma Chave API Serper fornecida.",
    "forceRun": "Forçar Execução",
    "runBtn": "▷ Iniciar Destilação",
    "runningBtn": "Destilando...",
    "outputTitle": "Resultado da Destilação (SKILL.md)",
    "downloadBtn": "Baixar SKILL.md",
    "presetProvider": "Provedor de API",
    "apiKeyHelp": "Ollama não requer chave real."
  },
  "es-419": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "¿A quién destilar?",
    "targetPlaceholder": "ej. Elon Musk / Charlie Munger",
    "privateData": "Corpus Privado (Priorizado)",
    "customLinks": "Enlaces Web Objetivo",
    "linksLimit": "Solo análisis de texto, no videos",
    "linkPlaceholder": "https://... (Solo artículos/blogs)",
    "addLink": "Añadir enlace",
    "localFiles": "Documentos y Textos Locales",
    "parsing": "Analizando archivos...",
    "uploadFiles": "Subir TXT/MD/EPUB/Word (<4MB)",
    "pasteText": "O pegue párrafos de texto aquí...",
    "advancedConfig": "Configuración Avanzada",
    "collapseConfig": "Ocultar configuración",
    "expandConfig": "Mostrar configuración",
    "apiKeyReq": "Clave API LLM (Requerido)",
    "serperApi": "Clave API Serper",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "URL base personalizada",
    "model": "Modelo",
    "testConfig": "Probar configuración",
    "testing": "Probando...",
    "warningTitle": "⚠️ Advertencia de riesgo de búsqueda",
    "warningText": "No se proporcionó Clave API Serper. El raspador predeterminado puede ser bloqueado.",
    "forceRun": "Ejecutar de todos modos",
    "runBtn": "▷ Iniciar Destilación",
    "runningBtn": "Destilando...",
    "outputTitle": "Resultado de la Destilación (SKILL.md)",
    "downloadBtn": "Descargar SKILL.md",
    "presetProvider": "Proveedor de API",
    "apiKeyHelp": "Ollama no requiere clave API."
  },
  "es-ES": {
    "title": "Nuwa Distiller",
    "subtitle1": "[ SYSTEM STATUS: ONLINE ]",
    "subtitle2": "INITIATING DIGITAL HUMAN NEURAL DISTILLATION...",
    "whoToDistill": "¿A quién destilar?",
    "targetPlaceholder": "ej. Elon Musk / Charlie Munger",
    "privateData": "Corpus Privado (Priorizado)",
    "customLinks": "Enlaces Web Objetivo",
    "linksLimit": "Solo análisis de texto, no videos",
    "linkPlaceholder": "https://... (Solo artículos/blogs)",
    "addLink": "Añadir enlace",
    "localFiles": "Documentos y Textos Locales",
    "parsing": "Analizando archivos...",
    "uploadFiles": "Subir TXT/MD/EPUB/Word (<4MB)",
    "pasteText": "O pegue párrafos de texto aquí...",
    "advancedConfig": "Configuración Avanzada",
    "collapseConfig": "Ocultar configuración",
    "expandConfig": "Mostrar configuración",
    "apiKeyReq": "Clave API LLM (Requerido)",
    "serperApi": "Clave API Serper",
    "howToGet": "How to get?",
    "serperHelp1": "Get free search Key:",
    "serperHelp2": "1. Visit ",
    "serperHelp2b": " and register.",
    "serperHelp3": "2. Copy the API Key from the dashboard and paste it below.",
    "serperHelp4": "*This allows the system to bypass anti-bot blocks and crawl long articles.",
    "serperPlaceholder": "Enter your Key",
    "baseUrl": "URL base personalizada",
    "model": "Modelo",
    "testConfig": "Probar configuración",
    "testing": "Probando...",
    "warningTitle": "⚠️ Advertencia de riesgo de búsqueda",
    "warningText": "No se proporcionó Clave API Serper. El raspador predeterminado puede ser bloqueado.",
    "forceRun": "Ejecutar de todos modos",
    "runBtn": "▷ Iniciar Destilación",
    "runningBtn": "Destilando...",
    "outputTitle": "Resultado de la Destilación (SKILL.md)",
    "downloadBtn": "Descargar SKILL.md",
    "presetProvider": "Proveedor de API",
    "apiKeyHelp": "Ollama no requiere clave API."
  }
};

const MatrixRain = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const nums = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
    const alphabet = latin + nums + symbols;
    
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const rainDrops = [];
    
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }
    
    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#00ff41'; // Matrix green
      ctx.font = fontSize + 'px "Share Tech Mono", monospace';
      
      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
        
        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };
    
    const interval = setInterval(draw, 30);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);
  
  return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -2, opacity: 0.35, pointerEvents: 'none' }} />;
};

export default function Home() {
  const [language, setLanguage] = useState('zh-CN');
  const t = uiDict[language] || uiDict['zh-CN'];
  const [target, setTarget] = useState('');
  
  const [customContext, setCustomContext] = useState('');
  const [customLinks, setCustomLinks] = useState(['']); 
  const [uploadedFiles, setUploadedFiles] = useState([]); 
  
  const [apiKey, setApiKey] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [model, setModel] = useState('gpt-4o');
  const [serperApiKey, setSerperApiKey] = useState('');
  const [provider, setProvider] = useState('openai');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [showConfig, setShowConfig] = useState(false);
  const [showSerperWarning, setShowSerperWarning] = useState(false);
  const [showSerperHelp, setShowSerperHelp] = useState(false);

  const [result, setResult] = useState('');
  const [statusText, setStatusText] = useState('');
  
  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (result && isLoading) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [result, isLoading]);

  const handleProviderChange = (prov) => {
    setProvider(prov);
    if (prov === 'openai') {
      setBaseUrl('');
      setModel('gpt-4o');
    } else if (prov === 'deepseek') {
      setBaseUrl('https://api.deepseek.com/v1');
      setModel('deepseek-chat');
    } else if (prov === 'siliconflow') {
      setBaseUrl('https://api.siliconflow.cn/v1');
      setModel('deepseek-ai/DeepSeek-V3');
    } else if (prov === 'openrouter') {
      setBaseUrl('https://openrouter.ai/api/v1');
      setModel('google/gemini-2.5-pro');
    } else if (prov === 'ollama') {
      setBaseUrl('http://localhost:11434/v1');
      setModel('llama3');
    }
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (uploadedFiles.length + files.length > 3) {
      alert('最多只能上传 3 个文件');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    
    setIsParsing(true);
    setStatusText('正在解析文件，请稍候...');

    for (const file of files) {
      if (file.size > 4 * 1024 * 1024) {
        alert(`文件 ${file.name} 超过 4MB 大小限制！为了保证大模型内存不崩溃，请上传体积较小的文件。`);
        continue;
      }
      
      const ext = file.name.split('.').pop().toLowerCase();
      if (['txt', 'md', 'csv'].includes(ext)) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          setUploadedFiles(prev => [...prev, { name: file.name, content: ev.target.result }]);
        };
        reader.readAsText(file);
      } 
      else if (['epub', 'doc', 'docx'].includes(ext)) {
        try {
          const formData = new FormData();
          formData.append('file', file);
          const res = await fetch('/api/parse-file', { method: 'POST', body: formData });
          const data = await res.json();
          if (data.success) {
            setUploadedFiles(prev => [...prev, { name: file.name, content: data.text }]);
          } else {
            alert(`解析 ${file.name} 失败: ${data.error}`);
          }
        } catch (err) {
          alert(`解析 ${file.name} 失败: 网络错误或文件损坏`);
        }
      } else {
        alert(`文件 ${file.name} 格式不支持。`);
      }
    }
    setIsParsing(false);
    setStatusText('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const updateLink = (index, value) => {
    const newLinks = [...customLinks];
    newLinks[index] = value;
    setCustomLinks(newLinks);
  };
  const addLink = () => setCustomLinks([...customLinks, '']);
  const removeLink = (index) => setCustomLinks(customLinks.filter((_, i) => i !== index));

  const handleTestConfig = async () => {
    if (!apiKey && provider !== 'ollama') {
      setTestResult({ success: false, msg: '请先输入 API Key' });
      return;
    }
    setIsTesting(true);
    setTestResult(null);

    try {
      const response = await fetch('/api/test-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: apiKey || 'dummy-key', baseUrl, model: model || 'gpt-4o' })
      });
      const data = await response.json();
      if (response.ok) {
        setTestResult({ success: true, msg: '连接成功！' });
      } else {
        setTestResult({ success: false, msg: data.error || '测试失败' });
      }
    } catch (error) {
      setTestResult({ success: false, msg: error.message });
    } finally {
      setIsTesting(false);
    }
  };

  const handleDistill = async (e, bypassWarning = false) => {
    if (e) e.preventDefault();
    if (!target) return;
    
    const validLinks = customLinks.filter(l => l.trim() !== '');
    let combinedContext = customContext;
    uploadedFiles.forEach(f => {
      combinedContext += `\n\n[来自用户上传的文件: ${f.name}]\n${f.content}`;
    });
    
    const hasCorpus = combinedContext.trim().length > 0 || validLinks.length > 0;
    
    if (!bypassWarning && !serperApiKey && !hasCorpus) {
      setShowSerperWarning(true);
      setShowConfig(true); 
      return;
    }
    
    setShowSerperWarning(false);
    setIsLoading(true);
    setResult('');
    setStatusText('启动深度爬虫与解析代理...');
    
    try {
      const response = await fetch('/api/distill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          target, 
          customContext: combinedContext,
          customLinks: validLinks,
          apiKey: apiKey || (provider === 'ollama' ? 'ollama-dummy' : ''),
          baseUrl,
          model: model || 'gpt-4o',
          serperApiKey,
          language
        })
      });
      
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Request failed');
      }

      setStatusText('正在进行认知框架提炼与模型生成...');
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setResult((prev) => prev + chunk);
        setStatusText('流式深度分析输出中...');
      }
      setStatusText('蒸馏完成！');
    } catch (error) {
      setResult(`**Error:** ${error.message}\n\n请检查 API 配置或网络。`);
      setStatusText('蒸馏失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([result], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${target || 'nuwa'}.skill.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <MatrixRain />
      
      <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 100 }}>
        <div className="glass-panel" style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '8px' }}>
          <Globe size={18} color="var(--accent)" />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', outline: 'none', fontFamily: '"Share Tech Mono", monospace', fontSize: '0.9rem', cursor: 'pointer', appearance: 'none', paddingRight: '20px', zIndex: 2 }}
            >
              {languages.map(l => (
                <option key={l.code} value={l.code} style={{ background: '#000', color: '#00ff41' }}>{l.name}</option>
              ))}
            </select>
            <ChevronDown size={14} color="var(--text-primary)" style={{ position: 'absolute', right: '0', zIndex: 1, pointerEvents: 'none' }} />
          </div>
        </div>
      </div>

      <main className="container flex-center" style={{ flexDirection: 'column', minHeight: '100vh', paddingBottom: '60px' }}>
      
      <motion.div 
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ textAlign: 'center', marginBottom: '30px' }}
      >
        <h1 className="cyber-title" style={{ fontSize: '3.5rem', marginBottom: '10px', color: '#e0f7fa', letterSpacing: '2px' }}>
          {t.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto', fontFamily: '"Share Tech Mono", monospace', textTransform: 'uppercase' }}>
          {t.subtitle1}<br/>
          {t.subtitle2}
        </p>
      </motion.div>

      <motion.div 
        className="glass-panel" 
        style={{ width: '100%', padding: '30px', marginBottom: '30px' }}
        initial={false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <form onSubmit={handleDistill} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Target Input */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#ccc', fontSize: '1rem', fontWeight: 500 }}>
              <BrainCircuit size={18} /> {t.whoToDistill}
            </label>
            <input 
              className="glass-input" 
              placeholder={t.targetPlaceholder} 
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', color: 'var(--accent)', fontSize: '1.05rem', fontWeight: 500 }}>
              <BookOpen size={18} /> {t.privateData}
            </h3>
            
            {/* Custom Links */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', color: '#ccc', fontSize: '0.9rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <LinkIcon size={14} /> {t.customLinks} 
                  <span style={{ fontSize: '0.75rem', color: '#fca5a5', background: 'rgba(248, 113, 113, 0.1)', padding: '2px 6px', borderRadius: '4px', marginLeft: '6px' }}>
                    {t.linksLimit}
                  </span>
                </span>
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {customLinks.map((link, index) => (
                  <div key={index} style={{ display: 'flex', gap: '10px' }}>
                    <input 
                      className="glass-input" 
                      style={{ padding: '10px 15px', fontSize: '14px', flex: 1 }}
                      placeholder={t.linkPlaceholder} 
                      value={link}
                      onChange={(e) => updateLink(index, e.target.value)}
                      disabled={isLoading}
                    />
                    <button 
                      type="button" 
                      onClick={() => removeLink(index)} 
                      disabled={customLinks.length === 1 && !link}
                      className="glass-button" 
                      style={{ background: 'rgba(248, 113, 113, 0.1)', color: 'var(--error)', padding: '0 15px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button 
                  type="button" 
                  onClick={addLink} 
                  className="glass-button" 
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#ccc', padding: '8px', alignSelf: 'flex-start', fontSize: '0.85rem' }}
                >
                  <Plus size={14} /> {t.addLink}
                </button>
              </div>
            </div>

            {/* Custom Files / Text */}
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', color: '#ccc', fontSize: '0.9rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FileText size={14} /> {t.localFiles}</span>
                
                <div>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileUpload} 
                    style={{ display: 'none' }} 
                    multiple 
                    accept=".txt,.md,.csv,.epub,.doc,.docx" 
                  />
                  <button 
                    type="button" 
                    onClick={() => fileInputRef.current?.click()} 
                    disabled={isParsing || isLoading}
                    className="glass-button" 
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', padding: '6px 12px', fontSize: '0.85rem' }}
                  >
                    <Upload size={14} /> 
                    {isParsing ? t.parsing : t.uploadFiles}
                  </button>
                </div>
              </label>

              {/* Uploaded Files List */}
              {uploadedFiles.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                  {uploadedFiles.map((f, i) => (
                    <div key={i} style={{ background: 'rgba(94, 106, 210, 0.2)', border: '1px solid var(--accent)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {f.name} 
                      <Trash2 size={14} style={{ cursor: 'pointer', color: 'var(--error)' }} onClick={() => removeFile(i)} />
                    </div>
                  ))}
                </div>
              )}

              <textarea 
                className="glass-input" 
                style={{ minHeight: '100px', resize: 'vertical', lineHeight: '1.5', fontSize: '14px' }}
                placeholder={t.pasteText} 
                value={customContext}
                onChange={(e) => setCustomContext(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Config Toggle */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Settings2 size={16} /> {t.advancedConfig}
            </span>
            <button 
              type="button" 
              onClick={() => setShowConfig(!showConfig)}
              style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '0.9rem' }}
            >
              {showConfig ? t.collapseConfig : t.expandConfig}
            </button>
          </div>

          <AnimatePresence>
            {showConfig && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                        <Cpu size={14} /> {t.presetProvider}
                      </label>
                      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <select 
                          value={provider} 
                          onChange={(e) => handleProviderChange(e.target.value)}
                          className="glass-input"
                          style={{ appearance: 'none', width: '100%', padding: '10px 15px', fontSize: '14px', background: 'rgba(0,0,0,0.5)', color: 'var(--text-primary)', cursor: 'pointer' }}
                        >
                          <option value="openai" style={{ background: '#000', color: '#fff' }}>OpenAI (官方)</option>
                          <option value="deepseek" style={{ background: '#000', color: '#fff' }}>DeepSeek (深度求索)</option>
                          <option value="siliconflow" style={{ background: '#000', color: '#fff' }}>SiliconFlow (硅基流动)</option>
                          <option value="openrouter" style={{ background: '#000', color: '#fff' }}>OpenRouter</option>
                          <option value="ollama" style={{ background: '#000', color: '#fff' }}>Ollama (本地离线模型)</option>
                          <option value="custom" style={{ background: '#000', color: '#fff' }}>自定义 (Custom)</option>
                        </select>
                        <ChevronDown size={14} color="var(--text-primary)" style={{ position: 'absolute', right: '15px', pointerEvents: 'none' }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                        <Key size={14} /> {t.apiKeyReq} 
                        <span style={{ fontSize: '0.75rem', color: '#aaa', marginLeft: '5px' }}>({t.apiKeyHelp})</span>
                      </label>
                      <input 
                        type="password"
                        className="glass-input" 
                        style={{ padding: '10px 15px', fontSize: '14px' }}
                        placeholder={provider === 'ollama' ? 'Ollama 不需要 Key' : 'sk-...'} 
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                        <LinkIcon size={14} /> {t.baseUrl}
                      </label>
                      <input 
                        type="text"
                        className="glass-input" 
                        style={{ padding: '10px 15px', fontSize: '14px' }}
                        placeholder="https://api.openai.com/v1" 
                        value={baseUrl}
                        onChange={(e) => {
                          setBaseUrl(e.target.value);
                          setProvider('custom');
                        }}
                        disabled={isLoading}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                        <Cpu size={14} /> {t.model}
                      </label>
                      <input 
                        type="text"
                        className="glass-input" 
                        style={{ padding: '10px 15px', fontSize: '14px' }}
                        placeholder="gpt-4o / deepseek-chat" 
                        value={model}
                        onChange={(e) => {
                          setModel(e.target.value);
                          setProvider('custom');
                        }}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                        <Search size={14} /> {t.serperApi}
                        <button 
                          type="button" 
                          onClick={() => setShowSerperHelp(!showSerperHelp)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                          title={t.howToGet}
                        >
                          <BookOpen size={16} />
                        </button>
                      </label>
                      
                      <AnimatePresence>
                        {showSerperHelp && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div style={{ background: 'rgba(94, 106, 210, 0.1)', padding: '10px 12px', borderRadius: '8px', fontSize: '0.8rem', color: '#d0d0d0', marginBottom: '10px', border: '1px solid rgba(94, 106, 210, 0.3)', lineHeight: '1.5' }}>
                              <strong>📖 {t.serperHelp1}</strong><br/>
                              {t.serperHelp2} <a href="https://serper.dev" target="_blank" rel="noreferrer" style={{ color: '#60a5fa' }}>serper.dev</a> {t.serperHelp2b}<br/>
                              {t.serperHelp3}<br/>
                              <span style={{ color: '#aaa', fontSize: '0.75rem' }}>{t.serperHelp4}</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
 
                      <input 
                        type="password"
                        className="glass-input" 
                        style={{ padding: '10px 15px', fontSize: '14px' }}
                        placeholder={t.serperPlaceholder} 
                        value={serperApiKey}
                        onChange={(e) => setSerperApiKey(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Test Button & Result */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '5px' }}>
                    <button
                      type="button"
                      onClick={handleTestConfig}
                      disabled={isTesting || isLoading}
                      className="glass-button"
                      style={{ background: 'rgba(255,255,255,0.1)', padding: '8px 16px', fontSize: '0.9rem', borderRadius: '8px' }}
                    >
                      {isTesting ? t.testing : t.testConfig}
                    </button>
                    {testResult && (
                      <span style={{ color: testResult.success ? 'var(--success)' : 'var(--error)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {testResult.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                        {testResult.msg}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showSerperWarning && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                style={{ background: 'rgba(248, 113, 113, 0.1)', border: '1px solid var(--error)', padding: '16px', borderRadius: '12px', color: '#ffcfcf', fontSize: '0.95rem' }}
              >
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <AlertCircle size={20} color="var(--error)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: '8px', color: 'var(--error)' }}>{t.warningTitle}</strong>
                    {t.warningText}
                    <div style={{ marginTop: '15px', display: 'flex', gap: '15px' }}>
                      <a href="https://serper.dev" target="_blank" rel="noreferrer" className="glass-button" style={{ textDecoration: 'none', background: 'var(--error)', padding: '6px 12px', fontSize: '0.85rem' }}>
                        👉 {t.presetProvider === 'API Service Provider' ? 'Get Free Key' : '获取免费 Key'}
                      </a>
                      <button type="button" onClick={() => handleDistill(null, true)} className="glass-button" style={{ background: 'rgba(255,255,255,0.1)', padding: '6px 12px', fontSize: '0.85rem' }}>
                        {t.forceRun}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            type="submit" 
            className="glass-button" 
            disabled={isLoading || !target}
            style={{ marginTop: '10px' }}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                style={{ display: 'flex' }}
              >
                <Sparkles size={18} />
              </motion.div>
            ) : <Sparkles size={18} />}
            {isLoading ? t.runningBtn : t.runBtn}
          </button>
        </form>
      </motion.div>

      <AnimatePresence>
        {(result || isLoading) && (
          <motion.div 
            className="glass-panel" 
            style={{ width: '100%', padding: '30px', position: 'relative' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0 }}>
                <FileText size={20} color="var(--accent)" />
                {t.outputTitle}
              </h3>
              
              {!isLoading && result && (
                <button 
                  onClick={handleDownload}
                  style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: '#fff', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', transition: 'background 0.2s' }}
                  onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseOut={(e) => e.target.style.background = 'transparent'}
                >
                  <Download size={14} /> {t.downloadBtn}
                </button>
              )}
            </div>
            
            <div className="markdown-body">
              {result ? (
                <ReactMarkdown>
                  {result
                    .replace(/<thought>/g, '> **🧠 深度认知解析网络启动中... (Deep Reasoning Analysis)**\n> \n> ```thinking\n')
                    .replace(/<\/thought>/g, '\n```\n')}
                </ReactMarkdown>
              ) : (
                <div style={{ color: '#666', fontStyle: 'italic' }}>爬虫与AI正在工作中，这可能需要几十秒的时间...</div>
              )}
              <div ref={bottomRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      </main>
    </>
  );
}
