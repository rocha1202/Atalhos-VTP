// Altera, remove ou acrescenta atalhos nesta lista.
// Formato: { name: "Nome", url: "https://...", category: "Categoria" }
// Links para IPs internos (10.x, 192.168.x) são marcados automaticamente como "Rede interna".
const SHORTCUTS = [
  // Excel
  { name: "CPC PHC", url: "ms-excel:ofe|u|https://vitroporsoc-my.SharePoint.com/personal/pedroaguiar_vitropor_pt/Documents/Comercial/PHC_Soft/CPC%20PHC.xlsb?web=1", category: "Excel" },
  { name: "Stock Vidro", url: "ms-excel:ofe|u|https://vitroporsoc.SharePoint.com/sites/VitroporFS2022/Documentos%20Partilhados/Stocks%20&%20Armaz%C3%A9ns/Stock&Consumos%20Vidro.xlsm?web=1", category: "Excel" },
  // SharePoint
  { name: "Vitropor FS 2022", url: "https://vitroporsoc.SharePoint.com/sites/VitroporFS2022/Documentos%20Partilhados/Forms/AllItems.aspx", category: "SharePoint" },
  { name: "Vitropor Contabilidade", url: "https://vitroporsoc.SharePoint.com/sites/VitroporContabilidade?spStartSource=spappbar", category: "SharePoint" },
  // Power BI
  { name: "Encomendas", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/4c689a58-4f29-419b-99e4-da3d540ad803/ReportSection9501f728c13d8891e200?experience=power-bi", category: "Power BI" },
  { name: "Compras Chapa", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/fc6bf778-345e-4751-9859-3e9129413ea9/7c7e43f1da08656242ac?experience=power-bi", category: "Power BI" },
  { name: "Compras PVB", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/e0ae6fdc-5e84-4744-ae89-ad638832fbf9/7c7e43f1da08656242ac?experience=power-bi", category: "Power BI" },
  { name: "Compras Tintas", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/2eb2a59e-61a3-43f3-a35e-a5bccf4bf544/7c7e43f1da08656242ac?experience=power-bi", category: "Power BI" },
  { name: "Compras Duplo", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/705631bd-aae8-4e4b-af24-7d78141d5167/7c7e43f1da08656242ac?experience=power-bi", category: "Power BI" },
  { name: "Contabilidade", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/46bab4ac-a79e-427d-826c-3ed54ce082c6/ReportSection87b75b7f2257059fd955?experience=power-bi", category: "Power BI" },
  { name: "Qualidade", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/83719aef-e571-44f5-b8f6-ae93719cd91d/ReportSection?experience=power-bi", category: "Power BI" },
  { name: "Planeamento", url: "https://app.powerbi.com/groups/cb9846d0-3608-499e-a0c6-ad59f2c3d4f4/reports/addc875b-24b2-45d6-9a7e-2fbf57d9fa9f/54e43c2fa343a8bb8cb5?experience=power-bi", category: "Power BI" },
  // Portais Forn.
  { name: "Guardian", url: "https://www.guardianglass.com/eu/es", category: "Portais Forn." },
  { name: "SGG", url: "https://glass-store.neptune-software.cloud/launchpad/SGG_ECOM", category: "Portais Forn." },
  { name: "AGC", url: "https://mag.agc-glass.eu/_layouts/15/AGC_LoginPage/login.aspx?ReturnUrl=%2fmagplus%2f_layouts%2f15%2fAuthenticate.aspx%3fSource%3d%252Fmagplus%252FPages%252FHome%252Easpx&Source=%2Fmagplus%2FPages%2FHome%2Easpx", category: "Portais Forn." },
  { name: "Kuraray", url: "https://portal.kuraray.eu/", category: "Portais Forn." },
  // Configuradores
  { name: "Guardian", url: "https://www.guardianglass.com/eu/en/tools-and-resources/tools/glass-analytics", category: "Configuradores" },
  { name: "Calumen SGG", url: "https://calumen.com/#/home", category: "Configuradores" },
  { name: "AGC", url: "https://www.agc-yourglass.com/configurator/app/login", category: "Configuradores" },
  { name: "Caluwin", url: "https://apps.sommer-informatik.com/caluwin/swisspacer/#condensation", category: "Configuradores" },
  { name: "Ponto de Orvalho", url: "https://toolsmeteofogo.blogspot.com/p/ponto-de-orvalho.html", category: "Configuradores" },
  { name: "Penosil", url: "https://penosil.com/es/centro-de-informacion/calculadoras/calculadora-de-consumo-de-espuma-adhesiva-para-la-union-de-bloques/", category: "Configuradores" },
  { name: "CSTB", url: "https://www.cstb.fr/nos-offres/toutes-nos-offres/avis-technique", category: "Configuradores" },
  // Sites Forn. Vidro
  { name: "Guardian", url: "https://www.guardianglass.com/", category: "Sites Forn. Vidro" },
  { name: "AGC", url: "https://www.agc-yourglass.com/en-UK", category: "Sites Forn. Vidro" },
  { name: "A biseladora do Norte", url: "https://www.abiseladoradonorte.com/", category: "Sites Forn. Vidro" },
  { name: "GPS", url: "https://gps-glass.com/pt-pt/", category: "Sites Forn. Vidro" },
  { name: "Pilkington", url: "https://www.pilkington.com/en/gbl", category: "Sites Forn. Vidro" },
  // Forn. Consum. Vidro
  { name: "AFCamoes", url: "https://www.afcamoes.com/", category: "Forn. Consum. Vidro" },
  { name: "JNF", url: "https://jnf.pt/pt/", category: "Forn. Consum. Vidro" },
  { name: "Solutec Glass", url: "https://solutecglass.com/", category: "Forn. Consum. Vidro" },
  { name: "AFC Pereira", url: "https://www.afcpereira.com/pt", category: "Forn. Consum. Vidro" },
  { name: "JLE", url: "https://jlemosesteves.pt/index.php?id_lang=2", category: "Forn. Consum. Vidro" },
  { name: "TecGlass Digital", url: "https://www.tecglassdigital.com/", category: "Forn. Consum. Vidro" },
  { name: "GH", url: "https://www.ghcranes.com/pt/", category: "Forn. Consum. Vidro" },
  { name: "Bohle", url: "https://www.bohle.com/uk-EN/", category: "Forn. Consum. Vidro" },
  { name: "Qdel", url: "https://www.qdel.nl/en/", category: "Forn. Consum. Vidro" },
  { name: "Pauli", url: "https://www.pauli.de/", category: "Forn. Consum. Vidro" },
  { name: "Cortizo", url: "https://www.cortizo.com/es/paginas/inicio", category: "Forn. Consum. Vidro" },
  { name: "All for Glass", url: "https://allforglass.pt/", category: "Forn. Consum. Vidro" },
  // Fin/RH
  { name: "Portal das Finanças", url: "https://www.portaldasfinancas.gov.pt/at/html/index.html", category: "Fin/RH" },
  { name: "Segurança Social", url: "https://www.seg-social.pt/ptss/pssd/home?dswid=4610", category: "Fin/RH" },
  { name: "ELO", url: "http://10.1.4.22/nGUP/Loginpage.aspx", category: "Fin/RH" },
  { name: "ACT", url: "https://portal.act.gov.pt/Pages/Home.aspx", category: "Fin/RH" },
  // Forn. Consum. Escritório
  { name: "Tacografos", url: "https://www.tacografos.pt/", category: "Forn. Consum. Escritório" },
  { name: "Pinto e Gorete", url: "https://pintoegorete.pt/", category: "Forn. Consum. Escritório" },
  // Comunicação
  { name: "Wordpress Vitropor", url: "https://vitropor.pt/lgcms/", category: "Comunicação" },
  { name: "360Imprimir", url: "https://www.360imprimir.pt/Account/Login?ReturnUrl=%2FClient%3FloggedIn%3DTrue", category: "Comunicação" },
  { name: "Canva", url: "https://www.canva.com/", category: "Comunicação" },
  // Energia
  { name: "EDP Energy", url: "https://energymanagement.edp.com/login.htm", category: "Energia" },
  { name: "E-redes", url: "https://balcaodigital.e-redes.pt/home", category: "Energia" },
  { name: "Su eletricidade", url: "https://sueletricidade.pt/pt-pt/home", category: "Energia" },
  { name: "VMUC-EM", url: "http://10.1.4.24/", category: "Energia" },
  { name: "DGEG", url: "https://apps.dgeg.gov.pt/DGEG/index.jsp", category: "Energia" },
  { name: "FusionSolar", url: "https://intl.fusionsolar.huawei.com/unisso/login.action?service=%2Funisess%2Fv1%2Fauth%3Fservice%3D%252Fnetecowebext%252Fhome%252Findex.html#/LOGIN", category: "Energia" },
  // Ambiente
  { name: "Siliamb", url: "https://siliamb.apambiente.pt/pages/public/login.xhtml", category: "Ambiente" },
  // Forn. Equip.
  { name: "Lisec", url: "https://www.lisec.com/", category: "Forn. Equip." },
  { name: "Macotec", url: "https://www.macotec.it/pt/", category: "Forn. Equip." },
  { name: "Forel", url: "https://www.forelspa.com/", category: "Forn. Equip." },
  { name: "Glaston", url: "https://glaston.net/", category: "Forn. Equip." },
  { name: "Biesse", url: "https://biesse.com/pt/pt/", category: "Forn. Equip." },
  // Forn. Serviços
  { name: "CTT", url: "https://www.ctt.pt/particulares/index", category: "Forn. Serviços" },
  { name: "DPD", url: "https://tracking.dpd.pt/pt", category: "Forn. Serviços" },
  { name: "DHL", url: "https://www.dhl.com/pt-pt/home.html", category: "Forn. Serviços" },
  // S.O.S.
  { name: "PSP", url: "https://www.psp.pt/Pages/homepage.aspx", category: "S.O.S." },
  { name: "ANEPC", url: "https://www.prociv.pt/", category: "S.O.S." },
  { name: "Bombeiros", url: "https://www.bvv.pt/", category: "S.O.S." },
  { name: "Delsonico", url: "https://www.delsonico.com/", category: "S.O.S." },
  { name: "CCTV", url: "https://10.1.4.1/doc/index.html#/portal/login", category: "S.O.S." },
];
