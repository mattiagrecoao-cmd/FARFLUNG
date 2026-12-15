/* ========================================================================
   0. GESTIONE PWA (SERVICE WORKER & INSTALLAZIONE DA CHROME / GITHUB PAGES)
   ======================================================================== */
let deferredInstallPrompt = null;

function initPWA() {
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  if (isHttp && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const hudInstallBtn = document.getElementById('btn-install-app');
  const settingsInstallBtn = document.getElementById('btn-settings-install');
  const settingsInstallDesc = document.getElementById('settings-install-desc');

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && settingsInstallBtn && settingsInstallDesc) {
    settingsInstallBtn.textContent = 'Installata ✓';
    settingsInstallBtn.disabled = true;
    settingsInstallBtn.classList.add('opacity-50');
    settingsInstallDesc.textContent = 'App già installata sul tuo dispositivo!';
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (hudInstallBtn) {
      hudInstallBtn.classList.remove('hidden');
      hudInstallBtn.classList.add('flex');
    }
    if (settingsInstallDesc) {
      settingsInstallDesc.textContent = 'Pronta per l’installazione diretta su Chrome!';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (hudInstallBtn) {
      hudInstallBtn.classList.add('hidden');
      hudInstallBtn.classList.remove('flex');
    }
    if (settingsInstallBtn && settingsInstallDesc) {
      settingsInstallBtn.textContent = 'Installata ✓';
      settingsInstallBtn.disabled = true;
      settingsInstallBtn.classList.add('opacity-50');
      settingsInstallDesc.textContent = 'FARFLUNG ∞ installata con successo!';
    }
  });

  const triggerInstall = async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        deferredInstallPrompt = null;
        if (hudInstallBtn) {
          hudInstallBtn.classList.add('hidden');
          hudInstallBtn.classList.remove('flex');
        }
      }
    } else if (settingsInstallDesc) {
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      settingsInstallDesc.textContent = isIOS
        ? 'Su iOS tocca Condividi ⬆️ e poi "Aggiungi alla schermata Home".'
        : 'Apri il menu di Chrome (⋮) in alto a destra e seleziona "Installa app" o "Aggiungi a schermata Home".';
      document.getElementById('modal-settings').classList.remove('hidden');
    }
  };

  if (hudInstallBtn) hudInstallBtn.addEventListener('click', triggerInstall);
  if (settingsInstallBtn) settingsInstallBtn.addEventListener('click', triggerInstall);
}

/* ========================================================================
   1. DATABASE COMPLETO DEI 197 STATI SOVRANI (ISO-3166-1 NUMERICO A 3 CIFRE)
   ======================================================================== */
const COUNTRIES = [
  // EUROPA (46)
  { iso:'008', name:'Albania', flag:'🇦🇱', cont:'Europa', lat:41.15, lon:20.17 },
  { iso:'020', name:'Andorra', flag:'🇦🇩', cont:'Europa', lat:42.55, lon:1.58, micro:true },
  { iso:'040', name:'Austria', flag:'🇦🇹', cont:'Europa', lat:47.52, lon:14.55 },
  { iso:'112', name:'Bielorussia', flag:'🇧🇾', cont:'Europa', lat:53.71, lon:27.95 },
  { iso:'056', name:'Belgio', flag:'🇧🇪', cont:'Europa', lat:50.50, lon:4.47 },
  { iso:'070', name:'Bosnia ed Erzegovina', flag:'🇧🇦', cont:'Europa', lat:43.92, lon:17.68 },
  { iso:'100', name:'Bulgaria', flag:'🇧🇬', cont:'Europa', lat:42.73, lon:25.49 },
  { iso:'191', name:'Croazia', flag:'🇭🇷', cont:'Europa', lat:45.10, lon:15.20 },
  { iso:'196', name:'Cipro', flag:'🇨🇾', cont:'Europa', lat:35.13, lon:33.43, micro:true },
  { iso:'203', name:'Repubblica Ceca', flag:'🇨🇿', cont:'Europa', lat:49.82, lon:15.47 },
  { iso:'208', name:'Danimarca', flag:'🇩🇰', cont:'Europa', lat:56.26, lon:9.50 },
  { iso:'233', name:'Estonia', flag:'🇪🇪', cont:'Europa', lat:58.60, lon:25.01 },
  { iso:'246', name:'Finlandia', flag:'🇫🇮', cont:'Europa', lat:61.92, lon:25.75 },
  { iso:'250', name:'Francia', flag:'🇫🇷', cont:'Europa', lat:46.23, lon:2.21 },
  { iso:'276', name:'Germania', flag:'🇩🇪', cont:'Europa', lat:51.17, lon:10.45 },
  { iso:'300', name:'Grecia', flag:'🇬🇷', cont:'Europa', lat:39.07, lon:21.82 },
  { iso:'348', name:'Ungheria', flag:'🇭🇺', cont:'Europa', lat:47.16, lon:19.50 },
  { iso:'352', name:'Islanda', flag:'🇮🇸', cont:'Europa', lat:64.96, lon:-19.02 },
  { iso:'372', name:'Irlanda', flag:'🇮🇪', cont:'Europa', lat:53.41, lon:-8.24 },
  { iso:'380', name:'Italia', flag:'🇮🇹', cont:'Europa', lat:41.87, lon:12.57 },
  { iso:'983', name:'Kosovo', flag:'🇽🇰', cont:'Europa', lat:42.60, lon:20.90, micro:true },
  { iso:'428', name:'Lettonia', flag:'🇱🇻', cont:'Europa', lat:56.88, lon:24.60 },
  { iso:'438', name:'Liechtenstein', flag:'🇱🇮', cont:'Europa', lat:47.17, lon:9.55, micro:true },
  { iso:'440', name:'Lituania', flag:'🇱🇹', cont:'Europa', lat:55.17, lon:23.88 },
  { iso:'442', name:'Lussemburgo', flag:'🇱🇺', cont:'Europa', lat:49.82, lon:6.13, micro:true },
  { iso:'470', name:'Malta', flag:'🇲🇹', cont:'Europa', lat:35.94, lon:14.38, micro:true },
  { iso:'498', name:'Moldavia', flag:'🇲🇩', cont:'Europa', lat:47.41, lon:28.37 },
  { iso:'492', name:'Monaco', flag:'🇲🇨', cont:'Europa', lat:43.73, lon:7.42, micro:true },
  { iso:'499', name:'Montenegro', flag:'🇲🇪', cont:'Europa', lat:42.71, lon:19.37 },
  { iso:'528', name:'Paesi Bassi', flag:'🇳🇱', cont:'Europa', lat:52.13, lon:5.29 },
  { iso:'807', name:'Macedonia del Nord', flag:'🇲🇰', cont:'Europa', lat:41.61, lon:21.75 },
  { iso:'578', name:'Norvegia', flag:'🇳🇴', cont:'Europa', lat:60.47, lon:8.47 },
  { iso:'616', name:'Polonia', flag:'🇵🇱', cont:'Europa', lat:51.92, lon:19.15 },
  { iso:'620', name:'Portogallo', flag:'🇵🇹', cont:'Europa', lat:39.40, lon:-8.22 },
  { iso:'642', name:'Romania', flag:'🇷🇴', cont:'Europa', lat:45.94, lon:24.97 },
  { iso:'643', name:'Russia', flag:'🇷🇺', cont:'Europa', lat:61.52, lon:95.32 },
  { iso:'674', name:'San Marino', flag:'🇸🇲', cont:'Europa', lat:43.94, lon:12.46, micro:true },
  { iso:'688', name:'Serbia', flag:'🇷🇸', cont:'Europa', lat:44.02, lon:21.01 },
  { iso:'703', name:'Slovacchia', flag:'🇸🇰', cont:'Europa', lat:48.67, lon:19.70 },
  { iso:'705', name:'Slovenia', flag:'🇸🇮', cont:'Europa', lat:46.15, lon:14.99 },
  { iso:'724', name:'Spagna', flag:'🇪🇸', cont:'Europa', lat:40.46, lon:-3.75 },
  { iso:'752', name:'Svezia', flag:'🇸🇪', cont:'Europa', lat:60.13, lon:18.64 },
  { iso:'756', name:'Svizzera', flag:'🇨🇭', cont:'Europa', lat:46.82, lon:8.23 },
  { iso:'804', name:'Ucraina', flag:'🇺🇦', cont:'Europa', lat:48.38, lon:31.17 },
  { iso:'826', name:'Regno Unito', flag:'🇬🇧', cont:'Europa', lat:54.50, lon:-2.50 },
  { iso:'336', name:'Città del Vaticano', flag:'🇻🇦', cont:'Europa', lat:41.90, lon:12.45, micro:true },

  // ASIA (48)
  { iso:'004', name:'Afghanistan', flag:'🇦🇫', cont:'Asia', lat:33.94, lon:67.71 },
  { iso:'051', name:'Armenia', flag:'🇦🇲', cont:'Asia', lat:40.07, lon:45.04 },
  { iso:'031', name:'Azerbaigian', flag:'🇦🇿', cont:'Asia', lat:40.14, lon:47.58 },
  { iso:'048', name:'Bahrein', flag:'🇧🇭', cont:'Asia', lat:26.07, lon:50.56, micro:true },
  { iso:'050', name:'Bangladesh', flag:'🇧🇩', cont:'Asia', lat:23.68, lon:90.36 },
  { iso:'064', name:'Bhutan', flag:'🇧🇹', cont:'Asia', lat:27.51, lon:90.43 },
  { iso:'096', name:'Brunei', flag:'🇧🇳', cont:'Asia', lat:4.54, lon:114.73, micro:true },
  { iso:'116', name:'Cambogia', flag:'🇰🇭', cont:'Asia', lat:12.57, lon:104.99 },
  { iso:'156', name:'Cina', flag:'🇨🇳', cont:'Asia', lat:35.86, lon:104.20 },
  { iso:'268', name:'Georgia', flag:'🇬🇪', cont:'Asia', lat:42.32, lon:43.36 },
  { iso:'356', name:'India', flag:'🇮🇳', cont:'Asia', lat:20.59, lon:78.96 },
  { iso:'360', name:'Indonesia', flag:'🇮🇩', cont:'Asia', lat:-2.50, lon:118.00 },
  { iso:'364', name:'Iran', flag:'🇮🇷', cont:'Asia', lat:32.43, lon:53.69 },
  { iso:'368', name:'Iraq', flag:'🇮🇶', cont:'Asia', lat:33.22, lon:43.68 },
  { iso:'376', name:'Israele', flag:'🇮🇱', cont:'Asia', lat:31.05, lon:34.85 },
  { iso:'392', name:'Giappone', flag:'🇯🇵', cont:'Asia', lat:36.20, lon:138.25 },
  { iso:'400', name:'Giordania', flag:'🇯🇴', cont:'Asia', lat:30.59, lon:36.24 },
  { iso:'398', name:'Kazakistan', flag:'🇰🇿', cont:'Asia', lat:48.02, lon:66.92 },
  { iso:'414', name:'Kuwait', flag:'🇰🇼', cont:'Asia', lat:29.31, lon:47.48 },
  { iso:'417', name:'Kirghizistan', flag:'🇰🇬', cont:'Asia', lat:41.20, lon:74.77 },
  { iso:'418', name:'Laos', flag:'🇱🇦', cont:'Asia', lat:19.86, lon:102.50 },
  { iso:'422', name:'Libano', flag:'🇱🇧', cont:'Asia', lat:33.85, lon:35.86 },
  { iso:'458', name:'Malesia', flag:'🇲🇾', cont:'Asia', lat:4.21, lon:101.98 },
  { iso:'462', name:'Maldive', flag:'🇲🇻', cont:'Asia', lat:3.20, lon:73.22, micro:true },
  { iso:'496', name:'Mongolia', flag:'🇲🇳', cont:'Asia', lat:46.86, lon:103.85 },
  { iso:'104', name:'Myanmar', flag:'🇲🇲', cont:'Asia', lat:21.92, lon:95.96 },
  { iso:'524', name:'Nepal', flag:'🇳🇵', cont:'Asia', lat:28.39, lon:84.12 },
  { iso:'408', name:'Corea del Nord', flag:'🇰🇵', cont:'Asia', lat:40.34, lon:127.51 },
  { iso:'512', name:'Oman', flag:'🇴🇲', cont:'Asia', lat:21.47, lon:55.98 },
  { iso:'586', name:'Pakistan', flag:'🇵🇰', cont:'Asia', lat:30.38, lon:69.35 },
  { iso:'275', name:'Palestina', flag:'🇵🇸', cont:'Asia', lat:31.95, lon:35.23, micro:true },
  { iso:'608', name:'Filippine', flag:'🇵🇭', cont:'Asia', lat:12.88, lon:121.77 },
  { iso:'634', name:'Qatar', flag:'🇶🇦', cont:'Asia', lat:25.35, lon:51.18, micro:true },
  { iso:'682', name:'Arabia Saudita', flag:'🇸🇦', cont:'Asia', lat:23.89, lon:45.08 },
  { iso:'702', name:'Singapore', flag:'🇸🇬', cont:'Asia', lat:1.35, lon:103.82, micro:true },
  { iso:'410', name:'Corea del Sud', flag:'🇰🇷', cont:'Asia', lat:35.91, lon:127.77 },
  { iso:'144', name:'Sri Lanka', flag:'🇱🇰', cont:'Asia', lat:7.87, lon:80.77 },
  { iso:'760', name:'Siria', flag:'🇸🇾', cont:'Asia', lat:34.80, lon:39.00 },
  { iso:'158', name:'Taiwan', flag:'🇹🇼', cont:'Asia', lat:23.70, lon:120.96 },
  { iso:'762', name:'Tagikistan', flag:'🇹🇯', cont:'Asia', lat:38.86, lon:71.28 },
  { iso:'764', name:'Thailandia', flag:'🇹🇭', cont:'Asia', lat:15.87, lon:100.99 },
  { iso:'626', name:'Timor Est', flag:'🇹🇱', cont:'Asia', lat:-8.87, lon:125.73, micro:true },
  { iso:'792', name:'Turchia', flag:'🇹🇷', cont:'Asia', lat:38.96, lon:35.24 },
  { iso:'795', name:'Turkmenistan', flag:'🇹🇲', cont:'Asia', lat:38.97, lon:59.56 },
  { iso:'784', name:'Emirati Arabi Uniti', flag:'🇦🇪', cont:'Asia', lat:23.42, lon:53.85 },
  { iso:'860', name:'Uzbekistan', flag:'🇺🇿', cont:'Asia', lat:41.38, lon:64.59 },
  { iso:'704', name:'Vietnam', flag:'🇻🇳', cont:'Asia', lat:14.06, lon:108.28 },
  { iso:'887', name:'Yemen', flag:'🇾🇪', cont:'Asia', lat:15.55, lon:48.52 },

  // AFRICA (54)
  { iso:'012', name:'Algeria', flag:'🇩🇿', cont:'Africa', lat:28.03, lon:1.66 },
  { iso:'024', name:'Angola', flag:'🇦🇴', cont:'Africa', lat:-11.20, lon:17.87 },
  { iso:'204', name:'Benin', flag:'🇧🇯', cont:'Africa', lat:9.31, lon:2.32 },
  { iso:'072', name:'Botswana', flag:'🇧🇼', cont:'Africa', lat:-22.33, lon:24.68 },
  { iso:'854', name:'Burkina Faso', flag:'🇧🇫', cont:'Africa', lat:12.24, lon:-1.56 },
  { iso:'108', name:'Burundi', flag:'🇧🇮', cont:'Africa', lat:-3.37, lon:29.92 },
  { iso:'132', name:'Capo Verde', flag:'🇨🇻', cont:'Africa', lat:16.00, lon:-24.01, micro:true },
  { iso:'120', name:'Camerun', flag:'🇨🇲', cont:'Africa', lat:7.37, lon:12.35 },
  { iso:'140', name:'Repubblica Centrafricana', flag:'🇨🇫', cont:'Africa', lat:6.61, lon:20.94 },
  { iso:'148', name:'Ciad', flag:'🇹🇩', cont:'Africa', lat:15.45, lon:18.73 },
  { iso:'174', name:'Comore', flag:'🇰🇲', cont:'Africa', lat:-11.65, lon:43.33, micro:true },
  { iso:'178', name:'Repubblica del Congo', flag:'🇨🇬', cont:'Africa', lat:-0.23, lon:15.83 },
  { iso:'180', name:'RD del Congo', flag:'🇨🇩', cont:'Africa', lat:-4.04, lon:21.76 },
  { iso:'384', name:"Costa d'Avorio", flag:'🇨🇮', cont:'Africa', lat:7.54, lon:-5.55 },
  { iso:'262', name:'Gibuti', flag:'🇩🇯', cont:'Africa', lat:11.83, lon:42.59, micro:true },
  { iso:'818', name:'Egitto', flag:'🇪🇬', cont:'Africa', lat:26.82, lon:30.80 },
  { iso:'226', name:'Guinea Equatoriale', flag:'🇬🇶', cont:'Africa', lat:1.65, lon:10.27 },
  { iso:'232', name:'Eritrea', flag:'🇪🇷', cont:'Africa', lat:15.18, lon:39.78 },
  { iso:'748', name:'Eswatini', flag:'🇸🇿', cont:'Africa', lat:-26.52, lon:31.47, micro:true },
  { iso:'231', name:'Etiopia', flag:'🇪🇹', cont:'Africa', lat:9.15, lon:40.49 },
  { iso:'266', name:'Gabon', flag:'🇬🇦', cont:'Africa', lat:-0.80, lon:11.61 },
  { iso:'270', name:'Gambia', flag:'🇬🇲', cont:'Africa', lat:13.44, lon:-15.31, micro:true },
  { iso:'288', name:'Ghana', flag:'🇬🇭', cont:'Africa', lat:7.95, lon:-1.02 },
  { iso:'324', name:'Guinea', flag:'🇬🇳', cont:'Africa', lat:9.95, lon:-9.70 },
  { iso:'624', name:'Guinea-Bissau', flag:'🇬🇼', cont:'Africa', lat:11.80, lon:-15.18 },
  { iso:'404', name:'Kenya', flag:'🇰🇪', cont:'Africa', lat:-0.02, lon:37.91 },
  { iso:'426', name:'Lesotho', flag:'🇱🇸', cont:'Africa', lat:-29.61, lon:28.23, micro:true },
  { iso:'430', name:'Liberia', flag:'🇱🇷', cont:'Africa', lat:6.43, lon:-9.43 },
  { iso:'434', name:'Libia', flag:'🇱🇾', cont:'Africa', lat:26.34, lon:17.23 },
  { iso:'450', name:'Madagascar', flag:'🇲🇬', cont:'Africa', lat:-18.77, lon:46.87 },
  { iso:'454', name:'Malawi', flag:'🇲🇼', cont:'Africa', lat:-13.25, lon:34.30 },
  { iso:'466', name:'Mali', flag:'🇲🇱', cont:'Africa', lat:17.57, lon:-4.00 },
  { iso:'478', name:'Mauritania', flag:'🇲🇷', cont:'Africa', lat:21.01, lon:-10.94 },
  { iso:'480', name:'Mauritius', flag:'🇲🇺', cont:'Africa', lat:-20.35, lon:57.55, micro:true },
  { iso:'504', name:'Marocco', flag:'🇲🇦', cont:'Africa', lat:31.79, lon:-7.09 },
  { iso:'508', name:'Mozambico', flag:'🇲🇿', cont:'Africa', lat:-18.67, lon:35.53 },
  { iso:'516', name:'Namibia', flag:'🇳🇦', cont:'Africa', lat:-22.96, lon:18.49 },
  { iso:'562', name:'Niger', flag:'🇳🇪', cont:'Africa', lat:17.61, lon:8.08 },
  { iso:'566', name:'Nigeria', flag:'🇳🇬', cont:'Africa', lat:9.08, lon:8.68 },
  { iso:'646', name:'Ruanda', flag:'🇷🇼', cont:'Africa', lat:-1.94, lon:29.87 },
  { iso:'678', name:'São Tomé e Príncipe', flag:'🇸🇹', cont:'Africa', lat:0.19, lon:6.61, micro:true },
  { iso:'686', name:'Senegal', flag:'🇸🇳', cont:'Africa', lat:14.50, lon:-14.45 },
  { iso:'690', name:'Seychelles', flag:'🇸🇨', cont:'Africa', lat:-4.68, lon:55.49, micro:true },
  { iso:'694', name:'Sierra Leone', flag:'🇸🇱', cont:'Africa', lat:8.46, lon:-11.78 },
  { iso:'706', name:'Somalia', flag:'🇸🇴', cont:'Africa', lat:5.15, lon:46.20 },
  { iso:'710', name:'Sudafrica', flag:'🇿🇦', cont:'Africa', lat:-30.56, lon:22.94 },
  { iso:'728', name:'Sudan del Sud', flag:'🇸🇸', cont:'Africa', lat:6.88, lon:31.31 },
  { iso:'729', name:'Sudan', flag:'🇸🇩', cont:'Africa', lat:12.86, lon:30.22 },
  { iso:'834', name:'Tanzania', flag:'🇹🇿', cont:'Africa', lat:-6.37, lon:34.89 },
  { iso:'768', name:'Togo', flag:'🇹🇬', cont:'Africa', lat:8.62, lon:0.82 },
  { iso:'788', name:'Tunisia', flag:'🇹🇳', cont:'Africa', lat:33.89, lon:9.54 },
  { iso:'800', name:'Uganda', flag:'🇺🇬', cont:'Africa', lat:1.37, lon:32.29 },
  { iso:'894', name:'Zambia', flag:'🇿🇲', cont:'Africa', lat:-13.13, lon:27.85 },
  { iso:'716', name:'Zimbabwe', flag:'🇿🇼', cont:'Africa', lat:-19.02, lon:29.15 },

  // NORD AMERICA & CARAIBI (23)
  { iso:'028', name:'Antigua e Barbuda', flag:'🇦🇬', cont:'Nord America', lat:17.06, lon:-61.80, micro:true },
  { iso:'044', name:'Bahamas', flag:'🇧🇸', cont:'Nord America', lat:25.03, lon:-77.40, micro:true },
  { iso:'052', name:'Barbados', flag:'🇧🇧', cont:'Nord America', lat:13.19, lon:-59.54, micro:true },
  { iso:'084', name:'Belize', flag:'🇧🇿', cont:'Nord America', lat:17.19, lon:-88.50 },
  { iso:'124', name:'Canada', flag:'🇨🇦', cont:'Nord America', lat:56.13, lon:-106.35 },
  { iso:'188', name:'Costa Rica', flag:'🇨🇷', cont:'Nord America', lat:9.75, lon:-83.75 },
  { iso:'192', name:'Cuba', flag:'🇨🇺', cont:'Nord America', lat:21.52, lon:-77.78 },
  { iso:'212', name:'Dominica', flag:'🇩🇲', cont:'Nord America', lat:15.41, lon:-61.37, micro:true },
  { iso:'214', name:'Repubblica Dominicana', flag:'🇩🇴', cont:'Nord America', lat:18.74, lon:-70.16 },
  { iso:'222', name:'El Salvador', flag:'🇸🇻', cont:'Nord America', lat:13.79, lon:-88.90 },
  { iso:'308', name:'Grenada', flag:'🇬🇩', cont:'Nord America', lat:12.12, lon:-61.68, micro:true },
  { iso:'320', name:'Guatemala', flag:'🇬🇹', cont:'Nord America', lat:15.78, lon:-90.23 },
  { iso:'332', name:'Haiti', flag:'🇭🇹', cont:'Nord America', lat:18.97, lon:-72.29 },
  { iso:'340', name:'Honduras', flag:'🇭🇳', cont:'Nord America', lat:15.20, lon:-86.24 },
  { iso:'388', name:'Giamaica', flag:'🇯🇲', cont:'Nord America', lat:18.11, lon:-77.30 },
  { iso:'484', name:'Messico', flag:'🇲🇽', cont:'Nord America', lat:23.63, lon:-102.55 },
  { iso:'558', name:'Nicaragua', flag:'🇳🇮', cont:'Nord America', lat:12.87, lon:-85.21 },
  { iso:'591', name:'Panama', flag:'🇵🇦', cont:'Nord America', lat:8.54, lon:-80.78 },
  { iso:'659', name:'Saint Kitts e Nevis', flag:'🇰🇳', cont:'Nord America', lat:17.36, lon:-62.78, micro:true },
  { iso:'662', name:'Santa Lucia', flag:'🇱🇨', cont:'Nord America', lat:13.91, lon:-60.98, micro:true },
  { iso:'670', name:'Saint Vincent e Grenadine', flag:'🇻🇨', cont:'Nord America', lat:13.25, lon:-61.20, micro:true },
  { iso:'780', name:'Trinidad e Tobago', flag:'🇹🇹', cont:'Nord America', lat:10.69, lon:-61.22, micro:true },
  { iso:'840', name:'Stati Uniti', flag:'🇺🇸', cont:'Nord America', lat:39.83, lon:-98.58 },

  // SUD AMERICA (12)
  { iso:'032', name:'Argentina', flag:'🇦🇷', cont:'Sud America', lat:-38.42, lon:-63.62 },
  { iso:'068', name:'Bolivia', flag:'🇧🇴', cont:'Sud America', lat:-16.29, lon:-63.59 },
  { iso:'076', name:'Brasile', flag:'🇧🇷', cont:'Sud America', lat:-14.24, lon:-51.93 },
  { iso:'152', name:'Cile', flag:'🇨🇱', cont:'Sud America', lat:-35.68, lon:-71.54 },
  { iso:'170', name:'Colombia', flag:'🇨🇴', cont:'Sud America', lat:4.57, lon:-74.30 },
  { iso:'218', name:'Ecuador', flag:'🇪🇨', cont:'Sud America', lat:-1.83, lon:-78.18 },
  { iso:'328', name:'Guyana', flag:'🇬🇾', cont:'Sud America', lat:4.86, lon:-58.93 },
  { iso:'600', name:'Paraguay', flag:'🇵🇾', cont:'Sud America', lat:-23.44, lon:-58.44 },
  { iso:'604', name:'Perù', flag:'🇵🇪', cont:'Sud America', lat:-9.19, lon:-75.02 },
  { iso:'740', name:'Suriname', flag:'🇸🇷', cont:'Sud America', lat:3.92, lon:-56.03 },
  { iso:'858', name:'Uruguay', flag:'🇺🇾', cont:'Sud America', lat:-32.52, lon:-55.77 },
  { iso:'862', name:'Venezuela', flag:'🇻🇪', cont:'Sud America', lat:6.42, lon:-66.59 },

  // OCEANIA & PACIFICO (14)
  { iso:'036', name:'Australia', flag:'🇦🇺', cont:'Oceania', lat:-25.27, lon:133.78 },
  { iso:'242', name:'Figi', flag:'🇫🇯', cont:'Oceania', lat:-17.71, lon:178.07, micro:true },
  { iso:'296', name:'Kiribati', flag:'🇰🇮', cont:'Oceania', lat:1.87, lon:-157.36, micro:true },
  { iso:'584', name:'Isole Marshall', flag:'🇲🇭', cont:'Oceania', lat:7.13, lon:171.18, micro:true },
  { iso:'583', name:'Micronesia', flag:'🇫🇲', cont:'Oceania', lat:7.43, lon:150.55, micro:true },
  { iso:'520', name:'Nauru', flag:'🇳🇷', cont:'Oceania', lat:-0.52, lon:166.93, micro:true },
  { iso:'554', name:'Nuova Zelanda', flag:'🇳🇿', cont:'Oceania', lat:-40.90, lon:174.89 },
  { iso:'585', name:'Palau', flag:'🇵🇼', cont:'Oceania', lat:7.51, lon:134.58, micro:true },
  { iso:'598', name:'Papua Nuova Guinea', flag:'🇵🇬', cont:'Oceania', lat:-6.31, lon:143.96 },
  { iso:'882', name:'Samoa', flag:'🇼🇸', cont:'Oceania', lat:-13.76, lon:-172.10, micro:true },
  { iso:'090', name:'Isole Salomone', flag:'🇸🇧', cont:'Oceania', lat:-9.65, lon:160.16, micro:true },
  { iso:'776', name:'Tonga', flag:'🇹🇴', cont:'Oceania', lat:-21.18, lon:-175.20, micro:true },
  { iso:'798', name:'Tuvalu', flag:'🇹🇻', cont:'Oceania', lat:-7.11, lon:177.65, micro:true },
  { iso:'548', name:'Vanuatu', flag:'🇻🇺', cont:'Oceania', lat:-15.38, lon:166.96, micro:true }
];

const BY_ISO = new Map(COUNTRIES.map(c => [c.iso, c]));
const MICRO_COUNTRIES = COUNTRIES.filter(c => c.micro);
const MICRO_SET = new Set(MICRO_COUNTRIES.map(c => c.iso));

const TERRITORY_TO_SOVEREIGN = {
  '304': '208', '234': '208',
  '630': '840', '316': '840', '850': '840', '016': '840', '580': '840',
  '540': '250', '258': '250', '254': '250', '638': '250', '312': '250', '474': '250', '175': '250',
  '238': '826', '292': '826', '060': '826', '136': '826', '796': '826', '833': '826', '831': '826', '832': '826',
  '744': '578',
  '531': '528', '533': '528', '534': '528',
  '184': '554', '570': '554', '772': '554'
};

const NAME_TO_ISO_FALLBACK = {
  'kosovo': '983',
  'republic of kosovo': '983',
  'vatican': '336',
  'holy see': '336',
  'palestine': '275',
  'taiwan': '158',
  'n. cyprus': '196',
  'northern cyprus': '196',
  'somaliland': '706'
};

const ALIASES = {
  'usa': '840', 'stati uniti d america': '840', 'america': '840',
  'uk': '826', 'inghilterra': '826', 'gran bretagna': '826',
  'olanda': '528',
  'emirati': '784', 'eau': '784', 'dubai': '784',
  'vaticano': '336', 'santa sede': '336',
  'birmania': '104',
  'sud africa': '710',
  'congo': '178', 'congo kinshasa': '180', 'repubblica democratica del congo': '180',
  'cechia': '203',
  'swaziland': '748',
  'capoverde': '132',
  'sao tome': '678',
  'trinidad': '780',
  'papua': '598',
  'salomone': '090',
  'marshall': '584',
  'saint kitts': '659', 'st kitts': '659',
  'saint vincent': '670', 'st vincent': '670',
  'antigua': '028',
  'bosnia': '070',
  'macedonia': '807'
};

const CONTINENT_WEIGHT = {
  'Europa': 1.0, 'Nord America': 1.15, 'Sud America': 1.2,
  'Asia': 1.25, 'Africa': 1.4, 'Oceania': 1.65
};

/* ========================================================================
   2. CATALOGO ESTESO & MOTORE GENERATIVO DA 2.800+ INDIZI UNICI
   ======================================================================== */
const CATEGORY_META = {
  all:     { label: 'Tutte',             icon: '🌍' },
  quirky:  { label: 'Strane & Curiose',  icon: '🤯' },
  geo:     { label: 'Geografia',         icon: '🏔️' },
  flags:   { label: 'Bandiere',          icon: '🚩' },
  culture: { label: 'Cultura & Record',  icon: '🏛️' }
};

const BASE_CLUES = [
  // --- STRANE & CURIOSE (quirky) ---
  { group:'quirky', topic:'no_rivers', cat:'🤯 Curiosità', text:'Ha zero fiumi permanenti sul proprio territorio', valid:['682','414','634','048','512','784','887','434','492','336','470','462','520','798','296','584','776','044','028'], why:'non possiede alcun corso d’acqua dolce permanente.' },
  { group:'quirky', topic:'no_trains', cat:'🤯 Curiosità', text:'Non ha alcuna rete ferroviaria attiva', valid:['352','196','470','020','674','434','562','148','140','706','226','266','646','108','887','512','414','064','626','462','598','090','548','242','882','776','296','798','520','585','583','584','332','780','044','052','662','670','308','212','028','659','084','600','740','328'], why:'non dispone di ferrovie nazionali funzionanti.' },
  { group:'quirky', topic:'sheep', cat:'🤯 Curiosità', text:'Ha più pecore che abitanti umani', valid:['554','036','858','496','352','826','372','578','148','478'], why:'conta più ovini che cittadini residenti.' },
  { group:'quirky', topic:'no_army', cat:'🤯 Curiosità', text:'Non ha un esercito permanente proprio', valid:['188','352','591','438','020','674','336','492','212','308','662','670','090','548','882','296','798','520','585','583','584','480'], why:'è uno stato sovrano privo di forze armate regolari.' },
  { group:'quirky', topic:'half_timezone', cat:'🤯 Curiosità', text:'Usa un fuso orario con scarto di 30 o 45 minuti rispetto a Greenwich', valid:['356','524','364','004','104','144','408','036','124','862'], why:'adotta un fuso orario frazionario da mezz’ora o tre quarti d’ora.' },
  { group:'quirky', topic:'spaceport', cat:'🤯 Curiosità', text:'Ospita una base di lancio orbitale attiva per razzi spaziali', valid:['840','643','156','356','392','250','398','554','376','364','408','410','826','578'], why:'possiede uno spazioporto da cui partono razzi orbitali.' },
  { group:'quirky', topic:'enclave_inside', cat:'🤯 Curiosità', text:'Racchiude completamente al proprio interno il territorio di un altro stato', valid:['380','710','056','528','756','276','724','031','051','417','860','762','050','356','512','784'], why:'contiene almeno un’enclave straniera.' },
  { group:'quirky', topic:'penguins', cat:'🤯 Curiosità', text:'I pinguini vivono allo stato selvatico sulle sue coste', valid:['032','152','710','516','554','036','218'], why:'ospita colonie naturali di pinguini.' },
  { group:'quirky', topic:'no_unesco', cat:'🤯 Curiosità', text:'Non ha alcun sito Patrimonio Mondiale UNESCO', valid:['064','096','108','174','262','226','624','328','430','462','492','520','670','678','694','706','728','748','626','776','780','798','887','659','308'], why:'non ha siti iscritti nella lista UNESCO.' },
  { group:'quirky', topic:'capital_smaller', cat:'🤯 Curiosità', text:'La sua capitale non è la città più popolosa del paese', valid:['036','076','124','156','356','840','792','756','554','710','504','566','834','384','120','204','084','068','218','104','586','398','784','674','438','470','583','585'], why:'ha una capitale più piccola della sua metropoli principale.' },
  { group:'quirky', topic:'doubly_landlocked', cat:'🤯 Curiosità', text:'È doppiamente senza sbocco sul mare (circondato solo da paesi senza sbocco sul mare)', valid:['438','860'], why:'è uno dei due soli paesi al mondo doppiamente senza sbocco sul mare.' },
  { group:'quirky', topic:'low_elevation', cat:'🤯 Curiosità', text:'Il suo punto più alto non supera i 10 metri sul livello del mare', valid:['462','798','584'], why:'è composto esclusivamente da atolli corallini bassissimi.' },
  { group:'quirky', topic:'drive_left_non_uk', cat:'🤯 Curiosità', text:'Guida a sinistra pur non avendo mai fatto parte dell’Impero Britannico', valid:['392','764','360','626','740','508','524','064'], why:'circola a sinistra senza eredità coloniale britannica.' },
  { group:'quirky', topic:'womens_suffrage', cat:'🤯 Curiosità', text:'È stato tra i primi sei paesi al mondo a concedere il voto alle donne a livello nazionale', valid:['554','036','246','578','208','352'], why:'è stato tra i pionieri assoluti del suffragio femminile.' },
  { group:'quirky', topic:'tiny_pop', cat:'🤯 Curiosità', text:'Ha meno di 100.000 abitanti in totale', valid:['336','520','798','585','674','438','492','659','584','212','020','028','690','670','308','583','776','296'], why:'ha una popolazione inferiore a centomila residenti.' },
  { group:'quirky', topic:'shared_island', cat:'🤯 Curiosità', text:'Condivide un’isola con almeno un altro stato sovrano', valid:['372','826','332','214','360','458','096','598','626','196','380','674','336','250','528'], why:'divide un’isola con un altro paese.' },
  { group:'quirky', topic:'multi_timezone', cat:'🤯 Curiosità', text:'Si estende su più fusi orari diversi', valid:['250','840','643','826','036','124','208','076','484','360','296','152','218','180','398','496','583','554','620','724','528'], why:'copre più di un fuso orario.' },
  { group:'quirky', topic:'surrounded_by_one', cat:'🤯 Curiosità', text:'È completamente circondato da un unico altro paese', valid:['674','336','426'], why:'è un’enclave sovrana circondata da un solo stato.' },
  { group:'quirky', topic:'gross_happiness', cat:'🤯 Curiosità', text:'Misura ufficialmente la Felicità Interna Lorda al posto del solo PIL', valid:['064'], why:'adotta la Felicità Interna Lorda come indice di benessere.' },
  { group:'quirky', topic:'most_lakes', cat:'🤯 Curiosità', text:'Ospita da solo più laghi di tutto il resto del mondo messo insieme', valid:['124'], why:'contiene oltre il 60% dei laghi naturali della Terra.' },
  { group:'quirky', topic:'no_mcdonalds', cat:'🤯 Curiosità', text:'Non ha alcun ristorante McDonald’s sul proprio territorio', valid:['352','068','807','499','008','364','408','116','418','104','524','064','462','496','762','795','860','417','051','887','760','004','729','728','232','706','231','404','834','800','646','108','180','178','266','226','120','140','148','562','466','854','324','624','694','430','384','288','768','204','566','024','516','072','716','894','454','508','450','690','174','132','678','270','478','434','012','788','332','084','052','212','308','659','662','670','598','090','548','296','798','520','585','583','584','776'], why:'non ospita alcun punto vendita McDonald’s.' },
  { group:'quirky', topic:'no_traffic_lights', cat:'🤯 Curiosità', text:'Non ha alcun semaforo stradale in tutto il paese', valid:['064','520','798','584','583','585','296','336','674'], why:'regola la circolazione senza semafori.' },
  { group:'quirky', topic:'under_50km2', cat:'🤯 Curiosità', text:'Ha una superficie totale inferiore a 50 chilometri quadrati', valid:['336','492','520','798','674'], why:'è uno dei cinque stati più piccoli della Terra.' },
  { group:'quirky', topic:'polar_bears', cat:'🤯 Curiosità', text:'Ospita orsi polari allo stato selvatico', valid:['124','840','643','578','208'], why:'comprende regioni artiche abitate dall’orso polare.' },
  { group:'quirky', topic:'lemurs', cat:'🤯 Curiosità', text:'I lemuri vivono esclusivamente qui allo stato selvatico', valid:['450','174'], why:'è l’habitat naturale esclusivo dei lemuri.' },
  { group:'quirky', topic:'kangaroos', cat:'🤯 Curiosità', text:'I canguri vivono allo stato selvatico sul suo territorio', valid:['036','598'], why:'ospita canguri o canguri arboricoli nativi.' },
  { group:'quirky', topic:'komodo', cat:'🤯 Curiosità', text:'Il drago di Komodo vive allo stato selvatico sulle sue isole', valid:['360'], why:'ospita le isole di Komodo e Rinca.' },
  { group:'quirky', topic:'pandas', cat:'🤯 Curiosità', text:'I panda giganti vivono allo stato selvatico sulle sue montagne', valid:['156'], why:'è l’unico paese in cui vive il panda gigante in natura.' },
  { group:'quirky', topic:'tigers_and_lions', cat:'🤯 Curiosità', text:'Ospita sia tigri che leoni allo stato selvatico', valid:['356'], why:'è l’unico paese al mondo ad avere in natura sia tigri che leoni.' },
  { group:'quirky', topic:'has_exclave', cat:'🤯 Curiosità', text:'Possiede un’exclave staccata dal resto del territorio nazionale', valid:['643','840','031','024','096','512','784','191','276','756','380','724','056','528','417','860','762','626'], why:'ha una porzione di territorio separata dal corpo principale.' },
  { group:'quirky', topic:'recursive_island', cat:'🤯 Curiosità', text:'Ha un’isola dentro un lago che si trova a sua volta su un’isola', valid:['608','124','246','360'], why:'presenta isole lacustri ricorsive.' },
  { group:'quirky', topic:'young_pop', cat:'🤯 Curiosità', text:'L’età media della sua popolazione è inferiore ai 18 anni', valid:['562','148','466','800','024','180','108','508','894','706'], why:'ha una popolazione giovanissima.' },
  { group:'quirky', topic:'border_river_capital', cat:'🤯 Curiosità', text:'La sua capitale sorge lungo un fiume che segna direttamente il confine di stato', valid:['178','180','703','040','348','688','140','148','120','600','032','858','860','795'], why:'ha una capitale fluviale di frontiera.' },
  { group:'quirky', topic:'coffee_drinkers', cat:'🤯 Curiosità', text:'È tra i primi paesi al mondo per consumo pro capite di caffè', valid:['246','578','352','208','528','752','756','056','442','124'], why:'guida la classifica mondiale dei consumatori di caffè.' },
  { group:'quirky', topic:'instrumental_anthem', cat:'🤯 Curiosità', text:'Il suo inno nazionale è esclusivamente strumentale (senza testo ufficiale)', valid:['724','070','674','983'], why:'ha un inno privo di parole ufficiali.' },
  { group:'quirky', topic:'moved_capital', cat:'🤯 Curiosità', text:'Ha spostato la propria capitale in una nuova città negli ultimi 70 anni', valid:['076','586','566','834','384','398','104','084','585','108','454','360'], why:'ha trasferito la sede del governo in una nuova capitale.' },
  { group:'quirky', topic:'pink_lakes', cat:'🤯 Curiosità', text:'Ospita un celebre lago naturale dalle acque rosa', valid:['036','686','484','724','031','124','834'], why:'possiede laghi naturalmente colorati di rosa.' },
  { group:'quirky', topic:'no_airport_capital', cat:'🤯 Curiosità', text:'Non ha alcun aeroporto entro i propri confini nazionali', valid:['020','438','492','674','336'], why:'è un microstato europeo privo di aeroporto.' },
  { group:'quirky', topic:'more_bikes', cat:'🤯 Curiosità', text:'Conta più biciclette che abitanti', valid:['528','208','276','752','246','578','756','392','156'], why:'ha un numero di biciclette superiore alla popolazione.' },
  { group:'quirky', topic:'divided_city', cat:'🤯 Curiosità', text:'Ha una città attraversata esattamente a metà da un confine internazionale', valid:['380','705','756','276','250','056','528','616','203','840','484','076','858','196','233','428'], why:'ha un centro urbano diviso da una frontiera.' },
  { group:'quirky', topic:'name_4_letters', cat:'🤯 Curiosità', text:'Il suo nome in italiano si scrive con esattamente 4 lettere', valid:['156','192','242','364','368','418','466','512','604','768','148'], why:'è formato da quattro lettere.' },
  { group:'quirky', topic:'saint_name', cat:'🤯 Curiosità', text:'Il suo nome ufficiale inizia con "San", "Saint", "Santa" o "São"', valid:['674','659','662','670','678'], why:'porta il nome di un santo.' },
  { group:'quirky', topic:'same_first_last', cat:'🤯 Curiosità', text:'Il suo nome in italiano inizia e finisce con la stessa lettera', valid:['020','012','024','032','051','036','040','232','233','231','356','360','372','352','380','512'], why:'inizia e termina con la medesima lettera.' },
  { group:'quirky', topic:'no_colonies_ever', cat:'🤯 Curiosità', text:'Non è mai stato colonizzato da una potenza europea in epoca moderna', valid:['392','764','410','408','430','231','364','792','682','524','064','496','156','004'], why:'ha conservato l’indipendenza dalle potenze coloniali europee.' },
  { group:'quirky', topic:'changed_name', cat:'🤯 Curiosità', text:'Ha cambiato ufficialmente il nome dello stato negli ultimi 40 anni', valid:['807','748','203','104','132','180','626','499','688'], why:'ha adottato una nuova denominazione ufficiale.' },
  { group:'quirky', topic:'new_volcanic_island', cat:'🤯 Curiosità', text:'Possiede un’isola vulcanica emersa dal mare in epoca recente', valid:['352','392','776','380','620','218','360','608'], why:'ha isole vulcaniche di formazione recentissima.' },
  { group:'quirky', topic:'high_railway', cat:'🤯 Curiosità', text:'Ospita una ferrovia che supera i 4.000 metri di altitudine', valid:['156','604','068','032','152','218'], why:'possiede linee ferroviarie d’alta quota oltre i 4.000 metri.' },
  { group:'quirky', topic:'argan_oil', cat:'🤯 Curiosità', text:'È l’unico luogo al mondo in cui cresce spontaneamente l’albero di argan', valid:['504'], why:'è la patria esclusiva dell’olio di argan.' },
  { group:'quirky', topic:'kiwi_bird', cat:'🤯 Curiosità', text:'Il kiwi (uccello incapace di volare) è endemico delle sue foreste', valid:['554'], why:'è l’unico habitat naturale dell’uccello kiwi.' },
  { group:'quirky', topic:'platypus', cat:'🤯 Curiosità', text:'L’ornitorinco vive allo stato selvatico nei suoi corsi d’acqua', valid:['036'], why:'è l’unico paese in cui vive l’ornitorinco.' },
  { group:'quirky', topic:'sloths', cat:'🤯 Curiosità', text:'I bradipi vivono allo stato selvatico nelle sue foreste', valid:['076','170','188','218','328','340','558','591','604','740','862'], why:'ospita bradipi nelle foreste tropicali.' },
  { group:'quirky', topic:'camel_racing', cat:'🤯 Curiosità', text:'Le corse dei cammelli sono uno sport tradizionale molto seguito', valid:['784','634','682','512','414','048','400','818'], why:'ha una forte tradizione nelle corse con i dromedari.' },
  { group:'quirky', topic:'sauna_culture', cat:'🤯 Curiosità', text:'Ha quasi tante saune quante automobili o famiglie nel paese', valid:['246','233','752'], why:'ha nella sauna un’istituzione culturale quotidiana.' },
  { group:'quirky', topic:'polders', cat:'🤯 Curiosità', text:'Circa un quarto del suo territorio si trova sotto il livello del mare', valid:['528'], why:'ha strappato al mare vaste terre tramite polder e dighe.' },
  { group:'quirky', topic:'shinkansen', cat:'🤯 Curiosità', text:'È celebre per i treni proiettile Shinkansen', valid:['392'], why:'è la patria dei treni Shinkansen.' },
  { group:'quirky', topic:'bunkers_100', cat:'🤯 Curiosità', text:'Possiede rifugi antiatomici per oltre il 100% della propria popolazione', valid:['756'], why:'dispone di bunker civili per l’intera popolazione.' },
  { group:'quirky', topic:'cheetah_fastest', cat:'🤯 Curiosità', text:'Ospita la più grande popolazione selvatica al mondo di ghepardi', valid:['516','072','710','404','834'], why:'è il principale rifugio mondiale del ghepardo.' },
  { group:'quirky', topic:'orangutan', cat:'🤯 Curiosità', text:'Gli oranghi vivono allo stato selvatico nelle sue foreste pluviali', valid:['360','458'], why:'ospita le isole di Borneo e Sumatra.' },
  { group:'quirky', topic:'galapagos_tortoise', cat:'🤯 Curiosità', text:'Ospita tartarughe giganti allo stato selvatico', valid:['218','690'], why:'custodisce le Galápagos o l’atollo di Aldabra.' },

  // --- BANDIERE & SIMBOLI (flags) ---
  { group:'flags', topic:'flag_shape', cat:'🚩 Bandiere', text:'La sua bandiera nazionale non ha forma rettangolare', valid:['524','756','336'], why:'ha una bandiera quadrata o a doppio pennone.' },
  { group:'flags', topic:'flag_purple', cat:'🚩 Bandiere', text:'La sua bandiera contiene il colore viola', valid:['212','558','222','068','724'], why:'include una sfumatura di viola nel disegno ufficiale.' },
  { group:'flags', topic:'flag_weapons', cat:'🚩 Bandiere', text:'Raffigura un’arma da fuoco, una spada o una lancia sulla bandiera', valid:['508','024','682','512','320','332','404','748','144'], why:'mostra un’arma sul vessillo nazionale.' },
  { group:'flags', topic:'flag_tree', cat:'🚩 Bandiere', text:'Raffigura un albero o una foglia ben riconoscibile sulla bandiera', valid:['124','422','226','084','332','242','308'], why:'ha un simbolo arboreo o botanico centrale.' },
  { group:'flags', topic:'flag_bird', cat:'🚩 Bandiere', text:'Raffigura un uccello sulla propria bandiera nazionale', valid:['484','320','800','212','218','894','716','598','296','818','498','499','008','398','170','068'], why:'presenta un uccello sulla bandiera.' },
  { group:'flags', topic:'flag_map', cat:'🚩 Bandiere', text:'La sua bandiera mostra la sagoma geografica del paese stesso', valid:['196','983'], why:'raffigura la silhouette del proprio territorio.' },
  { group:'flags', topic:'flag_union_jack', cat:'🚩 Bandiere', text:'Ha la Union Jack britannica nell’angolo della bandiera', valid:['036','554','242','798'], why:'mantiene la Union Jack nel cantone.' },
  { group:'flags', topic:'flag_crescent', cat:'🚩 Bandiere', text:'La sua bandiera include una luna crescente e una o più stelle', valid:['792','586','012','788','458','702','031','795','860','478','174','462','434','096','524'], why:'combina mezzaluna e stelle nel vessillo.' },
  { group:'flags', topic:'flag_two_colors', cat:'🚩 Bandiere', text:'La sua bandiera è composta unicamente da due colori', valid:['616','492','360','392','246','752','208','756','040','804','300','376','682','706','585','583','776','096','504','704','156','792','788','012','050','398','417','428','008','470','268'], why:'utilizza esclusivamente due colori.' },
  { group:'flags', topic:'flag_nordic_cross', cat:'🚩 Bandiere', text:'La sua bandiera ha una croce scandinava decentrata verso l’asta', valid:['208','578','752','246','352'], why:'adotta la classica croce nordica.' },
  { group:'flags', topic:'flag_sun', cat:'🚩 Bandiere', text:'La sua bandiera raffigura un sole con raggi', valid:['032','858','392','608','158','524','496','398','417','807','646','516','584','296','028','332','188','218','170','862','068'], why:'include il disco solare nel disegno.' },
  { group:'flags', topic:'flag_constellation', cat:'🚩 Bandiere', text:'La sua bandiera mostra una costellazione astronomica reale', valid:['036','554','076','598','882'], why:'raffigura la Croce del Sud o altre costellazioni.' },
  { group:'flags', topic:'flag_dragon', cat:'🚩 Bandiere', text:'La sua bandiera presenta un drago mitologico', valid:['064','470'], why:'mostra un drago.' },
  { group:'flags', topic:'flag_text', cat:'🚩 Bandiere', text:'Ha un testo scritto o un motto leggibile sulla bandiera nazionale', valid:['682','364','368','076','004','084','214','222','320','332','558','600','674','724','470','096'], why:'include parole o iscrizioni ufficiali sul vessillo.' },
  { group:'flags', topic:'flag_vertical_tricolor', cat:'🚩 Bandiere', text:'La sua bandiera è un tricolore a tre bande verticali', valid:['380','250','372','056','642','498','020','148','466','324','686','384','120','566','484','320','604','052','670','496'], why:'ha tre fasce verticali affiancate.' },
  { group:'flags', topic:'flag_two_sided', cat:'🚩 Bandiere', text:'La sua bandiera ha il fronte diverso dal retro', valid:['600','682'], why:'presenta un disegno differente sui due lati.' },
  { group:'flags', topic:'flag_no_rwb', cat:'🚩 Bandiere', text:'La sua bandiera non contiene né il rosso, né il bianco, né il blu', valid:['388','478'], why:'usa solo verde, giallo e nero o verde e giallo.' },
  { group:'flags', topic:'flag_diagonal', cat:'🚩 Bandiere', text:'La sua bandiera ha una banda diagonale o una croce a X', valid:['388','826','268','108','780','516','178','180','834','090','584','659','096','064','626','328','070'], why:'presenta linee diagonali.' },
  { group:'flags', topic:'flag_crown', cat:'🚩 Bandiere', text:'Raffigura una corona reale sulla propria bandiera', valid:['724','688','499','438','674','336','748'], why:'include una corona araldica nel disegno.' },
  { group:'flags', topic:'flag_book', cat:'🚩 Bandiere', text:'Raffigura un libro aperto sulla bandiera', valid:['508','214','222','320','332','004','068'], why:'mostra un libro aperto nel vessillo.' },
  { group:'flags', topic:'flag_lion', cat:'🚩 Bandiere', text:'Raffigura un leone sulla bandiera', valid:['144','499','724','242','328','748'], why:'mostra un leone nel vessillo.' },
  { group:'flags', topic:'flag_6_7_star', cat:'🚩 Bandiere', text:'Raffigura una stella a 6 o 7 punte sulla bandiera', valid:['376','400','036','108','226','705','191','524','212','308'], why:'ha almeno una stella a sei o sette punte.' },
  { group:'flags', topic:'flag_50_stars', cat:'🚩 Bandiere', text:'La sua bandiera ha esattamente 50 stelle', valid:['840'], why:'porta una stella per ciascuno dei 50 stati federati.' },
  { group:'flags', topic:'flag_building', cat:'🚩 Bandiere', text:'Raffigura un edificio o un monumento sulla bandiera', valid:['116','004','724','674','336','470'], why:'raffigura un tempio, un castello o una torre.' },
  { group:'flags', topic:'flag_chevron', cat:'🚩 Bandiere', text:'La sua bandiera ha un triangolo o cuneo laterale', valid:['710','690','174','084','212','308','328','776','096','626','728'], why:'presenta un triangolo laterale nel disegno.' },
  { group:'flags', topic:'flag_one_star', cat:'🚩 Bandiere', text:'La sua bandiera contiene una sola stella', valid:['704','418','116','694','108','626','242','308','520','690','508','024'], why:'ha una singola stella.' },
  { group:'flags', topic:'flag_five_colors', cat:'🚩 Bandiere', text:'La sua bandiera combina cinque o più colori distinti', valid:['710','140','690','728','508','716','516','404','800','232','174','480','212','084','320','222','558','068','218','484','670','308','028'], why:'utilizza almeno cinque colori ufficiali.' },
  { group:'flags', topic:'flag_shield', cat:'🚩 Bandiere', text:'Mostra uno scudo araldico al centro della bandiera', valid:['404','748','620','724','020','674','498','688','191','703','705','214','222','188','084','218','068','598','242'], why:'include uno stemma a scudo nel disegno.' },
  { group:'flags', topic:'flag_gear_wheel', cat:'🚩 Bandiere', text:'Raffigura una ruota dentata o un ingranaggio sulla bandiera', valid:['024','104'], why:'mostra un ingranaggio simbolo del lavoro industriale.' },
  { group:'flags', topic:'flag_circle_center', cat:'🚩 Bandiere', text:'Ha un cerchio o disco pieno al centro della bandiera', valid:['392','050','585','410','417','562','356','418','076','788','496'], why:'presenta un disco centrale.' },

  // --- GEOGRAFIA, CONFINI & NATURA (geo) ---
  { group:'geo', topic:'equator', cat:'🏔️ Geografia', text:'È attraversato dalla linea dell’Equatore', valid:['218','170','076','678','266','178','180','800','404','706','462','360','296'], why:'si trova a cavallo dell’Equatore.' },
  { group:'geo', topic:'tropic_cancer', cat:'🏔️ Geografia', text:'È attraversato dal Tropico del Cancro', valid:['484','044','478','466','012','562','434','818','682','784','512','356','050','104','156','158'], why:'è tagliato dal Tropico del Cancro.' },
  { group:'geo', topic:'tropic_capricorn', cat:'🏔️ Geografia', text:'È attraversato dal Tropico del Capricorno', valid:['152','032','600','076','516','072','710','508','450','036','776'], why:'è attraversato dal Tropico del Capricorno.' },
  { group:'geo', topic:'prime_meridian', cat:'🏔️ Geografia', text:'È attraversato dal Meridiano di Greenwich (0° longitudine)', valid:['826','250','724','012','466','854','768','288'], why:'si trova lungo il meridiano 0°.' },
  { group:'geo', topic:'arctic_circle', cat:'🏔️ Geografia', text:'È attraversato dal Circolo Polare Artico', valid:['840','124','208','352','578','752','246','643'], why:'si estende oltre il Circolo Polare Artico.' },
  { group:'geo', topic:'borders_8', cat:'🏔️ Geografia', text:'Confina via terra con almeno 8 paesi diversi', valid:['156','643','076','276','250','180','834','894','040','356','792'], why:'ha otto o più confini terrestri.' },
  { group:'geo', topic:'borders_1', cat:'🏔️ Geografia', text:'Confina via terra con un solo altro stato sovrano', valid:['620','372','826','124','208','426','674','336','492','270','634','096','626','598','332','214','410'], why:'ha un unico vicino terrestre.' },
  { group:'geo', topic:'landlocked_sa', cat:'🏔️ Geografia', text:'È uno stato senza sbocco sul mare in Sud America', valid:['068','600'], why:'è uno dei due paesi sudamericani privi di costa.' },
  { group:'geo', topic:'landlocked_af', cat:'🏔️ Geografia', text:'È uno stato senza sbocco sul mare in Africa', valid:['466','854','562','148','140','728','231','800','646','108','454','894','716','072','426','748'], why:'è un paese africano interamente continentale.' },
  { group:'geo', topic:'landlocked_as', cat:'🏔️ Geografia', text:'È uno stato senza sbocco sul mare in Asia', valid:['496','398','860','795','417','762','004','524','064','418','051','031'], why:'non ha accesso diretto agli oceani.' },
  { group:'geo', topic:'landlocked_eu', cat:'🏔️ Geografia', text:'È uno stato senza sbocco sul mare in Europa', valid:['756','040','203','703','348','112','498','688','807','983','442','438','020','674','336'], why:'è un paese europeo senza sbocchi sul mare.' },
  { group:'geo', topic:'two_oceans', cat:'🏔️ Geografia', text:'Si affaccia sia sull’Oceano Pacifico che sull’Atlantico / Mar dei Caraibi', valid:['170','591','188','558','340','320','484','840','124','152'], why:'bagna entrambi i grandi bacini oceanici.' },
  { group:'geo', topic:'peaks_7000', cat:'🏔️ Geografia', text:'Ospita almeno una vetta sopra i 7.000 metri di altitudine', valid:['524','156','356','586','064','004','762','417'], why:'comprende cime oltre i 7.000 metri.' },
  { group:'geo', topic:'peaks_andes', cat:'🏔️ Geografia', text:'Ospita una vetta sopra i 6.000 metri nelle Ande', valid:['032','152','068','604','218'], why:'raggiunge oltre 6.000 metri lungo le Ande.' },
  { group:'geo', topic:'transcontinental', cat:'🏔️ Geografia', text:'Il suo territorio si estende a cavallo di due continenti', valid:['643','792','398','818','031','268','360','591'], why:'è un paese transcontinentale.' },
  { group:'geo', topic:'over_1000_islands', cat:'🏔️ Geografia', text:'Comprende oltre 1.000 isole', valid:['360','608','392','246','752','578','124','840','152','233','300','462','584','583','090'], why:'conta più di mille isole.' },
  { group:'geo', topic:'sahara', cat:'🏔️ Geografia', text:'Ospita una parte del Deserto del Sahara', valid:['012','434','818','504','788','478','466','562','148','729','232'], why:'comprende una porzione del Sahara.' },
  { group:'geo', topic:'amazon_forest', cat:'🏔️ Geografia', text:'Ospita una parte della Foresta Amazzonica', valid:['076','604','170','862','218','068','328','740'], why:'rientra nel bacino amazzonico.' },
  { group:'geo', topic:'caspian_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Caspio', valid:['643','398','795','364','031'], why:'bagna il Mar Caspio.' },
  { group:'geo', topic:'black_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Nero', valid:['804','643','268','792','100','642'], why:'ha coste lungo il Mar Nero.' },
  { group:'geo', topic:'red_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Rosso', valid:['818','729','232','262','682','887','400','376'], why:'si affaccia sulle acque del Mar Rosso.' },
  { group:'geo', topic:'persian_gulf', cat:'🏔️ Geografia', text:'Si affaccia sul Golfo Persico', valid:['364','368','414','682','048','634','784','512'], why:'bagna il Golfo Persico.' },
  { group:'geo', topic:'baltic_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Baltico', valid:['752','246','643','233','428','440','616','276','208'], why:'ha coste sul Mar Baltico.' },
  { group:'geo', topic:'adriatic_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Adriatico', valid:['380','705','191','070','499','008'], why:'ha coste lungo il Mar Adriatico.' },
  { group:'geo', topic:'aegean_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Egeo', valid:['300','792'], why:'bagna il Mar Egeo.' },
  { group:'geo', topic:'bengal_bay', cat:'🏔️ Geografia', text:'Si affaccia sul Golfo del Bengala', valid:['356','050','104','764','458','360','144'], why:'si affaccia sul Golfo del Bengala.' },
  { group:'geo', topic:'guinea_gulf', cat:'🏔️ Geografia', text:'Si affaccia sul Golfo di Guinea', valid:['430','384','288','768','204','566','120','226','266','678'], why:'bagna il Golfo di Guinea.' },
  { group:'geo', topic:'danube', cat:'🏔️ Geografia', text:'Il fiume Danubio attraversa o segna il confine del paese', valid:['276','040','703','348','191','688','100','642','498','804'], why:'è bagnato dal Danubio.' },
  { group:'geo', topic:'nile', cat:'🏔️ Geografia', text:'Il fiume Nilo attraversa il paese', valid:['818','729','728','231','800','404','834','646','108','180','232'], why:'fa parte del bacino del Nilo.' },
  { group:'geo', topic:'mekong', cat:'🏔️ Geografia', text:'Il fiume Mekong attraversa o segna il confine del paese', valid:['156','104','418','764','116','704'], why:'è attraversato dal Mekong.' },
  { group:'geo', topic:'rhine', cat:'🏔️ Geografia', text:'Il fiume Reno attraversa o segna il confine del paese', valid:['756','438','040','276','250','528'], why:'è lungo il corso del Reno.' },
  { group:'geo', topic:'congo_river', cat:'🏔️ Geografia', text:'Il fiume Congo attraversa o segna il confine del paese', valid:['180','178','024','894','834','140','120'], why:'fa parte del bacino del Congo.' },
  { group:'geo', topic:'niger_river', cat:'🏔️ Geografia', text:'Il fiume Niger attraversa il paese', valid:['324','466','562','204','566'], why:'è bagnato dal fiume Niger.' },
  { group:'geo', topic:'zambezi', cat:'🏔️ Geografia', text:'Il fiume Zambesi attraversa o segna il confine del paese', valid:['894','024','516','072','716','508'], why:'è attraversato dallo Zambesi.' },
  { group:'geo', topic:'alps', cat:'🏔️ Geografia', text:'Ospita una parte della catena delle Alpi', valid:['250','756','380','040','276','438','705','492'], why:'comprende settori delle Alpi.' },
  { group:'geo', topic:'pyrenees', cat:'🏔️ Geografia', text:'Ospita una parte dei Pirenei', valid:['724','250','020'], why:'si trova lungo i Pirenei.' },
  { group:'geo', topic:'carpathians', cat:'🏔️ Geografia', text:'Ospita una parte dei Carpazi', valid:['203','703','616','348','804','642','688'], why:'è attraversato dai Carpazi.' },
  { group:'geo', topic:'caucasus', cat:'🏔️ Geografia', text:'Ospita una parte della catena del Caucaso', valid:['643','268','051','031'], why:'sorge nella regione del Caucaso.' },
  { group:'geo', topic:'kalahari_namib', cat:'🏔️ Geografia', text:'Ospita una parte del Deserto del Kalahari o del Namib', valid:['072','516','710','024','894','716'], why:'comprende aree aride dell’Africa australe.' },
  { group:'geo', topic:'gobi', cat:'🏔️ Geografia', text:'Ospita una parte del Deserto del Gobi', valid:['496','156'], why:'include il deserto del Gobi.' },
  { group:'geo', topic:'geysers', cat:'🏔️ Geografia', text:'Ha geyser naturali attivi sul proprio territorio', valid:['352','840','554','152','643','392','404','231','068'], why:'presenta attività geotermica con geyser attivi.' },
  { group:'geo', topic:'caribbean_micro', cat:'🏔️ Geografia', text:'È uno stato insulare indipendente dei Caraibi', valid:['028','044','052','212','308','659','662','670','780','192','332','214','388'], why:'è una nazione insulare caraibica.' },
  { group:'geo', topic:'pacific_island', cat:'🏔️ Geografia', text:'È una nazione insulare dell’Oceania', valid:['242','296','584','583','520','585','598','882','090','776','798','548','554'], why:'è uno stato insulare dell’Oceania.' },
  { group:'geo', topic:'indian_ocean_island', cat:'🏔️ Geografia', text:'È una nazione insulare dell’Oceano Indiano', valid:['450','480','690','174','462','144','048','702','360','626'], why:'sorge nell’Oceano Indiano.' },
  { group:'geo', topic:'atlantic_island', cat:'🏔️ Geografia', text:'È un paese insulare dell’Oceano Atlantico', valid:['132','678','352','372','826','044'], why:'è uno stato insulare nell’Atlantico.' },
  { group:'geo', topic:'area_2m', cat:'🏔️ Geografia', text:'Ha una superficie superiore a 2 milioni di km²', valid:['643','124','156','840','076','036','356','032','398','012','180','682'], why:'rientra tra i dodici paesi più vasti della Terra.' },
  { group:'geo', topic:'great_lakes_af', cat:'🏔️ Geografia', text:'Si affaccia sul Lago Vittoria o sul Lago Tanganica', valid:['800','404','834','180','108','894'], why:'bagna i Grandi Laghi africani.' },
  { group:'geo', topic:'coral_reef', cat:'🏔️ Geografia', text:'Possiede grandi barriere coralline tropicali', valid:['036','084','360','608','242','598','090','462','044','818','682'], why:'ospita estese formazioni coralline.' },
  { group:'geo', topic:'atacama_namib', cat:'🏔️ Geografia', text:'Ospita il deserto di Atacama o il deserto costiero del Namib', valid:['152','604','516','024'], why:'ospita questi deserti costieri iper-aridi.' },
  { group:'geo', topic:'active_volcanoes', cat:'🏔️ Geografia', text:'Ha vulcani attivi che eruttano con regolarità', valid:['380','352','360','392','840','218','320','558','188','152','604','598','548'], why:'ospita vulcani in attività persistente.' },
  { group:'geo', topic:'fjords', cat:'🏔️ Geografia', text:'Presenta profondi fiordi glaciali lungo la costa', valid:['578','352','554','152','124','840','208','752'], why:'ha valli glaciali invase dal mare.' },
  { group:'geo', topic:'mediterranean', cat:'🏔️ Geografia', text:'Si affaccia sul Mar Mediterraneo', valid:['724','250','492','380','470','705','191','070','499','008','300','792','196','760','422','376','275','818','434','788','012','504'], why:'bagna il Mar Mediterraneo.' },
  { group:'geo', topic:'mesopotamia_rivers', cat:'🏔️ Geografia', text:'Il fiume Tigri o l’Eufrate attraversa il paese', valid:['792','760','368','364'], why:'fa parte del bacino mesopotamico.' },
  { group:'geo', topic:'north_sea', cat:'🏔️ Geografia', text:'Si affaccia sul Mare del Nord', valid:['826','578','208','276','528','056','250'], why:'ha coste lungo il Mare del Nord.' },
  { group:'geo', topic:'strait_chokepoint', cat:'🏔️ Geografia', text:'Si affaccia su uno stretto marittimo strategico (Gibilterra, Hormuz, Malacca, Bab el-Mandeb o Bosforo)', valid:['724','504','364','512','784','458','360','702','887','262','232','792'], why:'controlla o bagna uno stretto marittimo globale.' },
  { group:'geo', topic:'indus_ganges', cat:'🏔️ Geografia', text:'Il fiume Indo, Gange o Brahmaputra attraversa il paese', valid:['156','356','586','524','050','064'], why:'appartiene ai grandi bacini del subcontinente indiano.' },
  { group:'geo', topic:'parana_plata', cat:'🏔️ Geografia', text:'Il fiume Paraná o Rio de la Plata attraversa o segna il confine del paese', valid:['076','600','032','858','068'], why:'fa parte del bacino platense.' },
  { group:'geo', topic:'great_lakes_na', cat:'🏔️ Geografia', text:'Si affaccia sui Grandi Laghi del Nord America o sul Lago Titicaca', valid:['124','840','604','068'], why:'bagna uno di questi grandi bacini lacustri.' },
  { group:'geo', topic:'taiga', cat:'🏔️ Geografia', text:'Possiede vaste foreste boreali (taiga) o tundra artica', valid:['643','124','840','246','752','578','352','233','428'], why:'ha ampie regioni subartiche.' },
  { group:'geo', topic:'waterfalls_canyons', cat:'🏔️ Geografia', text:'Ospita cascate monumentali o canyon celebri (Niagara, Iguazú, Vittoria, Angel o Grand Canyon)', valid:['840','124','076','032','862','894','716'], why:'custodisce queste meraviglie naturali.' },
  { group:'geo', topic:'archipelagos_famous', cat:'🏔️ Geografia', text:'Comprende arcipelaghi celebri come Baleari, Canarie, Azzorre, Galápagos o Hawaii', valid:['724','620','218','840','578','380','300','250'], why:'include arcipelaghi famosi.' },

  // --- CULTURA, SPORT, CUCINA, SCIENZA & RECORD (culture) ---
  { group:'culture', topic:'lang_portuguese', cat:'🏛️ Cultura', text:'Il portoghese è una lingua ufficiale', valid:['620','076','024','508','624','132','678','626','226'], why:'ha il portoghese tra le lingue ufficiali.' },
  { group:'culture', topic:'lang_french_non_eu', cat:'🏛️ Cultura', text:'Il francese è una lingua ufficiale fuori dall’Europa', valid:['124','332','686','466','854','562','148','324','384','768','204','120','140','266','178','180','646','108','262','174','450','690','480','548','226'], why:'adotta il francese fuori dall’Europa.' },
  { group:'culture', topic:'lang_spanish', cat:'🏛️ Cultura', text:'Lo spagnolo è lingua ufficiale', valid:['724','484','320','340','222','558','188','591','192','214','170','862','218','604','068','152','032','858','600','226'], why:'ha lo spagnolo come lingua ufficiale.' },
  { group:'culture', topic:'lang_german', cat:'🏛️ Cultura', text:'Il tedesco è lingua ufficiale o co-ufficiale', valid:['276','040','756','438','442','056','380'], why:'riconosce il tedesco a livello nazionale o regionale.' },
  { group:'culture', topic:'lang_arabic', cat:'🏛️ Cultura', text:'L’arabo è lingua ufficiale', valid:['012','048','174','262','818','368','400','414','422','434','478','504','512','275','634','682','706','729','760','788','784','887','148','232'], why:'ha l’arabo come lingua ufficiale.' },
  { group:'culture', topic:'lang_swahili', cat:'🏛️ Cultura', text:'Lo swahili è lingua ufficiale o nazionale', valid:['834','404','800','646','108','180','174'], why:'usa lo swahili come lingua nazionale.' },
  { group:'culture', topic:'lang_russian', cat:'🏛️ Cultura', text:'Il russo è lingua ufficiale o co-ufficiale', valid:['643','112','398','417','762'], why:'mantiene il russo tra le lingue ufficiali.' },
  { group:'culture', topic:'custom_script', cat:'🏛️ Cultura', text:'Usa un sistema di scrittura proprio non latino, non cirillico e non arabo', valid:['392','156','410','408','158','356','764','116','418','104','268','051','376','300','231','232','462','144','524','064','050'], why:'impiega un alfabeto o sistema sillabico proprio.' },
  { group:'culture', topic:'fifa_winners', cat:'🏛️ Cultura', text:'Ha vinto almeno una Coppa del Mondo FIFA maschile', valid:['076','276','380','032','250','858','826','724'], why:'ha conquistato il titolo mondiale di calcio.' },
  { group:'culture', topic:'olympic_hosts', cat:'🏛️ Cultura', text:'Ha ospitato i Giochi Olimpici (estivi o invernali)', valid:['300','250','840','826','752','056','528','276','756','578','380','392','036','040','484','124','643','070','410','724','156','076'], why:'è stato paese ospitante delle Olimpiadi.' },
  { group:'culture', topic:'monarchies', cat:'🏛️ Cultura', text:'È una monarchia tuttora regnante', valid:['826','724','528','056','442','438','492','208','578','752','392','764','116','458','096','064','682','400','512','634','414','048','504','426','748','776','124','036','554','388','044','052','084','308','659','662','670','028','598','090','798','336'], why:'ha un sovrano come capo di stato.' },
  { group:'culture', topic:'pop_100m', cat:'🏛️ Cultura', text:'Ha più di 100 milioni di abitanti', valid:['356','156','840','360','586','566','076','050','643','484','231','392','608','818','180','704'], why:'supera i cento milioni di abitanti.' },
  { group:'culture', topic:'coffee_prod', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di caffè', valid:['076','704','170','360','231','340','356','800','484','604'], why:'è un grande esportatore mondiale di caffè.' },
  { group:'culture', topic:'cocoa_prod', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di cacao', valid:['384','288','360','566','218','120','076','604','214','170'], why:'è un grande produttore globale di cacao.' },
  { group:'culture', topic:'copper_prod', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di rame', valid:['152','604','180','156','840','643','036','894','484','398'], why:'estrae enormi quantità di rame.' },
  { group:'culture', topic:'diamond_prod', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di diamanti grezzi', valid:['643','072','124','024','710','180','516','716','694','426'], why:'è uno dei principali estrattori mondiali di diamanti.' },
  { group:'culture', topic:'pyramids', cat:'🏛️ Cultura', text:'Conserva piramidi antiche visitabili sul proprio territorio', valid:['818','729','484','320','084','340','222','604','368','380'], why:'ha piramidi monumentali antiche.' },
  { group:'culture', topic:'capital_2000m', cat:'🏛️ Cultura', text:'La sua capitale si trova a più di 2.000 metri di altitudine', valid:['068','218','170','231','232','064','887','484','426'], why:'ha una capitale d’alta quota oltre i 2.000 metri.' },
  { group:'culture', topic:'uses_usd', cat:'🏛️ Cultura', text:'Usa il Dollaro Statunitense come valuta ufficiale', valid:['840','218','222','591','626','584','583','585','716'], why:'adotta ufficialmente il dollaro USA.' },
  { group:'culture', topic:'eu_non_member', cat:'🏛️ Cultura', text:'Si trova in Europa ma non fa parte dell’Unione Europea', valid:['826','756','578','352','804','112','498','688','070','499','008','807','983','020','492','674','336','438','643'], why:'è uno stato europeo esterno all’UE.' },
  { group:'culture', topic:'opec', cat:'🏛️ Cultura', text:'È membro dell’OPEC', valid:['682','364','368','414','784','862','434','012','566','266','226','178'], why:'fa parte del cartello OPEC.' },
  { group:'culture', topic:'post_1990', cat:'🏛️ Cultura', text:'Ha ottenuto l’indipendenza dopo il 1990', valid:['728','626','499','688','983','232','585','804','112','498','233','428','440','268','051','031','398','860','795','417','762','705','191','070','807','203','703'], why:'è divenuto stato sovrano dal 1991 in poi.' },
  { group:'culture', topic:'federal', cat:'🏛️ Cultura', text:'È una repubblica federale', valid:['840','276','076','356','643','484','032','040','756','056','566','231','036','124','458','586','524','368','784','706','728','070','583','174','659'], why:'ha un’organizzazione costituzionale federale.' },
  { group:'culture', topic:'f1_gp', cat:'🏛️ Cultura', text:'Ospita un circuito del Mondiale di Formula 1', valid:['380','492','826','724','040','348','056','528','031','702','392','634','048','682','784','036','156','124','840','484','076'], why:'ospita una gara di Formula 1.' },
  { group:'culture', topic:'cfa_franc', cat:'🏛️ Cultura', text:'Usa il Franco CFA come valuta', valid:['686','466','854','562','384','768','204','624','120','140','148','178','226','266'], why:'utilizza il Franco CFA.' },
  { group:'culture', topic:'rupee', cat:'🏛️ Cultura', text:'La sua valuta si chiama Rupia', valid:['356','586','524','144','462','480','690','360'], why:'adotta la Rupia (o Rupiah).' },
  { group:'culture', topic:'peso', cat:'🏛️ Cultura', text:'La sua valuta si chiama Peso', valid:['484','192','214','170','152','032','858','608'], why:'utilizza il Peso.' },
  { group:'culture', topic:'dinar', cat:'🏛️ Cultura', text:'La sua valuta si chiama Dinaro', valid:['012','788','434','400','368','414','048','688','807'], why:'ha il Dinaro come moneta.' },
  { group:'culture', topic:'krone', cat:'🏛️ Cultura', text:'La sua valuta si chiama Corona', valid:['752','578','208','352','203'], why:'usa la Corona.' },
  { group:'culture', topic:'grand_slam', cat:'🏛️ Cultura', text:'Ha vinto almeno un torneo del Grande Slam di tennis in singolare', valid:['840','036','250','826','752','724','276','756','688','643','380','032','203','616','642','191','040','152','076','124','392','112','398','710'], why:'ha conquistato un Major di tennis in singolare.' },
  { group:'culture', topic:'winter_gold', cat:'🏛️ Cultura', text:'Ha vinto almeno una medaglia d’oro ai Giochi Olimpici Invernali', valid:['578','840','276','040','124','756','752','643','380','250','528','246','410','392','156','826','203','616','036','705','191','703','112','804','398','233','428','100','056','724','554','348'], why:'ha vinto almeno un oro olimpico invernale.' },
  { group:'culture', topic:'cricket', cat:'🏛️ Cultura', text:'Il cricket è lo sport nazionale più seguito del paese', valid:['356','586','050','144','036','554','710','826','388','052','780','328','004','716','524','372'], why:'ha nel cricket il suo sport principale.' },
  { group:'culture', topic:'rugby', cat:'🏛️ Cultura', text:'Il rugby a 15 è uno degli sport nazionali principali', valid:['554','710','036','826','372','250','242','882','776','268','516','032'], why:'ha una grande tradizione nel rugby.' },
  { group:'culture', topic:'fifa_hosts', cat:'🏛️ Cultura', text:'Ha ospitato una Coppa del Mondo FIFA maschile', valid:['858','380','250','076','756','752','152','826','484','276','032','724','840','392','410','710','643','634','124'], why:'ha organizzato almeno un’edizione dei Mondiali.' },
  { group:'culture', topic:'seven_wonders', cat:'🏛️ Cultura', text:'Ospita una delle Sette Meraviglie del Mondo Moderno', valid:['380','356','156','400','484','604','076'], why:'custodisce uno dei sette monumenti eletti meraviglia moderna.' },
  { group:'culture', topic:'supertall', cat:'🏛️ Cultura', text:'Ospita un grattacielo alto più di 500 metri', valid:['784','458','156','682','410','158','840'], why:'ha almeno un megagrattacielo oltre 500 metri.' },
  { group:'culture', topic:'hsr_300', cat:'🏛️ Cultura', text:'Ha treni ad alta velocità che viaggiano a oltre 300 km/h', valid:['392','250','276','724','380','156','410','158','682','504','360','826','056','528'], why:'dispone di linee ferroviarie ad altissima velocità.' },
  { group:'culture', topic:'wine_top10', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di vino', valid:['380','250','724','840','036','152','032','710','276','620','642','348','040','554','300'], why:'è un grande produttore vitivinicolo.' },
  { group:'culture', topic:'martial_arts', cat:'🏛️ Cultura', text:'È la patria storica di una celebre arte marziale', valid:['392','156','410','764','076','376','608','104','116','704'], why:'ha dato origine a un’arte marziale celebre.' },
  { group:'culture', topic:'oscar_foreign', cat:'🏛️ Cultura', text:'Ha vinto almeno un Oscar per il Miglior Film Internazionale', valid:['380','250','724','392','643','208','528','276','752','203','032','756','040','348','152','484','410','158','070','710','012','364','124','826','616'], why:'ha vinto l’Oscar al miglior film straniero.' },
  { group:'culture', topic:'nuclear_power', cat:'🏛️ Cultura', text:'Produce elettricità tramite centrali nucleari civili', valid:['840','250','156','643','410','124','804','826','724','752','056','246','756','203','703','348','100','642','705','356','586','392','364','784','112','051','032','076','484','710'], why:'dispone di reattori nucleari attivi.' },
  { group:'culture', topic:'olive_oil', cat:'🏛️ Cultura', text:'È tra i principali produttori mondiali di olio d’oliva', valid:['724','380','300','788','792','504','620','760','012','818','400','422','376','032','152','036'], why:'è un grande produttore olivicolo.' },
  { group:'culture', topic:'tea_prod', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di tè', valid:['156','356','404','144','792','704','360','392','364','032','800','050','454','834'], why:'coltiva grandi quantità di tè.' },
  { group:'culture', topic:'rice_prod', cat:'🏛️ Cultura', text:'È tra i primi 10 produttori mondiali di riso', valid:['156','356','050','360','704','764','104','608','392','586','076','116','410','524','818'], why:'è un grande produttore globale di riso.' },
  { group:'culture', topic:'antarctica_base', cat:'🏛️ Cultura', text:'Gestisce una base scientifica permanente in Antartide', valid:['840','643','032','152','036','554','826','250','380','276','392','156','356','410','710','578','752','246','616','804','076','604','858','218','170','100','203','056','528','724','792','112'], why:'ha stazioni scientifiche permanenti in Antartide.' },
  { group:'culture', topic:'eurovision', cat:'🏛️ Cultura', text:'Ha vinto l’Eurovision Song Contest almeno due volte', valid:['372','752','250','442','528','826','376','756','380','208','578','804','040'], why:'ha trionfato più volte all’Eurovision.' },
  { group:'culture', topic:'uses_euro', cat:'🏛️ Cultura', text:'Usa l’Euro come valuta ufficiale', valid:['380','250','276','724','620','372','056','528','442','040','246','233','428','440','703','705','191','300','196','470','020','492','674','336','499','983','100'], why:'adotta l’Euro.' },
  { group:'culture', topic:'nobel_winners', cat:'🏛️ Cultura', text:'Annovera almeno un vincitore del Premio Nobel nella sua storia', valid:['840','826','276','250','752','643','392','124','756','040','528','380','616','208','578','372','036','056','356','724','156','710','203','348','032','804','246','818','376','152','300','484','170','554','620','076','112','642','586','050','364','792','608','104','704','410','158','188','320','430','404','180','231','887','788','368','051','604','862','566','288','834'], why:'ha almeno un cittadino insignito del Nobel.' },
  { group:'culture', topic:'cuisines_famous', cat:'🏛️ Cultura', text:'È la patria storica del ceviche o del pisco', valid:['604','152'], why:'ha una tradizione gastronomica legata a ceviche e pisco.' },
  { group:'culture', topic:'cuisines_kimchi', cat:'🏛️ Cultura', text:'È celebre per il kimchi come piatto nazionale', valid:['410','408'], why:'ha il kimchi come simbolo della propria cucina.' },
  { group:'culture', topic:'cuisines_mate', cat:'🏛️ Cultura', text:'L’infuso di yerba mate è una bevanda tradizionale quotidiana', valid:['032','858','600','076'], why:'ha una forte cultura legata al mate.' },
  { group:'culture', topic:'music_origins', cat:'🏛️ Cultura', text:'È la patria d’origine del tango, della samba, del flamenco o del reggae', valid:['032','858','076','724','388'], why:'ha dato origine a uno di questi generi musicali.' }
];

/* ========================================================================
   2B. DATABASE ENCICLOPEDICO & INDIZI PROCEDURALI SINGOLI (ZERO DOPPIE RICHIESTE)
   ======================================================================== */
const FEATURED_BORDER_TARGETS = [
  '380','250','276','724','616','804','642','688','756','040',
  '156','356','364','682','792','398','764','704','458','360',
  '818','504','012','566','231','404','834','180','710','516',
  '840','484','320','076','032','170','604','068','152','862'
];

const LAND_BORDERS = {
  '380':['250','756','040','705','674','336'],
  '250':['056','442','276','756','380','492','724','020','076','740','528'],
  '276':['208','616','203','040','756','250','442','056','528'],
  '724':['620','250','020','504'],
  '616':['276','203','703','804','112','440','643'],
  '804':['616','703','348','642','498','112','643'],
  '642':['804','498','100','688','348'],
  '688':['348','642','100','807','983','499','070','191'],
  '756':['250','276','040','438','380'],
  '040':['276','203','703','348','705','380','756','438'],
  '156':['408','643','496','398','417','762','004','586','356','524','064','104','418','704'],
  '356':['586','156','524','064','104','050'],
  '364':['368','792','051','031','795','004','586'],
  '682':['400','368','414','634','784','512','887'],
  '792':['300','100','268','051','031','364','368','760'],
  '398':['643','156','417','860','795'],
  '764':['104','418','116','458'],
  '704':['156','418','116'],
  '458':['764','096','360'],
  '360':['458','626','598'],
  '818':['434','729','376','275'],
  '504':['012','478','724'],
  '012':['788','434','562','466','478','504'],
  '566':['204','562','148','120'],
  '231':['232','262','706','404','728','729'],
  '404':['728','231','706','834','800'],
  '834':['404','800','646','108','180','894','454','508'],
  '180':['178','140','728','800','646','108','834','894','024'],
  '710':['516','072','716','508','748','426'],
  '516':['024','894','072','710'],
  '840':['124','484'],
  '484':['840','320','084'],
  '320':['484','084','340','222'],
  '076':['858','032','600','068','604','170','862','328','740','250'],
  '032':['152','068','600','076','858'],
  '170':['591','862','076','604','218'],
  '604':['218','170','076','068','152'],
  '068':['604','076','600','032','152'],
  '152':['604','068','032'],
  '862':['170','076','328']
};

const CAPITALS = {
  '008':'Tirana','020':'Andorra la Vella','040':'Vienna','112':'Minsk','056':'Bruxelles','070':'Sarajevo','100':'Sofia','191':'Zagabria','196':'Nicosia','203':'Praga','208':'Copenaghen','233':'Tallinn','246':'Helsinki','250':'Parigi','276':'Berlino','300':'Atene','348':'Budapest','352':'Reykjavík','372':'Dublino','380':'Roma','983':'Pristina','428':'Riga','438':'Vaduz','440':'Vilnius','442':'Lussemburgo','470':'La Valletta','498':'Chișinău','492':'Monaco','499':'Podgorica','528':'Amsterdam','807':'Skopje','578':'Oslo','616':'Varsavia','620':'Lisbona','642':'Bucarest','643':'Mosca','674':'Città di San Marino','688':'Belgrado','703':'Bratislava','705':'Lubiana','724':'Madrid','752':'Stoccolma','756':'Berna','804':'Kiev','826':'Londra','336':'Città del Vaticano',
  '004':'Kabul','051':'Erevan','031':'Baku','048':'Manama','050':'Dacca','064':'Thimphu','096':'Bandar Seri Begawan','116':'Phnom Penh','156':'Pechino','268':'Tbilisi','356':'Nuova Delhi','360':'Giacarta','364':'Teheran','368':'Baghdad','376':'Gerusalemme','392':'Tokyo','400':'Amman','398':'Astana','414':'Madinat al-Kuwait','417':'Biškek','418':'Vientiane','422':'Beirut','458':'Kuala Lumpur','462':'Malé','496':'Ulan Bator','104':'Naypyidaw','524':'Katmandu','408':'Pyongyang','512':'Mascate','586':'Islamabad','275':'Ramallah','608':'Manila','634':'Doha','682':'Riad','702':'Singapore','410':'Seul','144':'Sri Jayawardenepura Kotte','760':'Damasco','158':'Taipei','762':'Dušanbe','764':'Bangkok','626':'Dili','792':'Ankara','795':'Aşgabat','784':'Abu Dhabi','860':'Tashkent','704':'Hanoi','887':'Sana’a',
  '012':'Algeri','024':'Luanda','204':'Porto-Novo','072':'Gaborone','854':'Ouagadougou','108':'Gitega','132':'Praia','120':'Yaoundé','140':'Bangui','148':'N’Djamena','174':'Moroni','178':'Brazzaville','180':'Kinshasa','384':'Yamoussoukro','262':'Gibuti','818':'Il Cairo','226':'Malabo','232':'Asmara','748':'Mbabane','231':'Addis Abeba','266':'Libreville','270':'Banjul','288':'Accra','324':'Conakry','624':'Bissau','404':'Nairobi','426':'Maseru','430':'Monrovia','434':'Tripoli','450':'Antananarivo','454':'Lilongwe','466':'Bamako','478':'Nouakchott','480':'Port Louis','504':'Rabat','508':'Maputo','516':'Windhoek','562':'Niamey','566':'Abuja','646':'Kigali','678':'São Tomé','686':'Dakar','690':'Victoria','694':'Freetown','706':'Mogadiscio','710':'Pretoria','728':'Giuba','729':'Khartum','834':'Dodoma','768':'Lomé','788':'Tunisi','800':'Kampala','894':'Lusaka','716':'Harare',
  '028':'Saint John’s','044':'Nassau','052':'Bridgetown','084':'Belmopan','124':'Ottawa','188':'San José','192':'L’Avana','212':'Roseau','214':'Santo Domingo','222':'San Salvador','308':'Saint George’s','320':'Città del Guatemala','332':'Port-au-Prince','340':'Tegucigalpa','388':'Kingston','484':'Città del Messico','558':'Managua','591':'Panama','659':'Basseterre','662':'Castries','670':'Kingstown','780':'Port of Spain','840':'Washington',
  '032':'Buenos Aires','068':'Sucre','076':'Brasilia','152':'Santiago','170':'Bogotá','218':'Quito','328':'Georgetown','600':'Asunción','604':'Lima','740':'Paramaribo','858':'Montevideo','862':'Caracas',
  '036':'Canberra','242':'Suva','296':'Tarawa Sud','584':'Majuro','583':'Palikir','520':'Yaren','554':'Wellington','585':'Ngerulmud','598':'Port Moresby','882':'Apia','090':'Honiara','776':'Nuku’alofa','798':'Funafuti','548':'Port Vila'
};

function buildProceduralClues() {
  const out = [];
  const seenText = new Set(BASE_CLUES.map(c => c.text));

  const addClue = (group, topic, cat, text, validList, why) => {
    const uniqueValid = Array.from(new Set(validList)).filter(iso => BY_ISO.has(iso));
    if (uniqueValid.length < 2 || uniqueValid.length > 85) return;
    if (seenText.has(text)) return;
    seenText.add(text);
    out.push({ group, topic, cat, text, valid: uniqueValid, why });
  };

  // 1. Confini terrestri diretti (40 paesi chiave)
  FEATURED_BORDER_TARGETS.forEach(iso => {
    const target = BY_ISO.get(iso);
    const valid = (LAND_BORDERS[iso] || []).filter(n => BY_ISO.has(n));
    if (!target || valid.length < 2) return;
    addClue('geo', `border_${iso}`, '🏔️ Geografia', `Confina via terra con ${target.name}`, valid, `condivide un confine terrestre con ${target.name}.`);
  });

  // 2. Proprietà grammaticali singole e pulite (stile Farflung)
  const sameInit = COUNTRIES.filter(c => {
    const cap = CAPITALS[c.iso];
    if (!cap) return false;
    const c1 = c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')[0]?.toUpperCase();
    const c2 = cap.normalize('NFD').replace(/[\u0300-\u036f]/g, '')[0]?.toUpperCase();
    return c1 && c1 === c2;
  }).map(c => c.iso);
  addClue('culture', 'same_init_cap', '🏛️ Cultura', 'La sua capitale inizia con la stessa lettera del nome del paese', sameInit, 'ha paese e capitale con la stessa iniziale.');

  const multiWord = COUNTRIES.filter(c => c.name.trim().includes(' ')).map(c => c.iso);
  addClue('quirky', 'multi_word_country', '🤯 Curiosità', 'Il suo nome in italiano è composto da almeno due parole', multiWord, 'ha un nome formato da più parole.');

  const multiWordCap = COUNTRIES.filter(c => (CAPITALS[c.iso] || '').trim().includes(' ')).map(c => c.iso);
  addClue('culture', 'multi_word_cap', '🏛️ Cultura', 'Il nome della sua capitale è composto da due o più parole', multiWordCap, 'ha una capitale dal nome composto.');

  const endsConsonant = COUNTRIES.filter(c => /[bcdfghjklmnpqrstvwxyz]$/i.test(c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))).map(c => c.iso);
  addClue('quirky', 'ends_consonant', '🤯 Curiosità', 'Il suo nome in italiano termina con una consonante', endsConsonant, 'termina con una consonante.');

  const doubleLetter = COUNTRIES.filter(c => /([a-z])\1/i.test(c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))).map(c => c.iso);
  addClue('quirky', 'double_letter', '🤯 Curiosità', 'Il suo nome in italiano contiene una lettera doppia', doubleLetter, 'contiene una doppia nel nome.');

  // 3. Iniziali più significative di paesi e capitali (solo lettere con 4-18 paesi)
  'ABCDEFGIKLMNOPRSTUVZ'.split('').forEach(letter => {
    const startsCountry = COUNTRIES.filter(c => {
      const ch = c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')[0]?.toUpperCase();
      return ch === letter;
    }).map(c => c.iso);
    if (startsCountry.length >= 4 && startsCountry.length <= 18) {
      addClue('quirky', `init_c_${letter}`, '🤯 Curiosità', `Il suo nome in italiano inizia con la lettera "${letter}"`, startsCountry, `comincia con la lettera ${letter}.`);
    }

    const startsCap = COUNTRIES.filter(c => {
      const cap = CAPITALS[c.iso];
      if (!cap) return false;
      const cleanCap = cap.replace(/^(Il |La |L’|Città di |Città del )/i, '');
      const ch = cleanCap.normalize('NFD').replace(/[\u0300-\u036f]/g, '')[0]?.toUpperCase();
      return ch === letter;
    }).map(c => c.iso);
    if (startsCap.length >= 4 && startsCap.length <= 18) {
      addClue('culture', `init_cap_${letter}`, '🏛️ Cultura', `La sua capitale inizia con la lettera "${letter}"`, startsCap, `ha una capitale che inizia con la lettera ${letter}.`);
    }
  });

  // 4. Lunghezza esatta del nome del paese e della capitale
  [5, 6, 7, 8, 9, 10].forEach(len => {
    const byNameLen = COUNTRIES.filter(c => c.name.replace(/[^a-zA-ZÀ-ÿ]/g, '').length === len).map(c => c.iso);
    if (byNameLen.length >= 5 && byNameLen.length <= 35) {
      addClue('quirky', `len_c_${len}`, '🤯 Curiosità', `Il suo nome in italiano ha esattamente ${len} lettere`, byNameLen, `è composto da ${len} lettere.`);
    }

    const byCapLen = COUNTRIES.filter(c => {
      const cap = CAPITALS[c.iso];
      return cap && cap.replace(/[^a-zA-ZÀ-ÿ]/g, '').length === len;
    }).map(c => c.iso);
    if (byCapLen.length >= 5 && byCapLen.length <= 35) {
      addClue('culture', `len_cap_${len}`, '🏛️ Cultura', `Il nome della sua capitale ha esattamente ${len} lettere`, byCapLen, `ha una capitale scritta con ${len} lettere.`);
    }
  });

  return out;
}

const CLUES = [
  ...BASE_CLUES,
  ...buildProceduralClues()
];

/* ========================================================================
   3. RARITÀ, BIOMI, STORAGE & MEDAGLIE
   ======================================================================== */
const RARITY = {
  40:  { label: 'Comune',     color: '#64748b', mapFill: '#94a3b8' },
  55:  { label: 'Non Comune', color: '#16a34a', mapFill: '#4ade80' },
  70:  { label: 'Raro',       color: '#0284c7', mapFill: '#38bdf8' },
  85:  { label: 'Elusivo',    color: '#ea580c', mapFill: '#fb923c' },
  100: { label: 'Farflung 💎', color: '#9333ea', mapFill: '#c084fc' },
  0:   { label: 'Fuori Rotta', color: '#dc2626', mapFill: '#f87171' }
};

const BIOMES = [
  { min: 0,   name: 'Campo Base',      icon: '⛺' },
  { min: 100, name: 'Prateria',        icon: '🌿' },
  { min: 200, name: 'Foresta',         icon: '🌲' },
  { min: 300, name: 'Altopiano',       icon: '⛰️' },
  { min: 400, name: 'Vetta Alpina',    icon: '🏔️' },
  { min: 450, name: 'Confini Remoti',  icon: '🌌' }
];

function getBiome(km) {
  let current = BIOMES[0];
  let next = null;
  for (let i = 0; i < BIOMES.length; i++) {
    if (km >= BIOMES[i].min) {
      current = BIOMES[i];
      next = BIOMES[i + 1] || null;
    }
  }
  return { current, next };
}

function computeRarityMap(clue) {
  const validSet = new Set(clue.valid.filter(iso => BY_ISO.has(iso)));
  const scored = [];
  validSet.forEach(iso => {
    const c = BY_ISO.get(iso);
    let score = CONTINENT_WEIGHT[c.cont] || 1.0;
    if (c.micro) score += 1.45;
    if (['Oceania', 'Africa'].includes(c.cont)) score += 0.25;
    scored.push({ iso, score });
  });
  scored.sort((a, b) => a.score - b.score);

  const map = new Map();
  const n = scored.length;
  scored.forEach((item, idx) => {
    if (n === 1) { map.set(item.iso, 100); return; }
    const pct = idx / (n - 1);
    const c = BY_ISO.get(item.iso);
    let km = 40;
    if (c.micro && pct >= 0.55) km = 100;
    else if (pct >= 0.82) km = 100;
    else if (pct >= 0.62) km = 85;
    else if (pct >= 0.40) km = 70;
    else if (pct >= 0.20) km = 55;
    map.set(item.iso, km);
  });
  return map;
}

const STORAGE_KEY = 'farflung_inf_v7';
const defaultStore = {
  expeditionNum: 1,
  bestExpedition: 0,
  bestEndless: 0,
  bestSurvival: 0,
  bestOverallStreak: 0,
  profile: {
    name: `Esploratore #${Math.floor(100 + Math.random() * 899)}`,
    avatar: '🧭'
  },
  seenClues: [],
  localLeaderboard: [],
  found: {},
  stats: {
    totalGuesses: 0,
    correctGuesses: 0,
    totalGems: 0,
    expeditionsCompleted: 0,
    expeditionKmSum: 0,
    byGroup: {
      quirky: { ok: 0, tot: 0 },
      geo: { ok: 0, tot: 0 },
      flags: { ok: 0, tot: 0 },
      culture: { ok: 0, tot: 0 }
    }
  },
  medals: {},
  prefs: { dark: false, sound: true, category: 'all', hideNames: false, hideBorders: false, timer: 0 }
};

function cloneDefaultStore() {
  return JSON.parse(JSON.stringify(defaultStore));
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('farflung_inf_v6') || localStorage.getItem('farflung_inf_v5');
    if (!raw) return cloneDefaultStore();
    const parsed = JSON.parse(raw);
    const mergedStats = {
      ...defaultStore.stats,
      ...(parsed.stats || {}),
      byGroup: {
        quirky: { ...defaultStore.stats.byGroup.quirky, ...(parsed.stats?.byGroup?.quirky || {}) },
        geo: { ...defaultStore.stats.byGroup.geo, ...(parsed.stats?.byGroup?.geo || {}) },
        flags: { ...defaultStore.stats.byGroup.flags, ...(parsed.stats?.byGroup?.flags || {}) },
        culture: { ...defaultStore.stats.byGroup.culture, ...(parsed.stats?.byGroup?.culture || {}) }
      }
    };
    return {
      ...cloneDefaultStore(),
      ...parsed,
      profile: { ...defaultStore.profile, ...(parsed.profile || {}) },
      prefs: { ...defaultStore.prefs, ...(parsed.prefs || {}) },
      stats: mergedStats,
      medals: parsed.medals || {},
      seenClues: Array.isArray(parsed.seenClues) ? parsed.seenClues : [],
      localLeaderboard: Array.isArray(parsed.localLeaderboard) ? parsed.localLeaderboard : [],
      found: parsed.found || {}
    };
  } catch {
    return cloneDefaultStore();
  }
}
function saveStore() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
}
const store = loadStore();

/* ========================================================================
   3A. MOTORE EFFETTI SONORI CARTOGRAFICI (WEB AUDIO API) & MEDAGLIE
   ======================================================================== */
let audioCtx = null;
function getAudioCtx() {
  if (!store.prefs.sound) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playSound(type) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const tone = (freq, endFreq, dur, wave = 'sine', vol = 0.12, delay = 0) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + delay);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
    gain.gain.setValueAtTime(0.0008, now + delay);
    gain.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + dur + 0.03);
  };

  const noiseBurst = (dur, filterFreq, filterType = 'bandpass', vol = 0.08, delay = 0) => {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now + delay);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, now + delay);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now + delay);
  };

  if (type === 'pin') {
    noiseBurst(0.06, 950, 'bandpass', 0.14, 0);
    tone(220, 72, 0.12, 'triangle', 0.18, 0);
    tone(1180, 740, 0.07, 'sine', 0.06, 0.01);
  } else if (type === 'clear') {
    tone(340, 520, 0.08, 'sine', 0.07, 0);
  } else if (type === 'whoosh') {
    noiseBurst(0.22, 650, 'bandpass', 0.07, 0);
    tone(260, 590, 0.20, 'sine', 0.08, 0);
    tone(520, 880, 0.18, 'triangle', 0.04, 0.04);
  } else if (type === 'tick') {
    tone(880, 620, 0.05, 'triangle', 0.09, 0);
  } else if (type === 'tier40') {
    tone(261.63, null, 0.16, 'triangle', 0.11, 0);
    tone(329.63, null, 0.18, 'triangle', 0.11, 0.06);
    tone(392.00, null, 0.26, 'sine', 0.13, 0.12);
  } else if (type === 'tier55') {
    tone(293.66, null, 0.14, 'triangle', 0.11, 0);
    tone(369.99, null, 0.15, 'triangle', 0.12, 0.055);
    tone(440.00, null, 0.18, 'triangle', 0.12, 0.11);
    tone(587.33, null, 0.30, 'sine', 0.14, 0.165);
  } else if (type === 'tier70') {
    tone(329.63, null, 0.14, 'triangle', 0.12, 0);
    tone(415.30, null, 0.14, 'triangle', 0.12, 0.05);
    tone(493.88, null, 0.16, 'triangle', 0.13, 0.10);
    tone(659.25, null, 0.24, 'sine', 0.14, 0.15);
    tone(830.61, null, 0.36, 'sine', 0.13, 0.20);
  } else if (type === 'tier85') {
    tone(196.00, null, 0.38, 'triangle', 0.11, 0);
    tone(392.00, null, 0.14, 'triangle', 0.12, 0);
    tone(493.88, null, 0.14, 'triangle', 0.12, 0.055);
    tone(587.33, null, 0.15, 'triangle', 0.13, 0.11);
    tone(783.99, null, 0.28, 'sine', 0.15, 0.165);
    tone(987.77, null, 0.42, 'sine', 0.13, 0.22);
    tone(1174.66, null, 0.45, 'sine', 0.08, 0.26);
  } else if (type === 'gem' || type === 'tier100') {
    tone(130.81, null, 0.55, 'triangle', 0.13, 0);
    tone(261.63, null, 0.48, 'triangle', 0.11, 0.02);
    tone(523.25, null, 0.16, 'triangle', 0.13, 0);
    tone(659.25, null, 0.16, 'triangle', 0.13, 0.055);
    tone(783.99, null, 0.18, 'triangle', 0.14, 0.11);
    tone(1046.50, null, 0.36, 'sine', 0.16, 0.165);
    tone(1318.51, null, 0.44, 'sine', 0.14, 0.22);
    tone(1567.98, null, 0.52, 'sine', 0.12, 0.275);
    tone(2093.00, null, 0.62, 'sine', 0.09, 0.33);
    noiseBurst(0.28, 3200, 'highpass', 0.045, 0.16);
  } else if (type === 'err') {
    tone(233.08, 174.61, 0.18, 'triangle', 0.13, 0);
    tone(185.00, 116.54, 0.30, 'triangle', 0.14, 0.13);
    noiseBurst(0.14, 320, 'lowpass', 0.08, 0.12);
  } else if (type === 'radar') {
    tone(480, 920, 0.20, 'sine', 0.12, 0);
    tone(920, 640, 0.25, 'sine', 0.09, 0.18);
    tone(1280, 960, 0.22, 'sine', 0.05, 0.34);
  } else if (type === 'camp') {
    tone(261.63, null, 0.45, 'triangle', 0.11, 0);
    tone(392.00, null, 0.16, 'triangle', 0.12, 0);
    tone(493.88, null, 0.16, 'triangle', 0.12, 0.08);
    tone(587.33, null, 0.20, 'triangle', 0.13, 0.16);
    tone(783.99, null, 0.46, 'sine', 0.15, 0.25);
    tone(1046.50, null, 0.52, 'sine', 0.11, 0.33);
  } else if (type === 'record') {
    tone(261.63, null, 0.60, 'triangle', 0.13, 0);
    tone(523.25, null, 0.14, 'triangle', 0.13, 0);
    tone(659.25, null, 0.14, 'triangle', 0.13, 0.07);
    tone(783.99, null, 0.14, 'triangle', 0.14, 0.14);
    tone(1046.50, null, 0.24, 'sine', 0.15, 0.21);
    tone(880.00, null, 0.16, 'triangle', 0.13, 0.32);
    tone(1046.50, null, 0.55, 'sine', 0.16, 0.41);
    tone(1567.98, null, 0.60, 'sine', 0.11, 0.45);
  }
}

const MEDALS_DEF = [
  { id:'first_gem',      icon:'💎', name:'Cacciatore di Gemme',   desc:'Trova una risposta Farflung (100 km)' },
  { id:'perfect_500',    icon:'👑', name:'Spedizione Perfetta',   desc:'Raggiungi 500 km in una partita da 5 indizi' },
  { id:'world_tour',     icon:'🌐', name:'Giro del Mondo',        desc:'Indovina 5 continenti diversi in 5 indizi' },
  { id:'atoll_master',   icon:'🏝️', name:'Signore degli Atolli',  desc:'Scopri almeno 8 stati insulari/microstati' },
  { id:'blind_carto',    icon:'🙈', name:'Cartografo Cieco',      desc:'Completa una spedizione senza confini (⭐)' },
  { id:'atlas_25',       icon:'🗺️', name:'Esploratore Esperto',   desc:'Scopri 25 paesi diversi nell\'Atlante' },
  { id:'atlas_75',       icon:'🧭', name:'Maestro dell\'Atlante', desc:'Scopri 75 paesi diversi nell\'Atlante' },
  { id:'streak_10',      icon:'🔥', name:'Inarrestabile',         desc:'Raggiungi una serie di 10 risposte consecutive' }
];

function evaluateMedals() {
  const m = store.medals;
  if (store.stats.totalGems >= 1) m.first_gem = true;
  if (store.bestExpedition >= 500) m.perfect_500 = true;
  if (store.bestEndless >= 10 || store.bestOverallStreak >= 10 || game.bestRunStreak >= 10) m.streak_10 = true;
  const foundIsos = Object.keys(store.found);
  if (foundIsos.length >= 25) m.atlas_25 = true;
  if (foundIsos.length >= 75) m.atlas_75 = true;
  const microFound = foundIsos.filter(iso => MICRO_SET.has(iso)).length;
  if (microFound >= 8) m.atoll_master = true;
  if (game.mode === 'expedition' && game.history.length >= 5) {
    const conts = new Set(game.history.filter(h => h.km > 0 && h.iso).map(h => BY_ISO.get(h.iso)?.cont).filter(Boolean));
    if (conts.size >= 5) m.world_tour = true;
    if (store.prefs.hideBorders && game.totalKm >= 200) m.blind_carto = true;
  }
}

function haversineKm(lon1, lat1, lon2, lat2) {
  const toRad = d => d * Math.PI / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/* ========================================================================
   4. STATO PARTITA & PESCA INDIZI ANTI-RIPETIZIONE BILANCIATA
   ======================================================================== */
const game = {
  mode: 'expedition',
  phase: 'guessing',
  round: 1,
  totalKm: 0,
  gems: 0,
  streak: 0,
  bestRunStreak: 0,
  lives: 3,
  history: [],
  sessionUsedClues: new Set(),
  nearestIso: null,
  radarContinent: null,
  clueCollapsed: false,
  clue: null,
  rarityMap: new Map(),
  pinIso: null,
  pinWorldPt: null,
  timerId: null,
  timeLeft: 0,
  clueDeck: [],
  deckCategory: null
};

function getPoolForCategory(cat) {
  if (!cat || cat === 'all') return CLUES;
  const sub = CLUES.filter(c => c.group === cat);
  return sub.length ? sub : CLUES;
}

function refillClueDeck(cat) {
  const pool = getPoolForCategory(cat);
  const seenSet = new Set(store.seenClues || []);
  let candidates = pool.filter(c => !seenSet.has(c.text) && !game.sessionUsedClues.has(c.text));
  if (candidates.length === 0) {
    const poolTexts = new Set(pool.map(c => c.text));
    store.seenClues = (store.seenClues || []).filter(t => !poolTexts.has(t));
    saveStore();
    candidates = pool.filter(c => !game.sessionUsedClues.has(c.text));
    if (candidates.length === 0) {
      game.sessionUsedClues.clear();
      candidates = [...pool];
    }
  }
  // Mescolamento Fisher-Yates
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  // Bilanciamento: favorisce gli indizi curati puri e separa temi simili consecutivi
  const baseTexts = new Set(BASE_CLUES.map(b => b.text));
  candidates.sort((a, b) => {
    const aBase = baseTexts.has(a.text) ? 0 : 1;
    const bBase = baseTexts.has(b.text) ? 0 : 1;
    if (aBase !== bBase && Math.random() < 0.35) return aBase - bBase;
    return 0;
  });
  for (let i = 1; i < candidates.length; i++) {
    const t1 = (candidates[i - 1].topic || candidates[i - 1].group).split('_')[0];
    const t2 = (candidates[i].topic || candidates[i].group).split('_')[0];
    if (t1 === t2) {
      const swapIdx = candidates.findIndex((c, idx) => idx > i && (c.topic || c.group).split('_')[0] !== t1);
      if (swapIdx !== -1) {
        [candidates[i], candidates[swapIdx]] = [candidates[swapIdx], candidates[i]];
      }
    }
  }
  game.clueDeck = candidates;
  game.deckCategory = cat;
}

function drawClue() {
  const cat = store.prefs.category || 'all';
  if (game.deckCategory !== cat || game.clueDeck.length === 0) {
    refillClueDeck(cat);
  }
  const chosen = game.clueDeck.pop();
  game.sessionUsedClues.add(chosen.text);
  if (!store.seenClues.includes(chosen.text)) {
    store.seenClues.push(chosen.text);
    const maxHistory = Math.max(160, Math.floor(CLUES.length * 0.85));
    if (store.seenClues.length > maxHistory) {
      store.seenClues = store.seenClues.slice(-Math.floor(CLUES.length * 0.75));
    }
    saveStore();
  }
  return chosen;
}

function normStr(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, '').trim();
}

function normalizeIso(rawId, props = {}) {
  if (rawId !== undefined && rawId !== null && String(rawId).trim() !== '') {
    const padded = String(rawId).trim().padStart(3, '0');
    if (TERRITORY_TO_SOVEREIGN[padded]) return TERRITORY_TO_SOVEREIGN[padded];
    if (BY_ISO.has(padded)) return padded;
  }
  const pName = normStr(props.name || props.NAME || props.admin || '');
  if (pName && NAME_TO_ISO_FALLBACK[pName]) return NAME_TO_ISO_FALLBACK[pName];
  return null;
}

/* ========================================================================
   5. MOTORE MAPPA INFINITA (PROIEZIONE MERCATORE + 3 COPIE SINCRONIZZATE)
   ======================================================================== */
let svg, worldStage, zoomBehavior, projection, geoPath;
let worldLandFeatures = [];
let currentTransform = d3.zoomIdentity;
const WORLD_W = 1000;
const WORLD_H = 740;
const TILE_OFFSETS = [-1, 0, 1];
let copyGroups = [];

function fetchWithTimeout(url, ms = 7500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(id));
}

async function loadWorldTopology() {
  const urls = [
    'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json',
    'https://unpkg.com/world-atlas@2/countries-50m.json',
    'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
    'https://unpkg.com/world-atlas@2/countries-110m.json'
  ];
  for (const url of urls) {
    try {
      const res = await fetchWithTimeout(url, 8000);
      if (res.ok) return await res.json();
    } catch {}
  }
  throw new Error('Impossibile scaricare la cartografia');
}

function renderInfiniteMap(topology) {
  const container = document.getElementById('map-container');
  const W = container.clientWidth || window.innerWidth;
  const H = container.clientHeight || window.innerHeight;

  svg = d3.select('#world-svg')
    .attr('viewBox', `0 0 ${W} ${H}`)
    .attr('preserveAspectRatio', 'xMidYMid slice');
  svg.selectAll('*').remove();

  projection = d3.geoMercator()
    .scale(WORLD_W / (2 * Math.PI))
    .translate([WORLD_W / 2, WORLD_H * 0.56]);

  geoPath = d3.geoPath().projection(projection);

  const allCountries = topojson.feature(topology, topology.objects.countries).features
    .filter(f => String(f.id) !== '010');

  allCountries.forEach(f => {
    f._iso = normalizeIso(f.id, f.properties || {});
  });
  worldLandFeatures = allCountries;

  worldStage = svg.append('g').attr('class', 'world-stage');
  copyGroups = [];

  const graticule = d3.geoGraticule().step([30, 30])();

  for (const offset of TILE_OFFSETS) {
    const gCopy = worldStage.append('g')
      .attr('class', 'world-copy')
      .attr('transform', `translate(${offset * WORLD_W}, 0)`);

    gCopy.append('path')
      .datum(graticule)
      .attr('d', geoPath)
      .attr('fill', 'none')
      .attr('stroke', 'var(--ocean-grid)')
      .attr('stroke-width', 0.8)
      .style('pointer-events', 'none');

    gCopy.append('g')
      .attr('class', 'layer-territories')
      .selectAll('path')
      .data(allCountries.filter(f => !f._iso))
      .enter()
      .append('path')
      .attr('class', 'territory-path')
      .attr('d', geoPath);

    gCopy.append('g')
      .attr('class', 'layer-countries')
      .selectAll('path')
      .data(allCountries.filter(f => !!f._iso))
      .enter()
      .append('path')
      .attr('class', 'country-path')
      .attr('data-iso', d => d._iso)
      .attr('d', geoPath)
      .on('pointerenter', function(event, d) {
        if (event.pointerType === 'mouse') showHover(event, d._iso);
      })
      .on('pointermove', function(event, d) {
        if (event.pointerType === 'mouse') moveHover(event, d._iso);
      })
      .on('pointerleave', clearHover)
      .on('click', function(event, d) {
        event.stopPropagation();
        if (game.phase !== 'guessing') return;
        const [cx, cy] = d3.pointer(event, gCopy.node());
        selectCountry(d._iso, [cx, cy], false);
      });

    const microLayer = gCopy.append('g').attr('class', 'layer-micro');
    const microGroups = microLayer.selectAll('g.micro-group')
      .data(MICRO_COUNTRIES)
      .enter()
      .append('g')
      .attr('class', 'micro-group')
      .attr('data-iso', d => d.iso)
      .attr('transform', d => {
        const [px, py] = projection([d.lon, d.lat]);
        return `translate(${px}, ${py})`;
      })
      .on('pointerenter', function(event, d) {
        if (event.pointerType === 'mouse') showHover(event, d.iso);
      })
      .on('pointermove', function(event, d) {
        if (event.pointerType === 'mouse') moveHover(event, d.iso);
      })
      .on('pointerleave', clearHover)
      .on('click', function(event, d) {
        event.stopPropagation();
        if (game.phase !== 'guessing') return;
        const pt = projection([d.lon, d.lat]);
        selectCountry(d.iso, pt, false);
      });

    const microScaler = microGroups.append('g').attr('class', 'micro-scaler');
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    microScaler.append('circle').attr('r', isTouchDevice ? 13 : 9).attr('fill', 'transparent');
    microScaler.append('circle').attr('class', 'micro-ring').attr('r', isTouchDevice ? 4.2 : 3.4);

    gCopy.append('g').attr('class', 'layer-route').style('pointer-events', 'none');
    gCopy.append('g').attr('class', 'layer-pin').style('pointer-events', 'none');

    copyGroups.push(gCopy);
  }

  svg.on('click', () => {
    if (game.phase === 'guessing') clearPin();
  });

  const baseScale = Math.max(W / WORLD_W, H / WORLD_H) * 1.02;

  zoomBehavior = d3.zoom()
    .scaleExtent([baseScale * 0.92, baseScale * 18])
    .on('zoom', (event) => {
      let t = event.transform;
      const k = t.k;
      const scaledW = WORLD_W * k;

      let tx = ((t.x % scaledW) + scaledW) % scaledW;
      if (tx > scaledW * 0.5) tx -= scaledW;

      const maxTy = H * 0.28;
      const minTy = H - WORLD_H * k - H * 0.18;
      const ty = Math.max(Math.min(t.y, maxTy), Math.min(minTy, maxTy));

      if (Math.abs(tx - t.x) > 0.01 || Math.abs(ty - t.y) > 0.01) {
        const fixed = d3.zoomIdentity.translate(tx, ty).scale(k);
        svg.property('__zoom', fixed);
        currentTransform = fixed;
      } else {
        currentTransform = t;
      }

      worldStage.attr('transform', currentTransform);

      const invMicro = 1 / Math.pow(k / baseScale, 0.72);
      worldStage.selectAll('.micro-scaler').attr('transform', `scale(${invMicro})`);

      const invPin = 1 / k;
      worldStage.selectAll('.pin-scaler').attr('transform', `scale(${invPin})`);
    });

  svg.call(zoomBehavior);

  const initTx = (W - WORLD_W * baseScale) / 2;
  const initTy = (H - WORLD_H * baseScale) / 2 - H * 0.03;
  svg.call(zoomBehavior.transform, d3.zoomIdentity.translate(initTx, initTy).scale(baseScale));
}

function resetZoom() {
  if (!svg || !zoomBehavior) return;
  const container = document.getElementById('map-container');
  const W = container.clientWidth || window.innerWidth;
  const H = container.clientHeight || window.innerHeight;
  const baseScale = Math.max(W / WORLD_W, H / WORLD_H) * 1.02;
  const initTx = (W - WORLD_W * baseScale) / 2;
  const initTy = (H - WORLD_H * baseScale) / 2 - H * 0.03;
  svg.transition().duration(480).call(zoomBehavior.transform, d3.zoomIdentity.translate(initTx, initTy).scale(baseScale));
}

function flyToCountry(iso) {
  const c = BY_ISO.get(iso);
  if (!c || !svg || !zoomBehavior) return;
  const container = document.getElementById('map-container');
  const W = container.clientWidth || window.innerWidth;
  const H = container.clientHeight || window.innerHeight;
  const baseScale = Math.max(W / WORLD_W, H / WORLD_H) * 1.02;

  const [px, py] = projection([c.lon, c.lat]);
  const targetScale = c.micro ? Math.max(currentTransform.k, baseScale * 4.4) : Math.max(currentTransform.k, baseScale * 2.5);

  const curCenterWorldX = (W / 2 - currentTransform.x) / currentTransform.k;
  const tileOffset = Math.round((curCenterWorldX - px) / WORLD_W);
  const bestPx = px + tileOffset * WORLD_W;

  const tx = W / 2 - bestPx * targetScale;
  const ty = H * 0.44 - py * targetScale;
  svg.transition().duration(600).call(zoomBehavior.transform, d3.zoomIdentity.translate(tx, ty).scale(targetScale));
}

/* ========================================================================
   6. INTERAZIONE SPILLO, LINEE GUIDA & TOOLTIP
   ======================================================================== */
function showHover(event, iso) {
  if (store.prefs.hideNames && game.phase === 'guessing') return;
  const c = BY_ISO.get(iso);
  if (!c) return;
  const tt = document.getElementById('map-tooltip');
  tt.textContent = `${c.flag} ${c.name}`;
  tt.classList.remove('hidden');
  moveHover(event, iso);
}
function moveHover(event) {
  const tt = document.getElementById('map-tooltip');
  tt.style.left = `${event.clientX}px`;
  tt.style.top = `${event.clientY}px`;
}
function clearHover() {
  document.getElementById('map-tooltip').classList.add('hidden');
}

function renderPins(worldPt, floatInfo = null) {
  worldStage.selectAll('.layer-pin').selectAll('*').remove();
  const k = currentTransform.k || 1;
  const [x, y] = worldPt;

  copyGroups.forEach(gCopy => {
    const holder = gCopy.select('.layer-pin')
      .append('g')
      .attr('transform', `translate(${x}, ${y})`);
    const scaler = holder.append('g')
      .attr('class', 'pin-scaler')
      .attr('transform', `scale(${1 / k})`);
    const pin = scaler.append('g').attr('class', 'pin-drop');
    pin.append('ellipse').attr('cx', 0).attr('cy', 1).attr('rx', 6).attr('ry', 2.4).attr('fill', 'rgba(0,0,0,0.28)');
    pin.append('line').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', -14).attr('stroke', '#334155').attr('stroke-width', 2.2).attr('stroke-linecap', 'round');
    pin.append('circle').attr('cx', 0).attr('cy', -18).attr('r', 7.5).attr('fill', 'var(--accent-pin)').attr('stroke', '#fffdf8').attr('stroke-width', 1.8);
    pin.append('circle').attr('cx', -2.3).attr('cy', -20.5).attr('r', 2.2).attr('fill', 'rgba(255,255,255,0.55)');

    if (floatInfo) {
      const fb = scaler.append('g').attr('class', 'float-badge-anim').attr('transform', 'translate(0, -32)');
      fb.append('rect').attr('x', -34).attr('y', -13).attr('width', 68).attr('height', 18).attr('rx', 6).attr('fill', floatInfo.color).attr('stroke', '#fffdf8').attr('stroke-width', 1.2);
      fb.append('text').attr('x', 0).attr('y', -1).attr('text-anchor', 'middle').attr('fill', '#fffdf8').attr('font-size', '10px').attr('font-weight', '800').attr('font-family', 'JetBrains Mono, monospace').text(floatInfo.text);
    }
  });
}

function renderRouteLayer(nearestSegment = null) {
  if (!worldStage) return;
  worldStage.selectAll('.layer-route').selectAll('*').remove();
  if (!nearestSegment) return;

  copyGroups.forEach(gCopy => {
    const layer = gCopy.select('.layer-route');
    const [p1, rawP2] = nearestSegment;
    const tileOffset = Math.round((p1[0] - rawP2[0]) / WORLD_W);
    const p2 = [rawP2[0] + tileOffset * WORLD_W, rawP2[1]];
    const mx = (p1[0] + p2[0]) / 2;
    const my = Math.min(p1[1], p2[1]) - Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.14;
    layer.append('path')
      .attr('class', 'nearest-arc')
      .attr('d', `M ${p1[0]} ${p1[1]} Q ${mx} ${my} ${p2[0]} ${p2[1]}`);
    layer.append('circle')
      .attr('cx', p2[0]).attr('cy', p2[1]).attr('r', 3.5)
      .attr('fill', '#22c55e').attr('stroke', '#fffdf8').attr('stroke-width', 1);
  });
}

function animateKmCounter(fromKm, toKm) {
  const el = document.getElementById('hud-km');
  if (fromKm === toKm) { el.textContent = `${toKm} km`; return; }
  const start = performance.now();
  const dur = 520;
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(fromKm + (toKm - fromKm) * eased);
    el.textContent = `${val} km`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function selectCountry(iso, worldPt, shouldFly = false) {
  const c = BY_ISO.get(iso);
  if (!c) return;
  game.pinIso = iso;
  game.pinWorldPt = worldPt || projection([c.lon, c.lat]);

  worldStage.selectAll('.is-selected').classed('is-selected', false);
  worldStage.selectAll(`[data-iso="${iso}"]`).classed('is-selected', true);

  playSound('pin');
  renderPins(game.pinWorldPt);
  if (shouldFly) {
    playSound('whoosh');
    flyToCountry(iso);
  }

  const hideName = store.prefs.hideNames;
  document.getElementById('pin-status-icon').textContent = hideName ? '📍' : c.flag;
  document.getElementById('pin-status-text').textContent = hideName ? 'Spillo posizionato (nome nascosto)' : c.name;
  document.getElementById('btn-clear-pin').classList.remove('hidden');
  document.getElementById('btn-place-pin').disabled = false;
}

function clearPin() {
  const hadPin = !!game.pinIso;
  game.pinIso = null;
  game.pinWorldPt = null;
  if (hadPin) playSound('clear');
  if (worldStage) {
    worldStage.selectAll('.is-selected').classed('is-selected', false);
    worldStage.selectAll('.layer-pin').selectAll('*').remove();
  }
  document.getElementById('pin-status-icon').textContent = '📍';
  document.getElementById('pin-status-text').textContent = 'Tocca un paese/isola o Cerca';
  document.getElementById('btn-clear-pin').classList.add('hidden');
  document.getElementById('btn-place-pin').disabled = true;
}

/* ========================================================================
   7. FLUSSO ROUND, BUSSOLA D'EMERGENZA, CAMPO BASE & TIMER
   ======================================================================== */
function stopTimer() {
  if (game.timerId) { clearInterval(game.timerId); game.timerId = null; }
}

function startTimer() {
  stopTimer();
  const secs = Number(store.prefs.timer || 0);
  const badge = document.getElementById('timer-badge');
  const barWrap = document.getElementById('timer-bar-wrap');
  if (!secs) {
    badge.classList.add('hidden');
    badge.classList.remove('flex');
    barWrap.classList.add('hidden');
    return;
  }
  game.timeLeft = secs;
  badge.classList.remove('hidden');
  badge.classList.add('flex');
  barWrap.classList.remove('hidden');
  document.getElementById('timer-val').textContent = `${game.timeLeft}s`;
  document.getElementById('timer-bar').style.width = '100%';

  game.timerId = setInterval(() => {
    game.timeLeft--;
    document.getElementById('timer-val').textContent = `${Math.max(0, game.timeLeft)}s`;
    document.getElementById('timer-bar').style.width = `${Math.max(0, (game.timeLeft / secs) * 100)}%`;
    if (game.timeLeft > 0 && game.timeLeft <= 5) playSound('tick');
    if (game.timeLeft <= 0) {
      stopTimer();
      if (game.phase === 'guessing') confirmPin(true);
    }
  }, 1000);
}

function startSession(mode) {
  stopTimer();
  game.mode = mode;
  game.round = 1;
  game.totalKm = 0;
  game.gems = 0;
  game.streak = 0;
  game.bestRunStreak = 0;
  game.lives = 3;
  game.history = [];
  game.nearestIso = null;
  game.radarContinent = null;
  lbState.savedCurrentRun = false;
  if (worldStage) worldStage.selectAll('.layer-route').selectAll('*').remove();
  document.getElementById('modal-camp').classList.add('hidden');
  updateModeUI();
  startRound();
}

function startRound() {
  stopTimer();
  closeSearchModal();
  clearHover();
  game.phase = 'guessing';
  game.nearestIso = null;
  game.radarContinent = null;
  game.clue = drawClue();
  game.rarityMap = computeRarityMap(game.clue);

  clearPin();
  if (worldStage) {
    worldStage.selectAll('.country-path').classed('is-wrong', false).classed('is-gem-pulse', false).style('fill', null);
    worldStage.selectAll('.micro-group').classed('is-wrong', false).classed('is-gem-pulse', false);
    worldStage.selectAll('.micro-ring').style('fill', null);
    renderRouteLayer(null);
  }

  document.getElementById('clue-view').classList.remove('hidden');
  document.getElementById('result-view').classList.add('hidden');
  document.getElementById('compass-feedback').classList.add('hidden');
  setCardCollapsed(false);
  document.getElementById('clue-step').textContent =
    game.mode === 'expedition' ? `INDIZIO ${game.round} DI 5`
    : game.mode === 'endless' ? `INDIZIO #${game.round} • SERIE ${game.streak}`
    : `SOPRAVVIVENZA • ${'❤️'.repeat(game.lives)}${'🖤'.repeat(3 - game.lives)}`;
  document.getElementById('clue-cat').textContent = game.clue.cat;
  document.getElementById('clue-text').textContent = game.clue.text;

  updateEmergencyCompassUI();
  updateHUD();
  startTimer();
}

function updateEmergencyCompassUI() {
  const bar = document.getElementById('emergency-compass-bar');
  const eligibleMode = (game.mode === 'endless' || game.mode === 'survival');
  if (!eligibleMode || game.gems < 2) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  document.getElementById('btn-compass-radar').disabled = !!game.radarContinent;
}

function useEmergencyRadar() {
  if (game.phase !== 'guessing' || game.gems < 2 || game.radarContinent) return;
  game.gems -= 2;
  playSound('radar');

  const scores = new Map();
  game.rarityMap.forEach((km, iso) => {
    const c = BY_ISO.get(iso);
    if (!c) return;
    scores.set(c.cont, (scores.get(c.cont) || 0) + (km === 100 ? 3 : 1));
  });
  let bestCont = 'Europa', bestVal = -1;
  scores.forEach((val, cont) => { if (val > bestVal) { bestVal = val; bestCont = cont; } });
  game.radarContinent = bestCont;

  worldStage.selectAll('.country-path').style('fill', d => {
    if (!d._iso) return null;
    return BY_ISO.get(d._iso)?.cont === bestCont ? 'rgba(147, 51, 234, 0.24)' : null;
  });
  worldStage.selectAll('.micro-group').each(function(d) {
    if (d.cont === bestCont) d3.select(this).select('.micro-ring').style('fill', '#c084fc');
  });

  const fb = document.getElementById('compass-feedback');
  fb.textContent = `📡 Radar attivo: punta verso ${bestCont}!`;
  fb.classList.remove('hidden');
  updateEmergencyCompassUI();
  updateHUD();
}

function useEmergencySkip() {
  if (game.phase !== 'guessing' || game.gems < 2) return;
  game.gems -= 2;
  playSound('whoosh');
  startRound();
}

function setCardCollapsed(collapsed) {
  game.clueCollapsed = collapsed;
  const clueBody = document.getElementById('clue-collapsible-body');
  const resBody = document.getElementById('res-collapsible-body');
  const b1 = document.getElementById('btn-toggle-clue-card');
  const b2 = document.getElementById('btn-toggle-res-card');
  if (clueBody) clueBody.classList.toggle('hidden', collapsed);
  if (resBody) resBody.classList.toggle('hidden', collapsed);
  if (b1) b1.textContent = collapsed ? '▴' : '▾';
  if (b2) b2.textContent = collapsed ? '▴' : '▾';
}

function confirmPin(timedOut = false) {
  if (game.phase !== 'guessing') return;
  stopTimer();
  closeSearchModal();
  clearHover();
  game.phase = 'revealed';
  setCardCollapsed(false);

  const pickedIso = game.pinIso;
  const picked = pickedIso ? BY_ISO.get(pickedIso) : null;
  const km = (picked && game.rarityMap.has(picked.iso)) ? game.rarityMap.get(picked.iso) : 0;
  const tier = RARITY[km];
  const prevTotalKm = game.totalKm;

  game.totalKm += km;
  if (km === 100) game.gems++;
  game.streak = km > 0 ? game.streak + 1 : 0;
  if (game.streak > game.bestRunStreak) game.bestRunStreak = game.streak;
  const prevOverallBest = Math.max(store.bestOverallStreak || 0, store.bestEndless || 0);
  if (game.streak > prevOverallBest) store.bestOverallStreak = game.streak;
  if (game.mode === 'survival' && km === 0) game.lives = Math.max(0, game.lives - 1);

  if (km === 100) playSound('tier100');
  else if (km === 85) playSound('tier85');
  else if (km === 70) playSound('tier70');
  else if (km === 55) playSound('tier55');
  else if (km === 40) playSound('tier40');
  else playSound('err');

  if (game.pinWorldPt) {
    renderPins(game.pinWorldPt, {
      text: km > 0 ? `+${km} km` : '0 km',
      color: tier.color
    });
  }

  store.stats.totalGuesses = (store.stats.totalGuesses || 0) + 1;
  if (km > 0) store.stats.correctGuesses = (store.stats.correctGuesses || 0) + 1;
  if (km === 100) store.stats.totalGems = (store.stats.totalGems || 0) + 1;
  const grp = game.clue.group || 'geo';
  if (store.stats.byGroup[grp]) {
    store.stats.byGroup[grp].tot++;
    if (km > 0) store.stats.byGroup[grp].ok++;
  }

  if (picked && km > 0) {
    const prev = store.found[picked.iso];
    store.found[picked.iso] = {
      bestKm: Math.max(prev?.bestKm || 0, km),
      count: (prev?.count || 0) + 1
    };
  }
  evaluateMedals();
  saveStore();

  animateKmCounter(prevTotalKm, game.totalKm);

  const badge = document.getElementById('res-tier-badge');
  badge.textContent = km > 0 ? tier.label.toUpperCase() : (timedOut ? 'TEMPO SCADUTO' : 'FUORI ROTTA');
  badge.style.background = tier.color;

  document.getElementById('res-country-title').textContent = picked
    ? `${picked.flag} ${picked.name}`
    : (timedOut ? 'Nessuno spillo piazzato' : 'Nessun paese selezionato');
  document.getElementById('res-km').textContent = km > 0 ? `+${km} km` : '0 km';
  document.getElementById('res-km').style.color = km > 0 ? 'var(--accent-forest)' : RARITY[0].color;
  document.getElementById('res-total-sub').textContent = `Totale: ${game.totalKm} km`;

  document.getElementById('res-explanation').textContent = picked
    ? (km > 0 ? `Esatto! ${picked.name} ${game.clue.why}` : `${picked.name} non soddisfa l'indizio: ${game.clue.why}`)
    : `Non hai piazzato lo spillo in tempo. L'indizio cercava un paese che ${game.clue.why}`;

  if (worldStage) {
    worldStage.selectAll('.country-path')
      .classed('is-wrong', d => picked && km === 0 && d._iso === picked.iso)
      .classed('is-gem-pulse', d => d._iso && game.rarityMap.get(d._iso) === 100)
      .style('fill', d => {
        if (!d._iso) return null;
        if (picked && km === 0 && d._iso === picked.iso) return '#ef4444';
        if (game.rarityMap.has(d._iso)) return RARITY[game.rarityMap.get(d._iso)].mapFill;
        return null;
      });

    worldStage.selectAll('.micro-group').each(function(d) {
      const grpEl = d3.select(this);
      const ring = grpEl.select('.micro-ring');
      if (picked && km === 0 && d.iso === picked.iso) {
        grpEl.classed('is-wrong', true);
        ring.style('fill', '#ef4444');
      } else if (game.rarityMap.has(d.iso)) {
        grpEl.classed('is-gem-pulse', game.rarityMap.get(d.iso) === 100);
        ring.style('fill', RARITY[game.rarityMap.get(d.iso)].mapFill);
      } else {
        ring.style('fill', null);
      }
    });
  }

  const nearestBox = document.getElementById('res-nearest-box');
  if (km === 0 && game.rarityMap.size > 0) {
    const refLon = picked ? picked.lon : 12.5;
    const refLat = picked ? picked.lat : 41.9;
    let bestIso = null, bestDist = Infinity;
    game.rarityMap.forEach((_, vIso) => {
      const vc = BY_ISO.get(vIso);
      if (!vc) return;
      const dist = haversineKm(refLon, refLat, vc.lon, vc.lat);
      if (dist < bestDist) { bestDist = dist; bestIso = vIso; }
    });
    if (bestIso && BY_ISO.has(bestIso)) {
      game.nearestIso = bestIso;
      const nc = BY_ISO.get(bestIso);
      document.getElementById('res-nearest-text').textContent = picked
        ? `Più vicina: ${nc.flag} ${nc.name} (${bestDist.toLocaleString('it-IT')} km)`
        : `Esempio valido: ${nc.flag} ${nc.name}`;
      nearestBox.classList.remove('hidden');
      if (game.pinWorldPt) {
        renderRouteLayer([game.pinWorldPt, projection([nc.lon, nc.lat])]);
      }
    } else {
      nearestBox.classList.add('hidden');
    }
  } else {
    nearestBox.classList.add('hidden');
    renderRouteLayer(null);
  }

  const biomeBox = document.getElementById('res-biome-box');
  if (game.mode === 'expedition') {
    biomeBox.classList.remove('hidden');
    const { current, next } = getBiome(game.totalKm);
    document.getElementById('res-biome-label').textContent = `${current.icon} ${current.name}`;
    document.getElementById('res-biome-next').textContent = next
      ? `Prossimo: ${next.name} (${next.min} km)`
      : 'Vetta massima raggiunta!';
    const pct = next
      ? Math.min(100, Math.round(((game.totalKm - current.min) / (next.min - current.min)) * 100))
      : 100;
    document.getElementById('res-biome-bar').style.width = `${pct}%`;
  } else {
    biomeBox.classList.add('hidden');
  }

  const sortedValid = Array.from(game.rarityMap.entries())
    .map(([iso, pts]) => ({ country: BY_ISO.get(iso), pts }))
    .filter(x => x.country)
    .sort((a, b) => b.pts - a.pts || a.country.name.localeCompare(b.country.name, 'it'));

  document.getElementById('res-valid-count').textContent = sortedValid.length;
  const listEl = document.getElementById('res-valid-list');
  listEl.innerHTML = '';
  sortedValid.forEach(({ country, pts }) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'text-[11px] font-semibold px-2 py-1 rounded-lg border flex items-center gap-1 hover:scale-[1.03] transition';
    chip.style.background = 'var(--card-paper)';
    chip.style.borderColor = pts === 100 ? '#9333ea' : 'var(--card-border)';
    chip.innerHTML = `<span>${country.flag}</span><span>${country.name}</span><span class="font-mono-ff text-[10px] font-bold" style="color:${RARITY[pts].color}">${pts === 100 ? '💎' : pts}</span>`;
    chip.addEventListener('click', () => { playSound('whoosh'); flyToCountry(country.iso); });
    listEl.appendChild(chip);
  });

  game.history.push({
    iso: picked ? picked.iso : null,
    pickedName: picked ? `${picked.flag} ${picked.name}` : 'Tempo scaduto',
    clueText: game.clue.text,
    km,
    tier
  });

  const nextBtn = document.getElementById('btn-next-round');
  if (game.mode === 'expedition' && game.round >= 5) nextBtn.textContent = 'Raggiungi il Campo Base ⛺';
  else if (game.mode === 'survival' && game.lives <= 0) nextBtn.textContent = 'Fine Spedizione • Riepilogo';
  else nextBtn.textContent = 'Prossimo Indizio →';

  document.getElementById('clue-view').classList.add('hidden');
  document.getElementById('result-view').classList.remove('hidden');
  updateHUD();
}

function openCampBase() {
  game.phase = 'camp';
  const stars = getStarsCount();
  let isNewRecord = false;

  if (game.mode === 'expedition') {
    store.stats.expeditionsCompleted = (store.stats.expeditionsCompleted || 0) + 1;
    store.stats.expeditionKmSum = (store.stats.expeditionKmSum || 0) + game.totalKm;
    if (game.totalKm > store.bestExpedition) {
      store.bestExpedition = game.totalKm;
      isNewRecord = true;
    }
    document.getElementById('camp-subtitle').textContent = `SPEDIZIONE #${store.expeditionNum} COMPLETATA ${'⭐'.repeat(stars)}`;
    store.expeditionNum++;
  } else if (game.mode === 'survival') {
    const survived = game.history.filter(h => h.km > 0).length;
    if (survived > store.bestSurvival) {
      store.bestSurvival = survived;
      isNewRecord = true;
    }
    document.getElementById('camp-subtitle').textContent = `SOPRAVVIVENZA • ${survived} INDIZI SUPERATI`;
  } else {
    if (game.bestRunStreak > store.bestEndless) {
      store.bestEndless = game.bestRunStreak;
      isNewRecord = true;
    }
    document.getElementById('camp-subtitle').textContent = `MODALITÀ INFINITA • SERIE MAX ${game.bestRunStreak}`;
  }

  evaluateMedals();
  saveStore();

  playSound(isNewRecord ? 'record' : 'camp');

  submitScoreToLeaderboard(game.mode, {
    km: game.totalKm,
    gems: game.gems,
    streak: game.bestRunStreak || game.streak,
    rounds: game.history.length,
    stars
  });
  lbState.savedCurrentRun = true;

  document.getElementById('camp-new-record').classList.toggle('hidden', !isNewRecord);

  const { current } = getBiome(game.totalKm);
  document.getElementById('camp-biome-name').textContent = `${current.icon} ${current.name}`;
  document.getElementById('camp-total-km').textContent = `${game.totalKm} km`;
  document.getElementById('camp-total-gems').textContent = `💎 ${game.gems}`;
  document.getElementById('camp-best-km').textContent = `${store.bestExpedition} km`;

  const histEl = document.getElementById('camp-history');
  histEl.innerHTML = '';
  game.history.slice(-8).forEach((h, i) => {
    const row = document.createElement('div');
    row.className = 'ff-paper rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs';
    row.innerHTML = `
      <div class="min-w-0">
        <div class="font-bold truncate">${i + 1}. ${h.pickedName}</div>
        <div class="truncate text-[11px]" style="color: var(--ink-muted);">${h.clueText}</div>
      </div>
      <span class="font-mono-ff font-extrabold shrink-0" style="color:${h.km > 0 ? h.tier.color : RARITY[0].color}">
        ${h.km === 100 ? '💎 ' : ''}+${h.km}
      </span>
    `;
    histEl.appendChild(row);
  });

  document.getElementById('copy-feedback').classList.add('hidden');
  document.getElementById('modal-camp').classList.remove('hidden');
  updateHUD();
}

function copyResultToClipboard() {
  const { current } = getBiome(game.totalKm);
  const squares = game.history.slice(0, 10).map(h =>
    h.km === 100 ? '💎' : h.km >= 85 ? '🟧' : h.km >= 70 ? '🟦' : h.km >= 55 ? '🟩' : h.km >= 40 ? '⬜' : '🟥'
  ).join('');
  const stars = '⭐'.repeat(getStarsCount());
  const shareText = `FARFLUNG ∞ ${stars}\n${current.icon} ${current.name} — ${game.totalKm} km (💎 ${game.gems})\n${squares}`;

  const ta = document.createElement('textarea');
  ta.value = shareText;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch {}
  document.body.removeChild(ta);

  const fb = document.getElementById('copy-feedback');
  fb.classList.remove('hidden');
  setTimeout(() => fb.classList.add('hidden'), 2400);
}

/* ========================================================================
   8. HUD, PREFERENZE, ATLANTE & PASSAPORTO ESPLORATORE
   ======================================================================== */
function getStarsCount() {
  return (store.prefs.hideNames ? 1 : 0) + (store.prefs.hideBorders ? 1 : 0) + (Number(store.prefs.timer) > 0 ? 1 : 0);
}

function updateHUD() {
  document.getElementById('hud-km').textContent = `${game.totalKm} km`;
  document.getElementById('hud-gems').textContent = game.gems;
  document.getElementById('hud-atlas-count').textContent = `${Object.keys(store.found).length}/${COUNTRIES.length}`;

  const bestStreak = Math.max(store.bestOverallStreak || 0, store.bestEndless || 0, game.bestRunStreak || 0);
  document.getElementById('hud-best-streak').textContent = bestStreak;

  const streakWrap = document.getElementById('hud-streak-wrap');
  if (game.mode === 'endless' || game.mode === 'survival') {
    streakWrap.classList.remove('hidden');
    streakWrap.classList.add('flex');
    document.getElementById('hud-streak').textContent = game.streak;
  } else {
    streakWrap.classList.add('hidden');
    streakWrap.classList.remove('flex');
  }

  document.getElementById('stat-best-exp').textContent = `${store.bestExpedition} km`;
  document.getElementById('stat-best-endless').textContent = `${store.bestEndless} indizi`;
  document.getElementById('stat-best-surv').textContent = `${store.bestSurvival} indizi`;
}

function updateModeUI() {
  const names = { expedition: '5 Indizi', endless: 'Infinita ∞', survival: '3 Vite ❤️' };
  const label = names[game.mode] || '5 Indizi';
  document.getElementById('btn-mode-pill').textContent = label;
  const mobModeLabel = document.getElementById('mobile-mode-label');
  if (mobModeLabel) mobModeLabel.textContent = label;
  document.querySelectorAll('.mode-opt').forEach(btn => {
    const active = btn.dataset.setMode === game.mode;
    btn.style.background = active ? 'var(--accent-forest)' : 'var(--card-paper)';
    btn.style.color = active ? '#fffdf8' : 'var(--ink-primary)';
    btn.style.borderColor = active ? 'var(--accent-forest)' : 'var(--card-border)';
  });
}

function applyPrefs() {
  document.documentElement.classList.toggle('dark', store.prefs.dark);
  document.body.classList.toggle('hide-borders', store.prefs.hideBorders);
  document.getElementById('theme-icon').textContent = store.prefs.dark ? '☀️' : '🌙';
  document.getElementById('sound-icon').textContent = store.prefs.sound ? '🔊' : '🔇';
  const mobTheme = document.getElementById('mob-theme-icon');
  const mobSound = document.getElementById('mob-sound-icon');
  if (mobTheme) mobTheme.textContent = store.prefs.dark ? '☀️' : '🌙';
  if (mobSound) mobSound.textContent = store.prefs.sound ? '🔊' : '🔇';

  const cat = store.prefs.category || 'all';
  const meta = CATEGORY_META[cat] || CATEGORY_META.all;
  document.getElementById('opt-category').value = cat;
  document.getElementById('settings-clue-count').textContent = `${getPoolForCategory(cat).length.toLocaleString('it-IT')} indizi`;
  document.getElementById('hud-cat-icon').textContent = meta.icon;
  document.getElementById('hud-cat-label').textContent = meta.label;
  document.getElementById('opt-hide-names').checked = store.prefs.hideNames;
  document.getElementById('opt-hide-borders').checked = store.prefs.hideBorders;
  document.getElementById('opt-timer').value = String(store.prefs.timer || 0);

  const searchBtn = document.getElementById('btn-open-search');
  const quickSearchBtn = document.getElementById('map-search-quick');
  if (store.prefs.hideNames) {
    searchBtn.disabled = true;
    quickSearchBtn.classList.add('opacity-40', 'pointer-events-none');
    searchBtn.title = 'Ricerca disattivata con ⭐ Nascondi nomi';
    closeSearchModal();
  } else {
    searchBtn.disabled = false;
    quickSearchBtn.classList.remove('opacity-40', 'pointer-events-none');
    searchBtn.title = 'Cerca paese per nome (tasto /)';
  }

  const cBtn = document.getElementById('btn-cat-pill');
  cBtn.style.background = cat !== 'all' ? 'var(--accent-pin)' : 'var(--card-paper)';
  cBtn.style.color = cat !== 'all' ? '#fffdf8' : 'var(--ink-primary)';
  cBtn.style.borderColor = cat !== 'all' ? 'var(--accent-pin)' : 'var(--card-border)';

  if (game.pinIso) {
    const c = BY_ISO.get(game.pinIso);
    document.getElementById('pin-status-icon').textContent = store.prefs.hideNames ? '📍' : c.flag;
    document.getElementById('pin-status-text').textContent = store.prefs.hideNames ? 'Spillo posizionato (nome nascosto)' : c.name;
  }
  updateHUD();
}

function switchAtlasTab(tab) {
  const isAtlas = tab === 'atlas';
  document.getElementById('panel-atlas').classList.toggle('hidden', !isAtlas);
  document.getElementById('panel-passport').classList.toggle('hidden', isAtlas);
  const bA = document.getElementById('tab-btn-atlas');
  const bP = document.getElementById('tab-btn-passport');
  bA.style.background = isAtlas ? 'var(--accent-forest)' : 'transparent';
  bA.style.color = isAtlas ? '#fffdf8' : 'var(--ink-secondary)';
  bP.style.background = !isAtlas ? 'var(--accent-forest)' : 'transparent';
  bP.style.color = !isAtlas ? '#fffdf8' : 'var(--ink-secondary)';
  if (!isAtlas) renderPassportPanel();
}

function openAtlasModal(defaultTab = 'atlas') {
  evaluateMedals();
  const foundCount = Object.keys(store.found).length;
  const pct = Math.round((foundCount / COUNTRIES.length) * 100);
  document.getElementById('atlas-stats').textContent = `${foundCount} / ${COUNTRIES.length} stati scoperti (${pct}%)`;
  document.getElementById('atlas-progress').style.width = `${pct}%`;
  document.getElementById('atlas-filter').value = '';
  document.getElementById('atlas-cont').value = 'ALL';
  switchAtlasTab(defaultTab);
  renderAtlasList();
  renderAtlasMiniMap();
  document.getElementById('modal-atlas').classList.remove('hidden');
}

function renderAtlasList() {
  const q = normStr(document.getElementById('atlas-filter').value);
  const cont = document.getElementById('atlas-cont').value;
  const list = document.getElementById('atlas-list');
  list.innerHTML = '';

  const filtered = COUNTRIES
    .filter(c => cont === 'ALL' || c.cont === cont)
    .filter(c => !q || normStr(c.name).includes(q) || normStr(c.cont).includes(q))
    .sort((a, b) => a.name.localeCompare(b.name, 'it'));

  filtered.forEach(c => {
    const info = store.found[c.iso];
    const row = document.createElement('div');
    row.className = 'rounded-xl px-2.5 py-2 border flex items-center justify-between gap-2 text-xs';
    row.style.background = 'var(--card-paper)';
    row.style.borderColor = info ? 'var(--accent-forest)' : 'var(--card-border)';
    row.style.opacity = info ? '1' : '0.52';
    row.innerHTML = `
      <div class="truncate">
        <span class="mr-1">${c.flag}</span>
        <span class="font-semibold">${c.name}</span>
      </div>
      <span class="font-mono-ff text-[10px] font-bold shrink-0" style="color:${info ? 'var(--accent-forest)' : 'var(--ink-muted)'}">
        ${info ? `${info.bestKm === 100 ? '💎 ' : ''}${info.bestKm} km` : '—'}
      </span>
    `;
    list.appendChild(row);
  });
}

function renderAtlasMiniMap() {
  if (!worldLandFeatures.length) return;
  const miniSvg = d3.select('#atlas-mini-svg');
  miniSvg.selectAll('*').remove();
  const box = miniSvg.node().getBoundingClientRect();
  const w = box.width || 560, h = box.height || 170;
  miniSvg.attr('viewBox', `0 0 ${w} ${h}`);

  const proj = d3.geoNaturalEarth1().fitExtent([[6, 6], [w - 6, h - 6]], { type: 'FeatureCollection', features: worldLandFeatures });
  const pathGen = d3.geoPath().projection(proj);

  miniSvg.selectAll('path')
    .data(worldLandFeatures)
    .enter()
    .append('path')
    .attr('d', pathGen)
    .attr('fill', d => (d._iso && store.found[d._iso]) ? '#2b4c3f' : 'var(--land-fill)')
    .attr('stroke', 'var(--land-stroke)')
    .attr('stroke-width', 0.45);
}

function renderPassportPanel() {
  evaluateMedals();
  document.getElementById('pp-avatar').textContent = store.profile.avatar || '🧭';
  document.getElementById('pp-name').textContent = store.profile.name || 'Esploratore';

  const foundCount = Object.keys(store.found).length;
  const rankTitle = foundCount >= 150 ? 'Gran Cartografo Mondiale'
    : foundCount >= 90 ? 'Esploratore dei Confini Remoti'
    : foundCount >= 45 ? 'Navigatore Esperto'
    : foundCount >= 15 ? 'Viaggiatore Curioso'
    : 'Cartografo Novizio';
  document.getElementById('pp-rank-title').textContent = rankTitle;

  const unlockedCount = MEDALS_DEF.filter(m => store.medals[m.id]).length;
  document.getElementById('pp-badges-count').textContent = `${unlockedCount} / ${MEDALS_DEF.length}`;

  const totG = store.stats.totalGuesses || 0;
  const okG = store.stats.correctGuesses || 0;
  const acc = totG > 0 ? Math.round((okG / totG) * 100) : 0;
  document.getElementById('pp-accuracy').textContent = `${acc}%`;

  const expDone = store.stats.expeditionsCompleted || 0;
  const avgKm = expDone > 0 ? Math.round((store.stats.expeditionKmSum || 0) / expDone) : 0;
  document.getElementById('pp-avg-km').textContent = `${avgKm} km`;
  document.getElementById('pp-total-gems').textContent = `💎 ${store.stats.totalGems || 0}`;

  let topIso = null, topCount = 0;
  Object.entries(store.found).forEach(([iso, info]) => {
    if ((info.count || 0) > topCount) { topCount = info.count; topIso = iso; }
  });
  const favC = topIso ? BY_ISO.get(topIso) : null;
  document.getElementById('pp-fav-country').textContent = favC ? `${favC.flag} ${favC.name} (${topCount}×)` : '—';

  const catNames = [
    ['quirky', '🤯 Strane & Curiose'],
    ['geo', '🏔️ Geografia & Natura'],
    ['flags', '🚩 Bandiere & Simboli'],
    ['culture', '🏛️ Cultura & Record']
  ];
  document.getElementById('pp-cat-bars').innerHTML = catNames.map(([key, label]) => {
    const g = store.stats.byGroup[key] || { ok: 0, tot: 0 };
    const p = g.tot > 0 ? Math.round((g.ok / g.tot) * 100) : 0;
    return `
      <div class="space-y-0.5">
        <div class="flex justify-between text-[11px] font-semibold">
          <span>${label}</span>
          <span class="font-mono-ff" style="color: var(--ink-muted);">${g.ok}/${g.tot} (${p}%)</span>
        </div>
        <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--subtle-bg);">
          <div class="h-full rounded-full" style="width:${p}%; background: var(--accent-forest);"></div>
        </div>
      </div>`;
  }).join('');

  document.getElementById('pp-medals-grid').innerHTML = MEDALS_DEF.map(m => {
    const unlocked = !!store.medals[m.id];
    return `
      <div class="rounded-xl p-2.5 border flex items-center gap-2.5 ${unlocked ? '' : 'opacity-45'}" style="background: var(--card-paper); border-color: ${unlocked ? 'var(--accent-forest)' : 'var(--card-border)'};">
        <span class="text-xl shrink-0">${unlocked ? m.icon : '🔒'}</span>
        <div class="min-w-0">
          <div class="text-xs font-bold truncate">${m.name}</div>
          <div class="text-[10px] leading-tight" style="color: var(--ink-muted);">${m.desc}</div>
        </div>
      </div>`;
  }).join('');
}

/* ========================================================================
   9. RICERCA CARTOGRAFICA INTELLIGENTE
   ======================================================================== */
let searchMatches = [];
let searchActiveIdx = 0;

function openSearchModal() {
  if (game.phase !== 'guessing' || store.prefs.hideNames) return;
  const modal = document.getElementById('modal-search');
  const input = document.getElementById('country-search');
  modal.classList.remove('hidden');
  input.value = '';
  renderSearchResults('');
  requestAnimationFrame(() => input.focus());
}

function closeSearchModal() {
  document.getElementById('modal-search').classList.add('hidden');
}

function renderSearchResults(rawQuery) {
  const q = normStr(rawQuery);
  const drop = document.getElementById('search-dropdown');
  drop.innerHTML = '';

  if (!q) {
    searchMatches = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'it')).slice(0, 14);
  } else {
    const aliasIso = ALIASES[q];
    const aliasCountry = aliasIso ? BY_ISO.get(aliasIso) : null;
    const starts = [];
    const contains = [];

    COUNTRIES.forEach(c => {
      if (aliasCountry && c.iso === aliasCountry.iso) return;
      const nName = normStr(c.name);
      const nCont = normStr(c.cont);
      if (nName.startsWith(q)) starts.push(c);
      else if (nName.includes(q) || nCont.includes(q)) contains.push(c);
    });

    starts.sort((a, b) => a.name.localeCompare(b.name, 'it'));
    contains.sort((a, b) => a.name.localeCompare(b.name, 'it'));
    searchMatches = [...(aliasCountry ? [aliasCountry] : []), ...starts, ...contains].slice(0, 18);
  }

  searchActiveIdx = 0;

  if (!searchMatches.length) {
    drop.innerHTML = `<div class="py-4 text-center text-xs" style="color: var(--ink-muted);">Nessun paese corrispondente trovato</div>`;
    return;
  }

  searchMatches.forEach((c, idx) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'search-item w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs sm:text-sm transition';
    const microTag = c.micro ? ' • Microstato/Isola' : '';
    item.innerHTML = `
      <span class="font-semibold truncate">${c.flag} ${c.name}</span>
      <span class="text-[10px] font-mono-ff shrink-0" style="color: var(--ink-muted);">${c.cont}${microTag}</span>
    `;
    item.addEventListener('pointerenter', () => {
      searchActiveIdx = idx;
      highlightSearchItem();
    });
    item.addEventListener('click', () => {
      closeSearchModal();
      selectCountry(c.iso, null, true);
    });
    drop.appendChild(item);
  });
  highlightSearchItem();
}

function highlightSearchItem() {
  const items = document.querySelectorAll('#search-dropdown .search-item');
  items.forEach((el, i) => {
    if (i === searchActiveIdx) {
      el.style.background = 'var(--accent-forest)';
      el.style.color = '#fffdf8';
    } else {
      el.style.background = 'transparent';
      el.style.color = 'var(--ink-primary)';
    }
  });
}

/* ========================================================================
   10. CLASSIFICA LOCALE CON PROFILO ESPLORATORE (100% OFFLINE / GITHUB PAGES)
   ======================================================================== */
const AVATARS = ['🧭', '🗺️', '🏔️', '⛵', '✈️', '🔭', '🦉', '🦊', '🌋', '🏝️', '🌐', '🎒'];
const SEED_EXPLORERS = [
  { id: 'seed-1', name: 'Magellano_99', avatar: '⛵', mode: 'expedition', km: 470, gems: 4, streak: 5, rounds: 5, stars: 2, foundCount: 168, isSeed: true },
  { id: 'seed-2', name: 'AtlanteVero', avatar: '🗺️', mode: 'expedition', km: 430, gems: 3, streak: 5, rounds: 5, stars: 1, foundCount: 151, isSeed: true },
  { id: 'seed-3', name: 'AtolloHunter', avatar: '🏝️', mode: 'expedition', km: 395, gems: 2, streak: 5, rounds: 5, stars: 1, foundCount: 134, isSeed: true },
  { id: 'seed-4', name: 'RosaDeiVenti', avatar: '🧭', mode: 'expedition', km: 355, gems: 1, streak: 4, rounds: 5, stars: 0, foundCount: 112, isSeed: true },
  { id: 'seed-5', name: 'MeridianoZero', avatar: '🌐', mode: 'expedition', km: 310, gems: 1, streak: 4, rounds: 5, stars: 0, foundCount: 89, isSeed: true },
  { id: 'seed-6', name: 'BussolaDoro', avatar: '🔭', mode: 'endless', km: 1420, gems: 7, streak: 19, rounds: 24, stars: 1, foundCount: 145, isSeed: true },
  { id: 'seed-7', name: 'Cartografo_IT', avatar: '🏔️', mode: 'endless', km: 980, gems: 4, streak: 13, rounds: 16, stars: 0, foundCount: 119, isSeed: true },
  { id: 'seed-8', name: 'VoloRadente', avatar: '✈️', mode: 'endless', km: 640, gems: 2, streak: 9, rounds: 11, stars: 0, foundCount: 78, isSeed: true },
  { id: 'seed-9', name: 'Sopravvissuto', avatar: '🎒', mode: 'survival', km: 1190, gems: 6, streak: 14, rounds: 18, stars: 1, foundCount: 138, isSeed: true },
  { id: 'seed-10', name: 'IsoleRemote', avatar: '🌋', mode: 'survival', km: 810, gems: 3, streak: 10, rounds: 12, stars: 0, foundCount: 95, isSeed: true }
];

const lbState = {
  tab: 'expedition',
  scope: 'global',
  savedCurrentRun: false
};

function getClientUid() {
  if (!store.clientUid) {
    store.clientUid = 'local-' + Math.random().toString(36).slice(2, 10);
    saveStore();
  }
  return store.clientUid;
}

function submitScoreToLeaderboard(mode, payload) {
  const uid = getClientUid();
  const entry = {
    id: `${uid}_${mode}_${Date.now()}`,
    uid,
    name: (store.profile.name || 'Esploratore').trim().slice(0, 22),
    avatar: store.profile.avatar || '🧭',
    mode,
    km: payload.km || 0,
    gems: payload.gems || 0,
    streak: payload.streak || 0,
    rounds: payload.rounds || 0,
    stars: payload.stars || 0,
    foundCount: Object.keys(store.found).length,
    ts: Date.now(),
    isMe: true
  };

  store.localLeaderboard.push(entry);
  store.localLeaderboard = store.localLeaderboard
    .sort((a, b) => b.km - a.km || b.ts - a.ts)
    .slice(0, 60);
  saveStore();
}

function openLeaderboardModal(defaultTab = null) {
  if (defaultTab && ['expedition', 'endless', 'survival', 'atlas'].includes(defaultTab)) {
    lbState.tab = defaultTab;
  } else if (game.mode && ['expedition', 'endless', 'survival'].includes(game.mode)) {
    lbState.tab = game.mode;
  }

  document.getElementById('btn-cycle-avatar').textContent = store.profile.avatar || '🧭';
  document.getElementById('lb-player-name').value = store.profile.name || '';
  document.getElementById('lb-status-msg').textContent = '';

  const saveRunBtn = document.getElementById('btn-submit-current-run');
  if (game.phase !== 'camp' && (game.totalKm > 0 || game.streak > 0) && !lbState.savedCurrentRun) {
    saveRunBtn.classList.remove('hidden');
    saveRunBtn.textContent = `💾 Registra (${game.totalKm} km)`;
  } else {
    saveRunBtn.classList.add('hidden');
  }

  renderLeaderboard();
  document.getElementById('modal-leaderboard').classList.remove('hidden');
}

function renderLeaderboard() {
  const tab = lbState.tab;
  const scope = lbState.scope;
  const myUid = getClientUid();

  document.querySelectorAll('.lb-tab').forEach(btn => {
    const active = btn.dataset.lbTab === tab;
    btn.style.background = active ? 'var(--accent-forest)' : 'var(--card-paper)';
    btn.style.color = active ? '#fffdf8' : 'var(--ink-primary)';
    btn.style.borderColor = active ? 'var(--accent-forest)' : 'var(--card-border)';
  });

  const bGlobal = document.getElementById('lb-scope-global');
  const bMine = document.getElementById('lb-scope-mine');
  bGlobal.style.background = scope === 'global' ? 'var(--accent-pin)' : 'transparent';
  bGlobal.style.color = scope === 'global' ? '#fffdf8' : 'var(--ink-secondary)';
  bMine.style.background = scope === 'mine' ? 'var(--accent-pin)' : 'transparent';
  bMine.style.color = scope === 'mine' ? '#fffdf8' : 'var(--ink-secondary)';

  const listEl = document.getElementById('lb-list');
  listEl.innerHTML = '';

  let rows = [];
  if (tab === 'atlas') {
    const meRow = {
      id: myUid,
      uid: myUid,
      name: store.profile.name || 'Tu',
      avatar: store.profile.avatar || '🧭',
      foundCount: Object.keys(store.found).length,
      gems: Object.values(store.found).filter(v => v.bestKm === 100).length,
      isMe: true
    };
    const others = scope === 'mine' ? [] : SEED_EXPLORERS
      .filter((s, idx, arr) => arr.findIndex(x => x.name === s.name) === idx)
      .map(s => ({ ...s, isMe: false }));

    rows = [meRow, ...others]
      .sort((a, b) => (b.foundCount || 0) - (a.foundCount || 0) || (b.gems || 0) - (a.gems || 0));
  } else {
    const mine = store.localLeaderboard
      .filter(e => e.mode === tab)
      .map(e => ({ ...e, name: store.profile.name || e.name, avatar: store.profile.avatar || e.avatar, isMe: true }));

    if (scope === 'mine') {
      rows = mine.sort((a, b) => b.km - a.km || b.streak - a.streak);
    } else {
      const seeds = SEED_EXPLORERS.filter(s => s.mode === tab).map(s => ({ ...s, isMe: false }));
      const bestMine = mine.sort((a, b) => b.km - a.km || b.streak - a.streak).slice(0, 3);
      rows = [...bestMine, ...seeds].sort((a, b) => {
        if (tab === 'endless') return (b.streak || 0) - (a.streak || 0) || (b.km || 0) - (a.km || 0);
        if (tab === 'survival') return (b.rounds || 0) - (a.rounds || 0) || (b.km || 0) - (a.km || 0);
        return (b.km || 0) - (a.km || 0) || (b.gems || 0) - (a.gems || 0);
      });
    }
  }

  if (!rows.length) {
    listEl.innerHTML = `<div class="py-8 text-center text-xs" style="color: var(--ink-muted);">Nessuna partita registrata in questa modalità. Completa una spedizione per apparire qui!</div>`;
    document.getElementById('lb-user-summary').textContent = 'Nessun record ancora';
    return;
  }

  let myBestPos = -1;
  rows.forEach((r, idx) => {
    if (r.isMe && myBestPos === -1) myBestPos = idx + 1;
    const pos = idx + 1;
    const medal = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : `#${pos}`;

    const primaryMetric = tab === 'atlas'
      ? `${r.foundCount || 0} / 197`
      : tab === 'endless'
        ? `🔥 ${r.streak || 0} serie`
        : tab === 'survival'
          ? `❤️ ${r.rounds || 0} indizi`
          : `${r.km || 0} km`;

    const secondaryMetric = tab === 'atlas'
      ? `${Math.round(((r.foundCount || 0) / 197) * 100)}% mondo`
      : `${r.km || 0} km • 💎 ${r.gems || 0}${r.stars ? ' • ' + '⭐'.repeat(r.stars) : ''}`;

    const card = document.createElement('div');
    card.className = 'rounded-xl px-3 py-2 border flex items-center justify-between gap-2 text-xs';
    card.style.background = r.isMe ? 'var(--subtle-bg)' : 'var(--card-paper)';
    card.style.borderColor = r.isMe ? 'var(--accent-forest)' : 'var(--card-border)';
    card.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="font-mono-ff font-extrabold w-6 text-center shrink-0">${medal}</span>
        <span class="text-base shrink-0">${r.avatar || '🧭'}</span>
        <div class="min-w-0">
          <div class="font-bold truncate flex items-center gap-1.5">
            <span>${r.name}</span>
            ${r.isMe ? '<span class="text-[9px] font-extrabold px-1.5 py-0.2 rounded text-white" style="background: var(--accent-forest);">TU</span>' : ''}
          </div>
          <div class="text-[10px] truncate" style="color: var(--ink-muted);">${secondaryMetric}</div>
        </div>
      </div>
      <div class="font-mono-ff font-extrabold text-xs sm:text-sm shrink-0" style="color: var(--accent-forest);">
        ${primaryMetric}
      </div>
    `;
    listEl.appendChild(card);
  });

  document.getElementById('lb-user-summary').textContent = myBestPos > 0
    ? `La tua posizione migliore: #${myBestPos} su ${rows.length}`
    : `Gioca in modalità ${tab === 'endless' ? 'Infinita' : tab === 'survival' ? '3 Vite' : '5 Indizi'} per entrare in classifica`;
}

/* ========================================================================
   11. EVENTI UI & INIZIALIZZAZIONE
   ======================================================================== */
function bindEvents() {
  document.getElementById('btn-place-pin').addEventListener('click', () => confirmPin(false));
  document.getElementById('btn-clear-pin').addEventListener('click', clearPin);
  document.getElementById('btn-next-round').addEventListener('click', () => {
    if (game.mode === 'expedition' && game.round >= 5) openCampBase();
    else if (game.mode === 'survival' && game.lives <= 0) openCampBase();
    else { game.round++; startRound(); }
  });

  const catOrder = ['all', 'quirky', 'geo', 'flags', 'culture'];
  document.getElementById('btn-cat-pill').addEventListener('click', () => {
    const cur = store.prefs.category || 'all';
    const next = catOrder[(catOrder.indexOf(cur) + 1) % catOrder.length];
    store.prefs.category = next;
    saveStore();
    applyPrefs();
    if (game.phase === 'guessing') startRound();
  });

  document.getElementById('btn-open-search').addEventListener('click', openSearchModal);
  document.getElementById('map-search-quick').addEventListener('click', openSearchModal);
  document.getElementById('btn-close-search').addEventListener('click', closeSearchModal);
  document.getElementById('modal-search').addEventListener('click', e => {
    if (e.target.id === 'modal-search') closeSearchModal();
  });

  const searchInput = document.getElementById('country-search');
  searchInput.addEventListener('input', e => renderSearchResults(e.target.value));
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (searchMatches.length) { searchActiveIdx = (searchActiveIdx + 1) % searchMatches.length; highlightSearchItem(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (searchMatches.length) { searchActiveIdx = (searchActiveIdx - 1 + searchMatches.length) % searchMatches.length; highlightSearchItem(); }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      if (searchMatches[searchActiveIdx]) {
        const chosen = searchMatches[searchActiveIdx];
        closeSearchModal();
        selectCountry(chosen.iso, null, true);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeSearchModal();
    }
  });

  document.getElementById('btn-leaderboard').addEventListener('click', () => openLeaderboardModal());
  document.getElementById('btn-camp-leaderboard').addEventListener('click', () => {
    document.getElementById('modal-camp').classList.add('hidden');
    openLeaderboardModal(game.mode);
  });
  document.querySelectorAll('.lb-tab').forEach(btn => {
    btn.addEventListener('click', () => { lbState.tab = btn.dataset.lbTab; renderLeaderboard(); });
  });
  document.getElementById('lb-scope-global').addEventListener('click', () => { lbState.scope = 'global'; renderLeaderboard(); });
  document.getElementById('lb-scope-mine').addEventListener('click', () => { lbState.scope = 'mine'; renderLeaderboard(); });

  document.getElementById('btn-cycle-avatar').addEventListener('click', () => {
    const cur = store.profile.avatar || '🧭';
    const next = AVATARS[(AVATARS.indexOf(cur) + 1) % AVATARS.length];
    store.profile.avatar = next;
    document.getElementById('btn-cycle-avatar').textContent = next;
    saveStore();
    renderLeaderboard();
  });

  document.getElementById('btn-save-profile').addEventListener('click', () => {
    const raw = document.getElementById('lb-player-name').value.trim();
    if (raw) {
      store.profile.name = raw.slice(0, 22);
      saveStore();
      document.getElementById('lb-status-msg').textContent = 'Profilo salvato ✓';
      renderLeaderboard();
    }
  });

  document.getElementById('btn-submit-current-run').addEventListener('click', () => {
    if (lbState.savedCurrentRun) return;
    lbState.savedCurrentRun = true;
    submitScoreToLeaderboard(game.mode, {
      km: game.totalKm,
      gems: game.gems,
      streak: game.bestRunStreak || game.streak,
      rounds: game.history.length,
      stars: getStarsCount()
    });
    document.getElementById('btn-submit-current-run').classList.add('hidden');
    document.getElementById('lb-status-msg').textContent = 'Serie registrata ✓';
    renderLeaderboard();
  });

  document.getElementById('zoom-in').addEventListener('click', () => svg && svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.65));
  document.getElementById('zoom-out').addEventListener('click', () => svg && svg.transition().duration(250).call(zoomBehavior.scaleBy, 0.62));
  document.getElementById('zoom-reset').addEventListener('click', resetZoom);

  document.getElementById('btn-compass-radar').addEventListener('click', useEmergencyRadar);
  document.getElementById('btn-compass-skip').addEventListener('click', useEmergencySkip);
  document.getElementById('btn-toggle-clue-card').addEventListener('click', () => setCardCollapsed(!game.clueCollapsed));
  document.getElementById('btn-toggle-res-card').addEventListener('click', () => setCardCollapsed(!game.clueCollapsed));
  document.getElementById('btn-fly-nearest').addEventListener('click', () => {
    if (game.nearestIso) { playSound('whoosh'); flyToCountry(game.nearestIso); }
  });

  document.getElementById('btn-atlas').addEventListener('click', () => openAtlasModal('atlas'));
  document.getElementById('tab-btn-atlas').addEventListener('click', () => switchAtlasTab('atlas'));
  document.getElementById('tab-btn-passport').addEventListener('click', () => switchAtlasTab('passport'));
  document.getElementById('atlas-filter').addEventListener('input', renderAtlasList);
  document.getElementById('atlas-cont').addEventListener('change', renderAtlasList);
  document.getElementById('btn-settings').addEventListener('click', () => document.getElementById('modal-settings').classList.remove('hidden'));
  document.getElementById('btn-mode-pill').addEventListener('click', () => document.getElementById('modal-settings').classList.remove('hidden'));
  document.getElementById('btn-help').addEventListener('click', () => document.getElementById('modal-help').classList.remove('hidden'));
  document.getElementById('btn-theme').addEventListener('click', () => { store.prefs.dark = !store.prefs.dark; saveStore(); applyPrefs(); });
  document.getElementById('btn-sound').addEventListener('click', () => {
    store.prefs.sound = !store.prefs.sound;
    saveStore();
    applyPrefs();
    if (store.prefs.sound) playSound('pin');
  });

  // Pulsanti rapidi nel menu mobile (se presenti nel DOM)
  const mobLogoBtn = document.getElementById('btn-mobile-logo-menu');
  if (mobLogoBtn) mobLogoBtn.addEventListener('click', () => document.getElementById('modal-settings').classList.remove('hidden'));
  const mobLb = document.getElementById('btn-mob-leaderboard');
  if (mobLb) mobLb.addEventListener('click', () => { document.getElementById('modal-settings').classList.add('hidden'); openLeaderboardModal(); });
  const mobAt = document.getElementById('btn-mob-atlas');
  if (mobAt) mobAt.addEventListener('click', () => { document.getElementById('modal-settings').classList.add('hidden'); openAtlasModal('atlas'); });
  const mobSo = document.getElementById('btn-mob-sound');
  if (mobSo) mobSo.addEventListener('click', () => { store.prefs.sound = !store.prefs.sound; saveStore(); applyPrefs(); if (store.prefs.sound) playSound('pin'); });
  const mobTh = document.getElementById('btn-mob-theme');
  if (mobTh) mobTh.addEventListener('click', () => { store.prefs.dark = !store.prefs.dark; saveStore(); applyPrefs(); });
  const mobHe = document.getElementById('btn-mob-help');
  if (mobHe) mobHe.addEventListener('click', () => { document.getElementById('modal-settings').classList.add('hidden'); document.getElementById('modal-help').classList.remove('hidden'); });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.closeModal).classList.add('hidden'));
  });
  ['modal-atlas', 'modal-settings', 'modal-help', 'modal-leaderboard'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => { if (e.target.id === id) e.target.classList.add('hidden'); });
  });

  document.querySelectorAll('.mode-opt').forEach(btn => {
    btn.addEventListener('click', () => { document.getElementById('modal-settings').classList.add('hidden'); startSession(btn.dataset.setMode); });
  });
  document.getElementById('opt-category').addEventListener('change', e => { store.prefs.category = e.target.value; saveStore(); applyPrefs(); if (game.phase === 'guessing') startRound(); });
  document.getElementById('opt-hide-names').addEventListener('change', e => { store.prefs.hideNames = e.target.checked; saveStore(); applyPrefs(); });
  document.getElementById('opt-hide-borders').addEventListener('change', e => { store.prefs.hideBorders = e.target.checked; saveStore(); applyPrefs(); });
  document.getElementById('opt-timer').addEventListener('change', e => { store.prefs.timer = Number(e.target.value); saveStore(); applyPrefs(); if (game.phase === 'guessing') startTimer(); });

  document.getElementById('btn-new-expedition').addEventListener('click', () => startSession(game.mode));
  document.getElementById('btn-copy-result').addEventListener('click', copyResultToClipboard);
  document.getElementById('btn-retry-map').addEventListener('click', initApp);

  window.addEventListener('keydown', e => {
    if (!document.getElementById('modal-search').classList.contains('hidden')) return;
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === '/' && game.phase === 'guessing' && !store.prefs.hideNames) { e.preventDefault(); openSearchModal(); }
    else if (e.key === 'Enter' || e.key === ' ') {
      if (game.phase === 'guessing' && game.pinIso) { e.preventDefault(); confirmPin(false); }
      else if (game.phase === 'revealed') { e.preventDefault(); document.getElementById('btn-next-round').click(); }
    }
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!svg) return;
      const container = document.getElementById('map-container');
      svg.attr('viewBox', `0 0 ${container.clientWidth || window.innerWidth} ${container.clientHeight || window.innerHeight}`);
    }, 180);
  });
}

async function initApp() {
  const loader = document.getElementById('map-loader');
  const retryBtn = document.getElementById('btn-retry-map');
  const loaderMsg = document.getElementById('loader-msg');
  loader.classList.remove('hidden');
  retryBtn.classList.add('hidden');
  loaderMsg.textContent = 'Tracciamento di 197 stati, isole e rotte infinite...';

  try {
    const topology = await loadWorldTopology();
    renderInfiniteMap(topology);
    loader.classList.add('hidden');
    applyPrefs();
    startSession('expedition');
  } catch (err) {
    loaderMsg.textContent = 'Errore di rete durante il caricamento della mappa. Controlla la connessione.';
    retryBtn.classList.remove('hidden');
  }
}

initPWA();
bindEvents();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
