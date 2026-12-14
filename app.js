(() => {
  "use strict";

  const STORAGE_KEY = "ba_fes_2026_11_sim_v3";
  const INITIAL_PYROXENE = 24000;
  const GEM_ICON_URL = "https://schaledb.com/images/item/icon/currency_icon_gem.webp";
  const ELIGMA_ICON_URL = "https://static.wikitide.net/bluearchivewiki/e/ea/Item_Icon_SecretStone.png";
  const ELEPH_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_secretstone.webp";
  const TICKET_10_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_recruitticket_normal_10.webp";
  const ARCHIVE_TICKET_1_ICON_URL = "https://static.wikitide.net/bluearchivewiki/0/07/Item_Icon_RecruitTicket_SelectPickup_1.png";
  const ARCHIVE_TICKET_10_ICON_URL = "https://static.wikitide.net/bluearchivewiki/b/b3/Item_Icon_RecruitTicket_SelectPickup_10.png";
  const ARCHIVE_3_IDS = new Set([
    10000, 10001, 10002, 10003, 10004, 10005, 10006, 10007, 10008, 10009, 10010,
    10011, 10012, 10013, 10014, 10015, 10016, 10017, 10018, 10019, 10020, 10024,
    10025, 10028, 10029, 10030, 20000, 20001, 20002, 20003, 20005, 20006, 20008,
    20009, 20010, 20011, 20012, 20013,
  ]);
  const BD_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_exskillcd_selection_2.webp";
  const NOTE_2_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_skillbook_selection_2.webp";
  const NOTE_3_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_skillbook_selection_3.webp";
  const GIFT_BOX_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_favor_random.webp";
  const KEYSTONE_ICON_URL = "https://schaledb.com/images/item/icon/item_icon_craftitem_0.webp";
  const VOICE_BASE_URL = "https://r2.schaledb.com/voice/";
  const VOICE_KR_BASE_URL = "https://blue-utils.me/static/mediaresources/GL/audio/voc_kr/";

  function elephItemUrl(iconName) {
    return iconName ? `https://schaledb.com/images/item/icon/${iconName}.webp` : ELEPH_ICON_URL;
  }

  function schoolIconUrl(schoolCode) {
    const valid = new Set([
      "Millennium",
      "Gehenna",
      "Trinity",
      "Abydos",
      "Hyakkiyako",
      "Shanhaijing",
      "RedWinter",
      "Valkyrie",
      "Arius",
      "SRT",
      "Odyssey",
      "Tokiwadai",
      "ETC",
    ]);
    const key = valid.has(schoolCode) ? schoolCode : "ETC";
    return `https://schaledb.com/images/schoolicon/${key}.png`;
  }

  function collectionUrl(id) {
    return `https://schaledb.com/images/student/collection/${id}.webp`;
  }

  function portraitUrl(id) {
    return `https://schaledb.com/images/student/portrait/${id}.webp`;
  }

  function voiceUrl(path) {
    return path ? `${VOICE_BASE_URL}${path}` : "";
  }

  function krVoiceUrl(path) {
    return path ? `${VOICE_KR_BASE_URL}${path}` : "";
  }

  function resolveStudentVoice(info, preferredLang = "kr") {
    if (!info) return { url: "", fallbackUrl: "", actualLang: preferredLang, fallbackUsed: false };
    const jp = info.voice ? voiceUrl(info.voice) : "";
    const kr = info.voiceKr ? krVoiceUrl(info.voiceKr) : "";
    if (preferredLang === "kr") {
      if (kr) return { url: kr, fallbackUrl: jp, actualLang: "kr", fallbackUsed: false };
      return { url: jp, fallbackUrl: "", actualLang: "jp", fallbackUsed: Boolean(jp) };
    }
    return { url: jp || kr, fallbackUrl: kr && jp ? kr : "", actualLang: jp ? "jp" : "kr", fallbackUsed: false };
  }

  // 선택 가능한 픽업 배너 목록 (페스 픽업 4종 + 통상 픽업 4종)
  const BANNERS = {
    iroha_swimsuit: {
      id: "iroha_swimsuit",
      mode: "fes",
      schaleId: 10148,
      name: "이로하(수영복)",
      school: "게헨나 학원 · 만마전",
      quote: "피차 고생이 많네요.",
      illustrator: "Gum Shrew",
      elephIcon: "item_icon_secretstone_ch0346",
      voice: "jp_ch0346/ch0346_title.mp3",
      voiceKr: "kr_ch0346/ch0346_gachaget.ogg",
      schoolCode: "Gehenna",
      schoolName: "게헨나 학원",
      club: "판데모니움 소사이어티",
      squad: "STRIKER",
      weapon: "HG",
      birthday: "11월 16일",
      cv: "福圓美里",
      desc: "신규 페스 한정 ★3 학생 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    ibuki_swimsuit: {
      id: "ibuki_swimsuit",
      mode: "fes",
      schaleId: 20060,
      name: "이부키(수영복)",
      school: "게헨나 학원 · 만마전",
      quote: "있잖아~ 저기 끝까지 다 물이다~?",
      illustrator: "Blanchat",
      elephIcon: "item_icon_secretstone_ch0347",
      voice: "jp_ch0347/ch0347_title.mp3",
      voiceKr: "kr_ch0347/ch0347_gachaget.ogg",
      schoolCode: "Gehenna",
      schoolName: "게헨나 학원",
      club: "판데모니움 소사이어티",
      squad: "SPECIAL",
      weapon: "AR",
      birthday: "4월 14일",
      cv: "春瀬なつみ",
      desc: "신규 페스 한정 ★3 학생 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    shiroko_terror: {
      id: "shiroko_terror",
      mode: "fes",
      schaleId: 10100,
      name: "시로코*테러",
      school: "아비도스 고등학교 (페스 한정)",
      quote: "그러니까 아마도 나도…… 괜찮을 거야.",
      illustrator: "Doremsan2j",
      elephIcon: "item_icon_secretstone_ch0263",
      voice: "jp_ch0263/ch0263_title.mp3",
      voiceKr: "kr_ch0263/ch0263_gachaget.ogg",
      schoolCode: "Abydos",
      schoolName: "아비도스 고등학교",
      club: "아비도스 학생회",
      squad: "STRIKER",
      weapon: "AR",
      birthday: "5월 16일",
      cv: "小倉唯",
      desc: "페스 한정 ★3 학생 픽업! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    hina_dress: {
      id: "hina_dress",
      mode: "fes",
      schaleId: 10086,
      name: "히나(드레스)",
      school: "게헨나 학원 · 선도부 (페스 한정)",
      quote: "당신을 위해, 나는 노력하겠어.",
      illustrator: "DoReMi",
      elephIcon: "item_icon_secretstone_ch0230",
      voice: "jp_ch0230/ch0230_title.mp3",
      voiceKr: "kr_ch0230/ch0230_gachaget.ogg",
      schoolCode: "Gehenna",
      schoolName: "게헨나 학원",
      club: "선도부",
      squad: "STRIKER",
      weapon: "MG",
      birthday: "2월 19일",
      cv: "広橋涼",
      desc: "페스 한정 ★3 학생 픽업! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    kokoro: {
      id: "kokoro",
      mode: "normal",
      schaleId: 10149,
      name: "코코로",
      school: "오딧세이 해양학교 · 다이빙부",
      quote: "수면 아래는…… 제게 맡겨주세요.",
      illustrator: "Yadoru",
      elephIcon: "item_icon_secretstone_ch0368",
      voice: "jp_ch0368/ch0368_title.mp3",
      voiceKr: "kr_ch0368/ch0368_gachaget.ogg",
      schoolCode: "Odyssey",
      schoolName: "오디세이아 해양학원",
      club: "다이빙부",
      squad: "STRIKER",
      weapon: "AR",
      birthday: "6월 11일",
      cv: "百瀬紗菜",
      desc: "통상 픽업 ★3 학생 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    kotone: {
      id: "kotone",
      mode: "normal",
      schaleId: 10150,
      name: "코토네",
      school: "오딧세이 해양학교 · 다이빙부",
      quote: "내 눈이 좀 나쁜 편이라……\n얼굴은 천천히 익혀 나갈게.",
      illustrator: "ramuri",
      elephIcon: "item_icon_secretstone_ch0369",
      voice: "jp_ch0369/ch0369_title.mp3",
      voiceKr: "kr_ch0369/ch0369_gachaget.ogg",
      schoolCode: "Odyssey",
      schoolName: "오디세이아 해양학원",
      club: "다이빙부",
      squad: "STRIKER",
      weapon: "AR",
      birthday: "10월 16일",
      cv: "天音ゆかり",
      desc: "통상 픽업 ★3 학생 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    kisaki: {
      id: "kisaki",
      mode: "normal",
      schaleId: 20039,
      name: "키사키",
      school: "산해경고급중학교 · 현룡문",
      quote: "자아, 내게 무엇을 보여 주겠느냐?",
      illustrator: "YutokaMizu",
      elephIcon: "item_icon_secretstone_ch0139",
      voice: "jp_ch0139/ch0139_title.mp3",
      voiceKr: "kr_ch0139/ch0139_gachaget.ogg",
      schoolCode: "Shanhaijing",
      schoolName: "산해경 고급중학교",
      club: "현룡문",
      squad: "SPECIAL",
      weapon: "SMG",
      birthday: "2월 19일",
      cv: "相坂優歌",
      desc: "통상 ★3 학생 픽업! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
    aru: {
      id: "aru",
      mode: "normal",
      schaleId: 10000,
      name: "아루",
      school: "게헨나 학원 · 흥신소68",
      quote: "후후후. 탁월한 선택이야.\n선생님.",
      illustrator: "DoReMi",
      elephIcon: "item_icon_secretstone_aru",
      voice: "jp_aru/aru_title.mp3",
      voiceKr: "kr_aru/aru_gachaget.ogg",
      schoolCode: "Gehenna",
      schoolName: "게헨나 학원",
      club: "흥신소 68",
      squad: "STRIKER",
      weapon: "SR",
      birthday: "3월 12일",
      cv: "近藤玲奈",
      desc: "통상 ★3 학생 픽업! 최초 획득 시 전용 엘레프 100개 보너스 지급!",
    },
  };

  // 복각 페스 한정 3성 풀 (0.9%)
  const FES_RERUN_POOL = [
    { name: "와카모", schaleId: 10033, quote: "아아…… 드디어 당신과 만나게 되었군요♡", illustrator: "NAMYO" , voice: "jp_wakamo/wakamo_title.mp3", voiceKr: "kr_wakamo/wakamo_gachaget.ogg", schoolCode: "Hyakkiyako", schoolName: "백귀야행 연합학원", club: "없음", squad: "STRIKER", weapon: "SR", birthday: "4월 3일", cv: "斎藤千和" },
    { name: "호시노(수영복) [수시노]", schaleId: 10045, quote: "이쪽으로 와, 선생.\n꽤 시원하다고?", illustrator: "9ml" , voice: "jp_hoshinoswimsuit/hoshinoswimsuit_title.mp3", voiceKr: "kr_hoshinoswimsuit/hoshinoswimsuit_gachaget.ogg", schoolCode: "Abydos", schoolName: "아비도스 고등학교", club: "대책위원회", squad: "STRIKER", weapon: "SG", birthday: "1월 2일", cv: "花守ゆみり" },
    { name: "미카", schaleId: 10059, quote: "응! 오래 기다렸지?\n이제 내가 활약할 차례인 거네☆", illustrator: "YutokaMizu" , voice: "jp_ch0069/ch0069_title.mp3", voiceKr: "kr_ch0069/ch0069_gachaget.ogg", schoolCode: "Trinity", schoolName: "트리니티 종합학원", club: "티파티", squad: "STRIKER", weapon: "SMG", birthday: "5월 8일", cv: "東山奈央" },
    { name: "하나코(수영복) [수나코]", schaleId: 10074, quote: "어머나…….\n이렇게나 흠뻑……♡", illustrator: "Mx2J" , voice: "jp_ch0209/ch0209_title.mp3", voiceKr: "kr_ch0209/ch0209_gachaget.ogg", schoolCode: "Trinity", schoolName: "트리니티 종합학원", club: "보충수업부", squad: "STRIKER", weapon: "AR", birthday: "1월 3일", cv: "豊田萌絵" },
    { name: "히나(드레스) [드히나]", schaleId: 10086, quote: "당신을 위해, 나는 노력하겠어.", illustrator: "DoReMi" , voice: "jp_ch0230/ch0230_title.mp3", voiceKr: "kr_ch0230/ch0230_gachaget.ogg", schoolCode: "Gehenna", schoolName: "게헨나 학원", club: "선도부", squad: "STRIKER", weapon: "MG", birthday: "2월 19일", cv: "広橋涼" },
    { name: "호시노(임전) [임시노]", schaleId: 10098, quote: "아저씨, 조금 진지하게 가볼게.\n으헤~ 조금 부끄럽지만", illustrator: "9ml" , voice: "jp_ch0258/ch0258_title.mp3", voiceKr: "kr_ch0258/ch0258_gachaget.ogg", schoolCode: "Abydos", schoolName: "아비도스 고등학교", club: "대책위원회", squad: "STRIKER", weapon: "SG", birthday: "1월 2일", cv: "花守ゆみり" },
    { name: "호시노(무장)", schaleId: 10099, quote: "아저씨, 조금 진지하게 가볼게.\n으헤~ 조금 부끄럽지만", illustrator: "9ml" , voice: "jp_ch0258/ch0258_exweapon_get.mp3", voiceKr: "kr_ch0258/ch0258_gachaget.ogg", schoolCode: "Abydos", schoolName: "아비도스 고등학교", club: "대책위원회", squad: "STRIKER", weapon: "SG", birthday: "1월 2일", cv: "花守ゆみり" },
    { name: "시로코*테러 [쿠로코]", schaleId: 10100, quote: "그러니까 아마도 나도……\n괜찮을 거야.", illustrator: "Doremsan2j" , voice: "jp_ch0263/ch0263_title.mp3", voiceKr: "kr_ch0263/ch0263_gachaget.ogg", schoolCode: "Abydos", schoolName: "아비도스 고등학교", club: "아비도스 학생회", squad: "STRIKER", weapon: "AR", birthday: "5월 16일", cv: "小倉唯" },
    { name: "리오", schaleId: 20041, quote: "우리는 빛이 없는 곳에서 만날 거야.", illustrator: "Mx2J" , voice: "jp_ch0158/ch0158_title.mp3", voiceKr: "kr_ch0158/ch0158_gachaget.ogg", schoolCode: "Millennium", schoolName: "밀레니엄 사이언스 스쿨", club: "세미나", squad: "SPECIAL", weapon: "HG", birthday: "6월 6일", cv: "Lynn" },
    { name: "네루(교복)", schaleId: 10111, quote: "영 적응이 안 된단 말이야, 이거.", illustrator: "nemoga" , voice: "jp_ch0280/ch0280_title.mp3", voiceKr: "kr_ch0280/ch0280_gachaget.ogg", schoolCode: "Millennium", schoolName: "밀레니엄 사이언스 스쿨", club: "Cleaning&Clearing", squad: "STRIKER", weapon: "SMG", birthday: "8월 17일", cv: "小清水亜美" },
    { name: "아리스(무장)", schaleId: 10134, quote: "아리스, 더 많은 세상을 보고 싶습니다!", illustrator: "kokosando" , voice: "jp_ch0334/ch0334_title.mp3", voiceKr: "kr_ch0334/ch0334_gachaget.ogg", schoolCode: "Millennium", schoolName: "밀레니엄 사이언스 스쿨", club: "게임개발부", squad: "STRIKER", weapon: "AR", birthday: "3월 25일", cv: "田中美海" },
    { name: "케이", schaleId: 10135, quote: "왜, 왜 그래요……? '사람' 처음 봐요?!", illustrator: "GULIM" , voice: "jp_ch0335/ch0335_title.mp3", voiceKr: "kr_ch0335/ch0335_gachaget.ogg", schoolCode: "Millennium", schoolName: "밀레니엄 사이언스 스쿨", club: "초현상특무부", squad: "STRIKER", weapon: "RG", birthday: "3월 25일", cv: "田中美海" },
    { name: "미카(수영복)", schaleId: 10122, quote: "와-오☆ 많이 기다렸어?", illustrator: "kokosando" , voice: "jp_ch0294/ch0294_title.mp3", voiceKr: "kr_ch0294/ch0294_gachaget.ogg", schoolCode: "Trinity", schoolName: "트리니티 종합학원", club: "티파티", squad: "STRIKER", weapon: "SMG", birthday: "5월 8일", cv: "東山奈央" },
    { name: "나기사(수영복)", schaleId: 20048, quote: "마음 편히 쉬는 것도, 쉽지만은 않군요.", illustrator: "kokosando" , voice: "jp_ch0293/ch0293_title.mp3", voiceKr: "kr_ch0293/ch0293_gachaget.ogg", schoolCode: "Trinity", schoolName: "트리니티 종합학원", club: "티파티", squad: "SPECIAL", weapon: "HG", birthday: "7월 4일", cv: "早見沙織" },
  ];

  const STANDARD_3_POOL = [{"name":"아루","schaleId":10000,"quote":"후후후. 탁월한 선택이야.\n선생님.","illustrator":"DoReMi","voice":"jp_aru/aru_gachaget.mp3","voiceKr":"kr_aru/aru_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"SR","birthday":"3월 12일","cv":"近藤玲奈"},{"name":"에이미","schaleId":10001,"quote":"좀 더 효율적으로 싸울 수 있는 방법은 없을까……?","illustrator":"ポップキュン","voice":"jp_eimi/eimi_gachaget.mp3","voiceKr":"kr_eimi/eimi_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"초현상특무부","squad":"STRIKER","weapon":"SG","birthday":"5월 1일","cv":"松永あかね"},{"name":"하루나","schaleId":10002,"quote":"미식의 세계로 함께 떠나볼까요?","illustrator":"whoisshe","voice":"jp_haruna/haruna_gachaget.mp3","voiceKr":"kr_haruna/haruna_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"STRIKER","weapon":"SR","birthday":"3월 1일","cv":"田所あずさ"},{"name":"히후미","schaleId":10003,"quote":"이제부터 선생님과 함께…….\n저, 힘낼게요!","illustrator":"Hwansang","voice":"jp_hihumi/hihumi_gachaget.mp3","voiceKr":"kr_hihumi/hihumi_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"STRIKER","weapon":"AR","birthday":"11월 27일","cv":"本渡楓"},{"name":"히나","schaleId":10004,"quote":"귀찮지만 할 일은 해야겠지.\n그게 내 의무니까.","illustrator":"DoReMi","voice":"jp_hina/hina_gachaget.mp3","voiceKr":"kr_hina/hina_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"STRIKER","weapon":"MG","birthday":"2월 19일","cv":"広橋涼"},{"name":"호시노","schaleId":10005,"quote":"낮잠 시간은 한참 지났는데 말이지.\n뭐, 어쩔 수 없나.","illustrator":"9ml","voice":"jp_hoshino/hoshino_gachaget.mp3","voiceKr":"kr_hoshino/hoshino_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"STRIKER","weapon":"SG","birthday":"1월 2일","cv":"花守ゆみり"},{"name":"이오리","schaleId":10006,"quote":"교칙을 위반하는 녀석들은 용서하지 않겠어!","illustrator":"Mx2J","voice":"jp_iori/iori_gachaget.mp3","voiceKr":"kr_iori/iori_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"STRIKER","weapon":"SR","birthday":"11월 8일","cv":"佐倉綾音"},{"name":"마키","schaleId":10007,"quote":"내 안의 예술혼이 울부짖고 있어!","illustrator":"9ml","voice":"jp_maki/maki_gachaget.mp3","voiceKr":"kr_maki/maki_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"STRIKER","weapon":"MG","birthday":"8월 1일","cv":"三上枝織"},{"name":"네루","schaleId":10008,"quote":"기합 넣어라. 세게 갈 테니까!","illustrator":"Mx2J","voice":"jp_neru/neru_gachaget.mp3","voiceKr":"kr_neru/neru_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"SMG","birthday":"8월 17일","cv":"小清水亜美"},{"name":"이즈미","schaleId":10009,"quote":"세상엔, 맛있는 게 잔뜩이야-!","illustrator":"Mx2J","voice":"jp_izumi/izumi_gachaget.mp3","voiceKr":"kr_izumi/izumi_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"STRIKER","weapon":"MG","birthday":"5월 11일","cv":"久保ユリカ"},{"name":"시로코","schaleId":10010,"quote":"내 도움이 필요해?","illustrator":"Hwansang","voice":"jp_shiroko/shiroko_gachaget.mp3","voiceKr":"kr_shiroko/shiroko_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"STRIKER","weapon":"AR","birthday":"5월 16일","cv":"小倉唯"},{"name":"슌","schaleId":10011,"quote":"얌전히 기다리고 있었나요? \n착한아이네요~","illustrator":"9ml","voice":"jp_shun/shun_gachaget.mp3","voiceKr":"kr_shun/shun_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"매화원","squad":"STRIKER","weapon":"SR","birthday":"2월 5일","cv":"伊藤静"},{"name":"스미레","schaleId":10012,"quote":"오늘의 트레이닝을 시작해볼까요?","illustrator":"Fame","voice":"jp_sumire/sumire_gachaget.mp3","voiceKr":"kr_sumire/sumire_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"트레이닝부","squad":"STRIKER","weapon":"SG","birthday":"8월 20일","cv":"今井麻美"},{"name":"츠루기","schaleId":10013,"quote":"자아, 사냥의 시간이다-!","illustrator":"Mx2J","voice":"jp_tsurugi/tsurugi_gachaget.mp3","voiceKr":"kr_tsurugi/tsurugi_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"정의실현부","squad":"STRIKER","weapon":"SG","birthday":"6월 24일","cv":"小林ゆう"},{"name":"이즈나","schaleId":10014,"quote":"주군을 위해서라면!","illustrator":"はねこと","voice":"jp_izuna/izuna_gachaget.mp3","voiceKr":"kr_izuna/izuna_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"인법연구부","squad":"STRIKER","weapon":"SMG","birthday":"12월 16일","cv":"阿澄佳奈"},{"name":"아리스","schaleId":10015,"quote":"당신의 부름을, 오래도록 기다려 왔습니다.","illustrator":"DoReMi","voice":"jp_aris/aris_gachaget.mp3","voiceKr":"kr_aris/aris_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"RG","birthday":"3월 25일","cv":"田中美海"},{"name":"미도리","schaleId":10016,"quote":"이번 일러스트는 제 자신작이에요!","illustrator":"キキ","voice":"jp_midori/midori_gachaget.mp3","voiceKr":"kr_midori/midori_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"SR","birthday":"12월 8일","cv":"高田憂希"},{"name":"체리노","schaleId":10017,"quote":"가장 높은 권위와 마주할 수 있는 영광을!","illustrator":"Hwansang","voice":"jp_cherino/cherino_gachaget.mp3","voiceKr":"kr_cherino/cherino_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"붉은겨울 사무국","squad":"STRIKER","weapon":"HG","birthday":"10월 27일","cv":"矢野妃菜喜"},{"name":"유즈","schaleId":10018,"quote":"차, 차, 찾지 말아주세요…….","illustrator":"YutokaMizu","voice":"jp_yuzu/yuzu_gachaget.mp3","voiceKr":"kr_yuzu/yuzu_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"GL","birthday":"8월 12일","cv":"寺澤百花"},{"name":"아즈사","schaleId":10019,"quote":"모든 것은 헛되고 삶에 의미는 없어.\n하지만…… 믿고 싶어져. 당신의 말을.","illustrator":"NAMYO","voice":"jp_azusa/azusa_gachaget.mp3","voiceKr":"kr_azusa/azusa_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"STRIKER","weapon":"AR","birthday":"12월 26일","cv":"種田梨沙"},{"name":"코하루","schaleId":10020,"quote":"불결한 물건들은 전부 소각이야, 소각!","illustrator":"DoReMi","voice":"jp_koharu/koharu_gachaget.mp3","voiceKr":"kr_koharu/koharu_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"STRIKER","weapon":"SR","birthday":"4월 16일","cv":"赤尾ひかる"},{"name":"시로코(라이딩)","schaleId":10024,"quote":"다녀올게, 선생님. 연락 할 테니까.","illustrator":"Mx2J","voice":"jp_shirokoridingsuit/shirokoridingsuit_gachaget.mp3","voiceKr":"kr_shirokoridingsuit/shirokoridingsuit_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"STRIKER","weapon":"AR","birthday":"5월 16일","cv":"小倉唯"},{"name":"슌(어린이)","schaleId":10025,"quote":"역시 작은 몸은 편리하네요!","illustrator":"9ml","voice":"jp_ch0066/ch0066_gachaget.mp3","voiceKr":"kr_ch0066/ch0066_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"매화원","squad":"STRIKER","weapon":"SR","birthday":"2월 5일","cv":"伊藤静"},{"name":"아스나(바니걸)","schaleId":10028,"quote":"이번에도 즐겁게 놀아보자, 주인님!","illustrator":"Mx2J","voice":"jp_ch0098/ch0098_gachaget.mp3","voiceKr":"kr_ch0098/ch0098_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"AR","birthday":"3월 24일","cv":"長谷川育美"},{"name":"나츠","schaleId":10029,"quote":"쇼트케이크에 대하여 고찰해 본 적 있어? 선생님.","illustrator":"kokosando","voice":"jp_ch0155/ch0155_gachaget.mp3","voiceKr":"kr_ch0155/ch0155_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"STRIKER","weapon":"SMG","birthday":"12월 4일","cv":"長縄まりあ"},{"name":"치나츠(온천)","schaleId":10030,"quote":"오늘은 조금…… 여유로워지고 싶네요.","illustrator":"Mx2J","voice":"jp_ch0163/ch0163_gachaget.mp3","voiceKr":"kr_ch0163/ch0163_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"STRIKER","weapon":"HG","birthday":"8월 22일","cv":"香月はるか"},{"name":"미모리","schaleId":10034,"quote":"아직 부족한 몸입니다만.......\n수행의 성과를 보여드릴게요.","illustrator":"tokki","voice":"jp_mimori/mimori_gachaget.mp3","voiceKr":"kr_mimori/mimori_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"수행부","squad":"STRIKER","weapon":"HG","birthday":"3월 15일","cv":"田中理恵"},{"name":"우이","schaleId":10035,"quote":"조, 조금만 조용히 해주세요…….","illustrator":"CHILD","voice":"jp_ch0169/ch0169_gachaget.mp3","voiceKr":"kr_ch0169/ch0169_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"도서부","squad":"STRIKER","weapon":"SR","birthday":"4월 23일","cv":"後藤沙緒里"},{"name":"히나타","schaleId":10036,"quote":"뭔가 도움이 필요하신가요?","illustrator":"tonito","voice":"jp_hinata/hinata_gachaget.mp3","voiceKr":"kr_hinata/hinata_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"STRIKER","weapon":"HG","birthday":"5월 17일","cv":"日高里菜"},{"name":"마리나","schaleId":10037,"quote":"도망치는 건 조금도 도움이 되지 않아!","illustrator":"Mx2J","voice":"jp_marina/marina_gachaget.mp3","voiceKr":"kr_marina/marina_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"붉은겨울 사무국","squad":"STRIKER","weapon":"SMG","birthday":"11월 4일","cv":"平井祥恵"},{"name":"미야코","schaleId":10038,"quote":"RABBIT 1. 작전을 시작합니다.","illustrator":"YutokaMizu","voice":"jp_miyako/miyako_gachaget.mp3","voiceKr":"kr_miyako/miyako_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"STRIKER","weapon":"SMG","birthday":"1월 7일","cv":"藤田茜"},{"name":"미유","schaleId":10039,"quote":"여, 여기는 RABBIT 4. 부, 부르셨나요……?","illustrator":"YutokaMizu","voice":"jp_ch0145/ch0145_gachaget.mp3","voiceKr":"kr_ch0145/ch0145_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"STRIKER","weapon":"SR","birthday":"7월 12일","cv":"後藤邑子"},{"name":"츠쿠요","schaleId":10040,"quote":"이, 이런 커다랗기만 한 저라도……\n잔뜩 노력해서, 선생님께 도움이 되고 싶어요!","illustrator":"にぎりうさぎ","voice":"jp_ch0114/ch0114_gachaget.mp3","voiceKr":"kr_ch0114/ch0114_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"인법연구부","squad":"STRIKER","weapon":"SMG","birthday":"4월 5일","cv":"後藤彩佐"},{"name":"미사키","schaleId":10041,"quote":"그런 거대한 공허에 해답 따윈 없는 거야.\n하지만 그럼에도……","illustrator":"9ml","voice":"jp_misaki/misaki_gachaget.mp3","voiceKr":"kr_misaki/misaki_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"STRIKER","weapon":"RL","birthday":"1월 13일","cv":"土屋李央"},{"name":"아츠코","schaleId":10042,"quote":"이 길에도 꽃이 많이 피어 있으면 좋겠네.","illustrator":"9ml","voice":"jp_atsuko/atsuko_gachaget.mp3","voiceKr":"kr_atsuko/atsuko_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"STRIKER","weapon":"SMG","birthday":"1월 20일","cv":"花澤香菜"},{"name":"와카모(수영복)","schaleId":10043,"quote":"후후훗, 이 와카모, 여기에 찾아왔답니다.\n다.앙.신♡","illustrator":"NAMYO","voice":"jp_ch0175/ch0175_gachaget.mp3","voiceKr":"kr_ch0175/ch0175_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"없음","squad":"STRIKER","weapon":"SR","birthday":"4월 3일","cv":"斎藤千和"},{"name":"노노미(수영복)","schaleId":10044,"quote":"역시 여름에는, 다 함께 바다로 가야죠!","illustrator":"9ml","voice":"jp_ch0092/ch0092_gachaget.mp3","voiceKr":"kr_ch0092/ch0092_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"STRIKER","weapon":"MG","birthday":"9월 1일","cv":"三浦千幸"},{"name":"사오리","schaleId":10048,"quote":"아직도 길 위에서 헤매고 있지만,\n그래도 언젠가는.......","illustrator":"9ml","voice":"jp_saori/saori_gachaget.mp3","voiceKr":"kr_saori/saori_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"STRIKER","weapon":"AR","birthday":"9월 3일","cv":"石上静香"},{"name":"카즈사","schaleId":10049,"quote":"아, 선생님.\n이런 곳에서 다 보네.","illustrator":"Mx2J","voice":"jp_kazusa/kazusa_gachaget.mp3","voiceKr":"kr_kazusa/kazusa_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"STRIKER","weapon":"MG","birthday":"8월 5일","cv":"夏吉ゆうこ"},{"name":"코코나","schaleId":10050,"quote":"훈육지원부 '매화원'의 코코나입니다!\n아, 아닙니다! 이래도 어엿한 교관이라구요!?","illustrator":"seicoh","voice":"jp_ch0137/ch0137_gachaget.mp3","voiceKr":"kr_ch0137/ch0137_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"매화원","squad":"STRIKER","weapon":"AR","birthday":"6월 1일","cv":"五十嵐裕美"},{"name":"우타하(응원단)","schaleId":10051,"quote":"불타는 열정을 담아서!","illustrator":"Paruru","voice":"jp_ch0182/ch0182_gachaget.mp3","voiceKr":"kr_ch0182/ch0182_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"엔지니어부","squad":"STRIKER","weapon":"SMG","birthday":"11월 13일","cv":"青地希望"},{"name":"노아","schaleId":10052,"quote":"합리와 이성의 세계로,\n저와 함께 떠나보시겠어요?","illustrator":"DoReMi","voice":"jp_ch0095/ch0095_gachaget.mp3","voiceKr":"kr_ch0095/ch0095_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"HG","birthday":"4월 13일","cv":"鈴代紗弓"},{"name":"시구레","schaleId":10055,"quote":"혹시 몸을 데울만한 게 필요해?\n후훗…… 말만 하라고.","illustrator":"ミミトケ","voice":"jp_shigure/shigure_gachaget.mp3","voiceKr":"kr_shigure/shigure_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"227호 특별반","squad":"STRIKER","weapon":"GL","birthday":"1월 22일","cv":"河瀬茉希"},{"name":"세리나(크리스마스)","schaleId":10056,"quote":"구호기사단이 크리스마스의 행복을 전하러 왔습니다!\n멋진 크리스마스 되세요!","illustrator":"CHILD","voice":"jp_ch0194/ch0194_gachaget.mp3","voiceKr":"kr_ch0194/ch0194_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"구호기사단","squad":"STRIKER","weapon":"AR","birthday":"1월 6일","cv":"涼本あきほ"},{"name":"미네","schaleId":10058,"quote":"구호기사단 단장 아오모리 미네라고 합니다.\n구호가 필요한 분은 어디 계신가요?","illustrator":"ni02","voice":"jp_ch0152/ch0152_gachaget.mp3","voiceKr":"kr_ch0152/ch0152_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"구호기사단","squad":"STRIKER","weapon":"SG","birthday":"11월 23일","cv":"堀江由衣"},{"name":"메구","schaleId":10060,"quote":"장애물이라고? 전부 나한테 맡기시라!","illustrator":"NAMYO","voice":"jp_ch0088/ch0088_gachaget.mp3","voiceKr":"kr_ch0088/ch0088_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"온천개발부","squad":"STRIKER","weapon":"FT","birthday":"4월 25일","cv":"愛原ありさ"},{"name":"사쿠라코","schaleId":10061,"quote":"당신의 일거수일투족…….\n늘, 지켜보고 있습니다.","illustrator":"Mx2J","voice":"jp_sakurako/sakurako_gachaget.mp3","voiceKr":"kr_sakurako/sakurako_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"STRIKER","weapon":"AR","birthday":"10월 4일","cv":"加隈亜衣"},{"name":"코유키","schaleId":10063,"quote":"생각대로 되지 않을 때,\n비로소 인생은 재미있는 법.","illustrator":"MISOM150","voice":"jp_ch0198/ch0198_gachaget.mp3","voiceKr":"kr_ch0198/ch0198_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"MG","birthday":"2월 14일","cv":"乾夏寧"},{"name":"카요코(새해)","schaleId":10064,"quote":"올 해는 부디,\n좋은 울림이 가득하기를.","illustrator":"DoReMi","voice":"jp_ch0086/ch0086_gachaget.mp3","voiceKr":"kr_ch0086/ch0086_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"HG","birthday":"3월 17일","cv":"藤井ゆきよ"},{"name":"카호","schaleId":10065,"quote":"제가 알고 있는 백귀야행의 멋진 모습들을,\n선생님께도 알려 드리겠습니다.","illustrator":"7peach","voice":"jp_ch0107/ch0107_gachaget.mp3","voiceKr":"kr_ch0107/ch0107_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"음양부","squad":"STRIKER","weapon":"AR","birthday":"10월 9일","cv":"松井恵理子 "},{"name":"아리스(메이드)","schaleId":10066,"quote":"뽜밤뽜밤─!\n아리스는 메이드 용사로 전직했습니다!","illustrator":"DoReMi","voice":"jp_ch0200/ch0200_gachaget.mp3","voiceKr":"kr_ch0200/ch0200_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"RG","birthday":"3월 25일","cv":"田中美海"},{"name":"토키(바니걸)","schaleId":10067,"quote":"작전수행준비, 완료. 언제든 갈 수 있습니다.\n 이 복장……? 뭔가 문제라도?","illustrator":"DoReMi","voice":"jp_ch0211/ch0211_gachaget.mp3","voiceKr":"kr_ch0211/ch0211_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"AR","birthday":"8월 16일","cv":"石川由依"},{"name":"레이사","schaleId":10068,"quote":"에이스, 히어로, 심판자, 기사, 스타.\n그리고……. 우자와, 레이사.","illustrator":"kokosando","voice":"jp_ch0167/ch0167_gachaget.mp3","voiceKr":"kr_ch0167/ch0167_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"트리니티 자경단","squad":"STRIKER","weapon":"SG","birthday":"5월 31일","cv":"根本京里"},{"name":"루미","schaleId":10069,"quote":"혹시 배고픈 사람, 있어?","illustrator":"カンザリン","voice":"jp_ch0135/ch0135_gachaget.mp3","voiceKr":"kr_ch0135/ch0135_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"현무상회","squad":"STRIKER","weapon":"SMG","birthday":"3월 5일","cv":"青山吉能"},{"name":"미나","schaleId":10070,"quote":"불똥은 혼자서 뒤집어써야지.\n엮여서 좋을 건 없으니까.","illustrator":"MISOM150","voice":"jp_ch0138/ch0138_gachaget.mp3","voiceKr":"kr_ch0138/ch0138_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"현룡문","squad":"STRIKER","weapon":"HG","birthday":"9월 9일","cv":"佐藤利奈"},{"name":"미야코(수영복)","schaleId":10071,"quote":"여기는 RABBIT 1.\n방금 막 바다에 도착했습니다.","illustrator":"7peach","voice":"jp_ch0215/ch0215_gachaget.mp3","voiceKr":"kr_ch0215/ch0215_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"STRIKER","weapon":"SMG","birthday":"1월 7일","cv":"藤田茜"},{"name":"사키(수영복)","schaleId":10072,"quote":"여기는 RABBIT 2.\n현 시간부로 잠입 작전을 개시한다.","illustrator":"YutokaMizu","voice":"jp_ch0217/ch0217_gachaget.mp3","voiceKr":"kr_ch0217/ch0217_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"STRIKER","weapon":"MG","birthday":"4월 9일","cv":"友永朱音"},{"name":"메루","schaleId":10075,"quote":"일어나……\n그림…… 그려야지……","illustrator":"ぶくろて","voice":"jp_ch0124/ch0124_gachaget.mp3","voiceKr":"kr_ch0124/ch0124_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"지식해방전선","squad":"STRIKER","weapon":"HG","birthday":"12월 21일","cv":"新井里美"},{"name":"코토리(응원단)","schaleId":10076,"quote":"장소가 바뀌어도 지식의 효용은 바뀌지 않아요!","illustrator":"MISOM150","voice":"jp_ch0185/ch0185_gachaget.mp3","voiceKr":"kr_ch0185/ch0185_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"엔지니어부","squad":"STRIKER","weapon":"MG","birthday":"12월 31일","cv":"篠原なるみ"},{"name":"이치카","schaleId":10077,"quote":"어라? 약속 시간 아직 멀었죠? 기다리셨슴까?","illustrator":"7peach","voice":"jp_ch0071/ch0071_gachaget.mp3","voiceKr":"kr_ch0071/ch0071_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"정의실현부","squad":"STRIKER","weapon":"AR","birthday":"11월 11일","cv":"鷲見友美ジェナ"},{"name":"카스미","schaleId":10078,"quote":"내가 온천 개발의 정의에 대해 말해줬던가?","illustrator":"Mx2J","voice":"jp_ch0089/ch0089_gachaget.mp3","voiceKr":"kr_ch0089/ch0089_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"온천개발부","squad":"STRIKER","weapon":"HG","birthday":"5월 24일","cv":"上坂すみれ "},{"name":"유카리","schaleId":10081,"quote":"저 유카리! 쾌진격의 시간이어요!","illustrator":"Mx2J","voice":"jp_ch0161/ch0161_gachaget.mp3","voiceKr":"kr_ch0161/ch0161_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"6월 16일","cv":"村上まなつ"},{"name":"렌게","schaleId":10082,"quote":"나의 청춘 이야기는 스승님을 만난 지금부터 시작이야!\n응, 그런 걸로 해두자고!","illustrator":"Mx2J","voice":"jp_ch0224/ch0224_gachaget.mp3","voiceKr":"kr_ch0224/ch0224_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"7월 23일","cv":"小市眞琴"},{"name":"키쿄","schaleId":10083,"quote":"나와 함께 하고자 하는 당신의 판단.\n그것이 틀림없었다는 걸 보여줄게.","illustrator":"Mx2J","voice":"jp_ch0225/ch0225_gachaget.mp3","voiceKr":"kr_ch0225/ch0225_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"8월 8일","cv":"小松未可子"},{"name":"코타마(캠핑)","schaleId":10084,"quote":"선생님의 발소리가 가까워져 오는 것을 기다리고 있었습니다.","illustrator":"kokosando","voice":"jp_ch0232/ch0232_gachaget.mp3","voiceKr":"kr_ch0232/ch0232_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"STRIKER","weapon":"HG","birthday":"1월 5일","cv":"高川みな"},{"name":"하레(캠핑)","schaleId":10085,"quote":"아무리 날씨가 추워도 미적지근한 요괴 MAX는 용납할 수 없지.","illustrator":"9ml","voice":"jp_ch0233/ch0233_gachaget.mp3","voiceKr":"kr_ch0233/ch0233_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"STRIKER","weapon":"AR","birthday":"4월 19일","cv":"貝原怜奈"},{"name":"카요코(드레스)","schaleId":10088,"quote":"걱정은 되지만……\n괜찮아. 다 잘될 거야.","illustrator":"DoReMi","voice":"jp_ch0239/ch0239_gachaget.mp3","voiceKr":"kr_ch0239/ch0239_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"HG","birthday":"3월 17일","cv":"藤井ゆきよ"},{"name":"아루(드레스)","schaleId":10089,"quote":"드디어 이 날이 왔네.\n뭐, 지켜보고 있으라고.","illustrator":"DoReMi","voice":"jp_ch0240/ch0240_gachaget.mp3","voiceKr":"kr_ch0240/ch0240_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"SR","birthday":"3월 12일","cv":"近藤玲奈"},{"name":"우미카","schaleId":10090,"quote":"축제가 열린다는 소식을 듣고 찾아왔는데요!\n어…… 아닌가요?","illustrator":"eno","voice":"jp_ch0110/ch0110_gachaget.mp3","voiceKr":"kr_ch0110/ch0110_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"마츠리운영관리부","squad":"STRIKER","weapon":"AR","birthday":"7월 1일","cv":"新田ひより"},{"name":"키라라","schaleId":10093,"quote":"오늘은 또 무슨 두근두근한 일이 생기려나?","illustrator":"Mx2J","voice":"jp_kirara/kirara_gachaget.mp3","voiceKr":"kr_kirara/kirara_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"반짝반짝부","squad":"STRIKER","weapon":"AR","birthday":"2월 24일","cv":"山下七海"},{"name":"모모이(메이드)","schaleId":10094,"quote":"최고의 메이드, 여기에 등장! 그러니까 우선 게임부터 하자, 선생님!","illustrator":"kokosando","voice":"jp_ch0201/ch0201_gachaget.mp3","voiceKr":"kr_ch0201/ch0201_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"AR","birthday":"12월 8일","cv":"徳井青空"},{"name":"미도리(메이드)","schaleId":10095,"quote":"해야 한다면, 완벽한 메이드가 되겠어요. 지켜봐 주세요, 주인님.","illustrator":"kokosando","voice":"jp_ch0202/ch0202_gachaget.mp3","voiceKr":"kr_ch0202/ch0202_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"SR","birthday":"12월 8일","cv":"高田憂希"},{"name":"칸나(수영복)","schaleId":10096,"quote":"긴급상황엔 신속히 호출하도록. 즉시 출동하겠다.","illustrator":"kokosando","voice":"jp_ch0260/ch0260_gachaget.mp3","voiceKr":"kr_ch0260/ch0260_gachaget.ogg","schoolCode":"Valkyrie","schoolName":"발키리 경찰학교","club":"공안국","squad":"STRIKER","weapon":"HG","birthday":"9월 7일","cv":"松岡美里"},{"name":"모에(수영복)","schaleId":10097,"quote":"여기는 RABBIT 3.\n그래서, 미사일은 언제 쏠 수 있는 거야?","illustrator":"Mx2J","voice":"jp_ch0216/ch0216_gachaget.mp3","voiceKr":"kr_ch0216/ch0216_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"STRIKER","weapon":"HG","birthday":"9월 13일","cv":"井澤詩織"},{"name":"마리나(치파오)","schaleId":10103,"quote":"어…… 괘, 괜찮은가? 이런 차림이라도?","illustrator":"Mx2J","voice":"jp_ch0270/ch0270_gachaget.mp3","voiceKr":"kr_ch0270/ch0270_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"붉은겨울 사무국","squad":"STRIKER","weapon":"SMG","birthday":"11월 4일","cv":"平井祥恵"},{"name":"레이죠","schaleId":10104,"quote":"혹시, 쿵후나 무술에 관심이 있으신가요?","illustrator":"MISOM150","voice":"jp_reizyo/reizyo_gachaget.mp3","voiceKr":"kr_reizyo/reizyo_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"현무상회","squad":"STRIKER","weapon":"AR","birthday":"3월 3일","cv":"菅沼千紗"},{"name":"치아키","schaleId":10107,"quote":"여기를 보세요! 하나, 둘!","illustrator":"dydldidl","voice":"jp_ch0238/ch0238_gachaget.mp3","voiceKr":"kr_ch0238/ch0238_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"판데모니움 소사이어티","squad":"STRIKER","weapon":"AR","birthday":"9월 22일","cv":"菅野真衣"},{"name":"유우카(파자마)","schaleId":10108,"quote":"우수한 회계는 숙면 준비도 완벽한 법!","illustrator":"Paruru","voice":"jp_ch0284/ch0284_gachaget.mp3","voiceKr":"kr_ch0284/ch0284_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"SMG","birthday":"3월 14일","cv":"春花らん"},{"name":"노아(파자마)","schaleId":10109,"quote":"어둠은 그 어떤 색과도 닮지 않았네요…","illustrator":"dydldidl","voice":"jp_ch0285/ch0285_gachaget.mp3","voiceKr":"kr_ch0285/ch0285_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"HG","birthday":"4월 13일","cv":"鈴代紗弓"},{"name":"세나(사복)","schaleId":10113,"quote":"비번일이 되었기에, 이에 보고드립니다.","illustrator":"イコモチ","voice":"jp_ch0082/ch0082_gachaget.mp3","voiceKr":"kr_ch0082/ch0082_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"응급의학부","squad":"STRIKER","weapon":"GL","birthday":"4월 7일","cv":"大西沙織"},{"name":"주리(아르바이트)","schaleId":10114,"quote":"아르바이트, 시작했답니다!","illustrator":"koo3473","voice":"jp_ch0286/ch0286_gachaget.mp3","voiceKr":"kr_ch0286/ch0286_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"급양부","squad":"STRIKER","weapon":"SG","birthday":"10월 20일","cv":"田辺留依"},{"name":"레이","schaleId":10115,"quote":"훈련을 시합처럼, 시합을 훈련처럼!","illustrator":"MISOM150","voice":"jp_ch0245/ch0245_gachaget.mp3","voiceKr":"kr_ch0245/ch0245_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"트레이닝부","squad":"STRIKER","weapon":"RL","birthday":"8월 9일","cv":"稲垣好"},{"name":"사오리(드레스)","schaleId":10116,"quote":"무, 문제없다. 업무를 위해서라면……","illustrator":"Mx2J","voice":"jp_ch0259/ch0259_gachaget.mp3","voiceKr":"kr_ch0259/ch0259_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"STRIKER","weapon":"AR","birthday":"9월 3일","cv":"石上静香"},{"name":"나구사","schaleId":10119,"quote":"백 가지 꽃이 함께 만발하는 그 순간을 기다리며","illustrator":"Mx2J","voice":"jp_ch0222/ch0222_gachaget.mp3","voiceKr":"kr_ch0222/ch0222_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"12월 7일","cv":"佐倉薫"},{"name":"나츠(밴드)","schaleId":10120,"quote":"아아…… 함께 떠나겠나? '록'의 길로.","illustrator":"Mx2J","voice":"jp_ch0221/ch0221_gachaget.mp3","voiceKr":"kr_ch0221/ch0221_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"STRIKER","weapon":"SMG","birthday":"12월 4일","cv":"長縄まりあ"},{"name":"유카리(수영복)","schaleId":10121,"quote":"바다에서도 퍼어~펙투한 소녀를 보여 드리겠사와요!","illustrator":"GULIM","voice":"jp_ch0301/ch0301_gachaget.mp3","voiceKr":"kr_ch0301/ch0301_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"6월 16일","cv":"村上まなつ"},{"name":"에리","schaleId":10125,"quote":"뉴후후, 제 마법이 필요하신 건가요?","illustrator":"GULIM","voice":"jp_ch0304/ch0304_gachaget.mp3","voiceKr":"kr_ch0304/ch0304_gachaget.ogg","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"오컬연 (4동 404호)","squad":"STRIKER","weapon":"SR","birthday":"10월 31일","cv":"今泉りおな"},{"name":"카노에","schaleId":10126,"quote":"지켜보고 있었어…… 전생에서부터…….","illustrator":"GULIM","voice":"jp_ch0306/ch0306_gachaget.mp3","voiceKr":"kr_ch0306/ch0306_gachaget.ogg","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"오컬연 (4동 404호)","squad":"STRIKER","weapon":"SG","birthday":"11월 2일","cv":"氷青"},{"name":"미요","schaleId":10127,"quote":"저도…… 로맨스 소설의 작가가 될 수 있을까요?","illustrator":"Paruru","voice":"jp_ch0317/ch0317_gachaget.mp3","voiceKr":"kr_ch0317/ch0317_gachaget.ogg","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"특수교역부 (5동 402호)","squad":"STRIKER","weapon":"SR","birthday":"8월 24일","cv":"花岩香奈"},{"name":"후유","schaleId":10128,"quote":"원하는 물건이 있으신가요?","illustrator":"Paruru","voice":"jp_ch0318/ch0318_gachaget.mp3","voiceKr":"kr_ch0318/ch0318_gachaget.ogg","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"특수교역부 (5동 402호)","squad":"STRIKER","weapon":"HG","birthday":"9월 5일","cv":"十二稜子"},{"name":"스바루","schaleId":10130,"quote":"아리우스에 오신 것을 환영합니다.","illustrator":"nemoga","voice":"jp_ch0309/ch0309_gachaget.mp3","voiceKr":"kr_ch0309/ch0309_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"니코메디아 트룹","squad":"STRIKER","weapon":"AR","birthday":"3월 9일","cv":"天海由梨奈"},{"name":"타카네","schaleId":10131,"quote":"평안하신지요. 추천해 드릴 작품이 있는데, 어떠실까요?","illustrator":"CHILD","voice":"jp_ch0229/ch0229_gachaget.mp3","voiceKr":"kr_ch0229/ch0229_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"출판부","squad":"STRIKER","weapon":"HG","birthday":"6월 18일","cv":"春海百乃"},{"name":"츠쿠요(드레스)","schaleId":10132,"quote":"저, 정말로 제게\n모델의 재능이 있다고요……?","illustrator":"Jehyun","voice":"jp_ch0297/ch0297_gachaget.mp3","voiceKr":"kr_ch0297/ch0297_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"인법연구부","squad":"STRIKER","weapon":"SMG","birthday":"4월 5일","cv":"後藤彩佐"},{"name":"에이미(무장)","schaleId":10136,"quote":"이즈미모토 에이미, 현장으로부터 보고.","illustrator":"ramuri","voice":"jp_ch0337/ch0337_gachaget.mp3","voiceKr":"kr_ch0337/ch0337_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"초현상특무부","squad":"STRIKER","weapon":"SR","birthday":"5월 1일","cv":"松永あかね"},{"name":"코노카","schaleId":10137,"quote":"아, 저 부르신 검까? 진짜로?","illustrator":"dydldidl","voice":"jp_ch0264/ch0264_gachaget.mp3","voiceKr":"kr_ch0264/ch0264_gachaget.ogg","schoolCode":"Valkyrie","schoolName":"발키리 경찰학교","club":"공안국","squad":"STRIKER","weapon":"SG","birthday":"8월 19일","cv":"千本木彩花"},{"name":"레나","schaleId":10138,"quote":"키보토스 최고의 패션 디자이너가 될 테니까!","illustrator":"GULIM","voice":"jp_ch0305/ch0305_gachaget.mp3","voiceKr":"kr_ch0305/ch0305_gachaget.ogg","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"오컬연 (4동 404호)","squad":"STRIKER","weapon":"HG","birthday":"9월 21일","cv":"梅澤めぐ"},{"name":"하루카(드레스)","schaleId":10141,"quote":"자, 잘 어울린다고요……? 정말요……?","illustrator":"DoReMi","voice":"jp_ch0247/ch0247_gachaget.mp3","voiceKr":"kr_ch0247/ch0247_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"SG","birthday":"5월 13일","cv":"石飛恵里花"},{"name":"나구사(수영복)","schaleId":10142,"quote":"봉인 해제된 오른손의 힘을 보여줄게.","illustrator":"Jehyun","voice":"jp_ch0303/ch0303_gachaget.mp3","voiceKr":"kr_ch0303/ch0303_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"12월 7일","cv":"佐倉薫 "},{"name":"슌(수영복)","schaleId":10143,"quote":"무슨 일이 있으면, 꼭 저에게 말해 주세요?","illustrator":"Yadoru","voice":"jp_ch0355/ch0355_gachaget.mp3","voiceKr":"kr_ch0355/ch0355_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"매화원","squad":"STRIKER","weapon":"SR","birthday":"2월 5일","cv":"伊藤静"},{"name":"슈에링(수영복)","schaleId":10144,"quote":"","illustrator":"Yadoru","voice":"jp_ch0355/np0288_exweapon_get.mp3","voiceKr":"","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"매화원","squad":"STRIKER","weapon":"SR","birthday":"2월 5일","cv":"伊藤静"},{"name":"키사키(수영복)","schaleId":10145,"quote":"여름 더위에는, 아무래도 약한 편이어서 말이지.","illustrator":"GINGGU","voice":"jp_ch0356/ch0356_gachaget.mp3","voiceKr":"kr_ch0356/ch0356_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"현룡문","squad":"STRIKER","weapon":"SMG","birthday":"2월 19일","cv":"相坂優歌"},{"name":"코코로","schaleId":10149,"quote":"수면 아래는…… 제게 맡겨주세요.","illustrator":"Yadoru","voice":"jp_ch0368/ch0368_gachaget.mp3","voiceKr":"kr_ch0368/ch0368_gachaget.ogg","schoolCode":"Odyssey","schoolName":"오디세이아 해양학원","club":"다이빙부","squad":"STRIKER","weapon":"AR","birthday":"6월 11일","cv":"百瀬紗菜"},{"name":"코토네","schaleId":10150,"quote":"내 눈이 좀 나쁜 편이라……\n얼굴은 천천히 익혀 나갈게.","illustrator":"ramuri","voice":"jp_ch0369/ch0369_gachaget.mp3","voiceKr":"kr_ch0369/ch0369_gachaget.ogg","schoolCode":"Odyssey","schoolName":"오디세이아 해양학원","club":"다이빙부","squad":"STRIKER","weapon":"AR","birthday":"10월 16일","cv":"天音ゆかり"},{"name":"안나","schaleId":10151,"quote":"역시, 이 천재가 필요하신거지요?","illustrator":"ramuri","voice":"jp_ch0320/ch0320_gachaget.mp3","voiceKr":"","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"183호 특별반","squad":"STRIKER","weapon":"HG","birthday":"3월 10일","cv":"高森奈津美"},{"name":"츠무기","schaleId":10152,"quote":"잠자는 숲속의 공주, 시이나 츠무기의 등장입니다.","illustrator":"Paruru","voice":"jp_ch0252/ch0252_gachaget.mp3","voiceKr":"","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"오컬연 (4동 404호)","squad":"STRIKER","weapon":"SMG","birthday":"3월 11일","cv":"高田紗希衣"},{"name":"마나미","schaleId":10154,"quote":"이 순간 또한 감각의 예술.\n기념품을 지정해야겠군요.","illustrator":"GULIM","voice":"jp_ch0339/ch0339_gachaget.mp3","voiceKr":"","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"예술 평의회","squad":"STRIKER","weapon":"SMG","birthday":"6월 19일","cv":"内田真礼"},{"name":"시미코(매지컬)","schaleId":10155,"quote":"악의 기사단이여, 때가 되었노라!","illustrator":"GumShrew","voice":"jp_ch0327/ch0327_gachaget.mp3","voiceKr":"","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"도서부","squad":"STRIKER","weapon":"AR","birthday":"11월 30일","cv":"富田美憂"},{"name":"히비키","schaleId":20000,"quote":"개조가 필요한 물건이라도 있어?","illustrator":"ミミトケ","voice":"jp_hibiki/hibiki_gachaget.mp3","voiceKr":"kr_hibiki/hibiki_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"엔지니어부","squad":"SPECIAL","weapon":"MT","birthday":"4월 2일","cv":"名塚佳織"},{"name":"카린","schaleId":20001,"quote":"주인님의 뜻대로.","illustrator":"Mx2J","voice":"jp_karin/karin_gachaget.mp3","voiceKr":"kr_karin/karin_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"SPECIAL","weapon":"SR","birthday":"2월 2일","cv":"沼倉愛美"},{"name":"사야","schaleId":20002,"quote":"실험이라면 나님에게 맡겨달라고!","illustrator":"whoisshe","voice":"jp_saya/saya_gachaget.mp3","voiceKr":"kr_saya/saya_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"연단방","squad":"SPECIAL","weapon":"HG","birthday":"1월 3일","cv":"田村ゆかり"},{"name":"마시로","schaleId":20003,"quote":"정의가 필요한 곳은 어디입니까?","illustrator":"ポップキュン","voice":"jp_mashiro/mashiro_gachaget.mp3","voiceKr":"kr_mashiro/mashiro_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"정의실현부","squad":"SPECIAL","weapon":"SR","birthday":"6월 5일","cv":"鬼頭明里"},{"name":"히후미(수영복)","schaleId":20005,"quote":"아하하…… 조금 평범한 수영복이라 부끄럽네요.","illustrator":"YutokaMizu","voice":"jp_ch0058/ch0058_gachaget.mp3","voiceKr":"kr_ch0058/ch0058_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"SPECIAL","weapon":"AR","birthday":"11월 27일","cv":"本渡楓"},{"name":"사야(사복)","schaleId":20006,"quote":"천재에게도 휴식은 필요한 법이라구. 후-후-후.","illustrator":"whoisshe","voice":"jp_sayacasual/sayacasual_gachaget.mp3","voiceKr":"kr_sayacasual/sayacasual_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"연단방","squad":"SPECIAL","weapon":"HG","birthday":"1월 3일","cv":"田村ゆかり"},{"name":"아코","schaleId":20008,"quote":"제가 나선 이상, 실수는 용납하지 않겠어요.","illustrator":"DoReMi","voice":"jp_ako/ako_gachaget.mp3","voiceKr":"kr_ako/ako_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"SPECIAL","weapon":"HG","birthday":"12월 22일","cv":"高野麻里佳"},{"name":"체리노(온천)","schaleId":20009,"quote":"<숙청군 1호>의 위용 앞에 무릎을 꿇어라!","illustrator":"kokosando","voice":"jp_ch0164/ch0164_gachaget.mp3","voiceKr":"kr_ch0164/ch0164_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"붉은겨울 사무국","squad":"SPECIAL","weapon":"HG","birthday":"10월 27일","cv":"矢野妃菜喜"},{"name":"노도카(온천)","schaleId":20010,"quote":"성심을 다해 손님 여러분을 모시겠습니다!","illustrator":"9ml","voice":"jp_ch0165/ch0165_gachaget.mp3","voiceKr":"kr_ch0165/ch0165_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"227호 특별반","squad":"SPECIAL","weapon":"SMG","birthday":"2월 20일","cv":"佐藤聡美"},{"name":"세리카(새해)","schaleId":20011,"quote":"뭐, 선생님을 위해서라면 기도 정도는 해줄게.","illustrator":"YutokaMizu","voice":"jp_serikanewyear/serikanewyear_gachaget.mp3","voiceKr":"kr_serikanewyear/serikanewyear_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"SPECIAL","weapon":"AR","birthday":"6월 25일","cv":"大橋彩香"},{"name":"세나","schaleId":20012,"quote":"시체……아니, 부상자는 어디에 있습니까?","illustrator":"イコモチ","voice":"jp_ch0081/ch0081_gachaget.mp3","voiceKr":"kr_ch0081/ch0081_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"응급의학부","squad":"SPECIAL","weapon":"GL","birthday":"4월 7일","cv":"大西沙織"},{"name":"치히로","schaleId":20013,"quote":"새로운 보안 취약점이 발견된 모양이네.","illustrator":"ni02","voice":"jp_ch0160/ch0160_gachaget.mp3","voiceKr":"kr_ch0160/ch0160_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"SPECIAL","weapon":"AR","birthday":"4월 26일","cv":"山村響"},{"name":"사키","schaleId":20014,"quote":"콜 사인 RABBIT 2. 감도 양호.","illustrator":"YutokaMizu","voice":"jp_ch0144/ch0144_gachaget.mp3","voiceKr":"kr_ch0144/ch0144_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"SPECIAL","weapon":"MG","birthday":"4월 9일","cv":"友永朱音"},{"name":"카에데","schaleId":20015,"quote":"멋진 레이디가 되기 위해!\n선생님! 오늘도 출동이야!","illustrator":"kokosando","voice":"jp_kaede/kaede_gachaget.mp3","voiceKr":"kr_kaede/kaede_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"수행부","squad":"SPECIAL","weapon":"HG","birthday":"7월 9일","cv":"加藤英美里"},{"name":"이로하","schaleId":20016,"quote":"제가 필요하신 거죠?\n이것 참, 어쩔 수 없네요.","illustrator":"DoReMi","voice":"jp_ch0156/ch0156_gachaget.mp3","voiceKr":"kr_ch0156/ch0156_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"판데모니움 소사이어티","squad":"SPECIAL","weapon":"HG","birthday":"11월 16일","cv":"福圓美里"},{"name":"히요리","schaleId":20017,"quote":"오, 오늘은 운이 좋았네요.\n헤헤…….","illustrator":"9ml","voice":"jp_hiyori/hiyori_gachaget.mp3","voiceKr":"kr_hiyori/hiyori_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"SPECIAL","weapon":"SR","birthday":"1월 8일","cv":"中原麻衣"},{"name":"모에","schaleId":20018,"quote":"여기는 RABBIT 3. 다음 폭격 장소는 어디야?","illustrator":"Mx2J","voice":"jp_moe/moe_gachaget.mp3","voiceKr":"kr_moe/moe_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"RABBIT 소대","squad":"SPECIAL","weapon":"HG","birthday":"9월 13일","cv":"井澤詩織"},{"name":"아카네(바니걸)","schaleId":20019,"quote":"주인님의 메이드……\n아니, 지금은 주인님의\n토끼라고 해야 할까요?","illustrator":"Mx2J","voice":"jp_ch0099/ch0099_gachaget.mp3","voiceKr":"kr_ch0099/ch0099_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"SPECIAL","weapon":"HG","birthday":"4월 1일","cv":"原由実"},{"name":"히마리","schaleId":20020,"quote":"후훗, 이건 밀레니엄의 초천재병약미소녀해커가\n활약할 차례인 거네요?","illustrator":"MISOM150","voice":"jp_ch0159/ch0159_gachaget.mp3","voiceKr":"kr_ch0159/ch0159_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"초현상특무부","squad":"SPECIAL","weapon":"HG","birthday":"12월 10일","cv":"ゆかな"},{"name":"하나에(크리스마스)","schaleId":20021,"quote":"메리 크리스마스~!\n이번에는 산타 할아버지 대신 구호의 천사가 찾아왔어요!","illustrator":"kokosando","voice":"jp_ch0195/ch0195_gachaget.mp3","voiceKr":"kr_ch0195/ch0195_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"구호기사단","squad":"SPECIAL","weapon":"AR","birthday":"5월 12일","cv":"優木かな"},{"name":"칸나","schaleId":20023,"quote":"시민을 위해 성실히 봉사하겠습니다.","illustrator":"kokosando","voice":"jp_ch0170/ch0170_gachaget.mp3","voiceKr":"kr_ch0170/ch0170_gachaget.ogg","schoolCode":"Valkyrie","schoolName":"발키리 경찰학교","club":"공안국","squad":"SPECIAL","weapon":"HG","birthday":"9월 7일","cv":"松岡美里"},{"name":"하루카(새해)","schaleId":20025,"quote":"올 한 해도……\n죽을 만큼 열심히 하겠습니다!!","illustrator":"DoReMi","voice":"jp_ch0087/ch0087_gachaget.mp3","voiceKr":"kr_ch0087/ch0087_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"SPECIAL","weapon":"SG","birthday":"5월 13일","cv":"石飛恵里花"},{"name":"미노리","schaleId":20026,"quote":"키보토스의 모든 푸딩은\n투쟁하는 학생들을 위한 것이다!","illustrator":"7peach","voice":"jp_ch0214/ch0214_gachaget.mp3","voiceKr":"kr_ch0214/ch0214_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"용역부","squad":"SPECIAL","weapon":"AR","birthday":"7월 14일","cv":"菊池紗矢香"},{"name":"시로코(수영복)","schaleId":20027,"quote":"들뜨지 않았어.\n해야 하는 일을 할 뿐.","illustrator":"Mx2J","voice":"jp_ch0188/ch0188_gachaget.mp3","voiceKr":"kr_ch0188/ch0188_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"SPECIAL","weapon":"AR","birthday":"5월 16일","cv":"小倉唯"},{"name":"미모리(수영복)","schaleId":20029,"quote":"이대로, 이 시간이 끝나지 않을 수 있다면……","illustrator":"tokki","voice":"jp_ch0183/ch0183_gachaget.mp3","voiceKr":"kr_ch0183/ch0183_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"수행부","squad":"SPECIAL","weapon":"HG","birthday":"3월 15일","cv":"田中理恵"},{"name":"하루나(체육복)","schaleId":20030,"quote":"몸을 움직이는 만큼, 식욕이 돌겠죠.\n함께 떠나시겠어요?","illustrator":"whoisshe","voice":"jp_ch0193/ch0193_gachaget.mp3","voiceKr":"kr_ch0193/ch0193_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"SPECIAL","weapon":"SR","birthday":"3월 1일","cv":"田所あずさ"},{"name":"시구레(온천)","schaleId":20031,"quote":"따듯한 물로 피부를 적셨으니, 이제는 몸속을 적셔줄 차례네.","illustrator":"ミミトケ","voice":"jp_ch0123/ch0123_gachaget.mp3","voiceKr":"kr_ch0123/ch0123_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"227호 특별반","squad":"SPECIAL","weapon":"GL","birthday":"1월 22일","cv":"河瀬茉希"},{"name":"에이미(수영복)","schaleId":20032,"quote":"바다에서는 수영복을 입어야지.","illustrator":"ポップキュン","voice":"jp_ch0219/ch0219_gachaget.mp3","voiceKr":"kr_ch0219/ch0219_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"초현상특무부","squad":"SPECIAL","weapon":"SG","birthday":"5월 1일","cv":"松永あかね"},{"name":"아카리(새해)","schaleId":20034,"quote":"새해에는 무엇부터 먹어 볼지를 결정해야겠죠.\n얼마나 먹을지도요.","illustrator":"9ml","voice":"jp_ch0196/ch0196_gachaget.mp3","voiceKr":"kr_ch0196/ch0196_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"SPECIAL","weapon":"AR","birthday":"12월 9일","cv":"森嶋優花"},{"name":"츠바키(가이드)","schaleId":20035,"quote":"모두…… 이쪽이야……\n나란히, 나란히……","illustrator":"Mx2J","voice":"jp_ch0255/ch0255_gachaget.mp3","voiceKr":"kr_ch0255/ch0255_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"수행부","squad":"SPECIAL","weapon":"SMG","birthday":"2월 3일","cv":"白砂沙帆"},{"name":"세리카(수영복)","schaleId":20036,"quote":"반드시 즐기고야 말 테니까! 최고의 휴가!!","illustrator":"Mx2J","voice":"jp_ch0189/ch0189_gachaget.mp3","voiceKr":"kr_ch0189/ch0189_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"SPECIAL","weapon":"AR","birthday":"6월 25일","cv":"大橋彩香"},{"name":"후부키(수영복)","schaleId":20037,"quote":"귀찮아…… 꼭 내가 가야 해?","illustrator":"nemoga","voice":"jp_ch0261/ch0261_gachaget.mp3","voiceKr":"kr_ch0261/ch0261_gachaget.ogg","schoolCode":"Valkyrie","schoolName":"발키리 경찰학교","club":"생활안전국","squad":"SPECIAL","weapon":"SR","birthday":"10월 21일","cv":"平山笑美"},{"name":"토모에(치파오)","schaleId":20038,"quote":"신선한 장소와 신선한 옷. 좋은 일이네요.\n무엇부터 이야기해 볼까요?","illustrator":"GULIM","voice":"jp_ch0271/ch0271_gachaget.mp3","voiceKr":"kr_ch0271/ch0271_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"붉은겨울 사무국","squad":"SPECIAL","weapon":"SR","birthday":"11월 10일","cv":"厚木那奈美"},{"name":"키사키","schaleId":20039,"quote":"자아, 내게 무엇을 보여 주겠느냐?","illustrator":"YutokaMizu","voice":"jp_ch0139/ch0139_gachaget.mp3","voiceKr":"kr_ch0139/ch0139_gachaget.ogg","schoolCode":"Shanhaijing","schoolName":"산해경 고급중학교","club":"현룡문","squad":"SPECIAL","weapon":"SMG","birthday":"2월 19일","cv":"相坂優歌"},{"name":"사츠키","schaleId":20040,"quote":"자아~ 자아~\n당신은 만마전에 충성하고 싶어진다~","illustrator":"Mx2J","voice":"jp_ch0080/ch0080_gachaget.mp3","voiceKr":"kr_ch0080/ch0080_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"판데모니움 소사이어티","squad":"SPECIAL","weapon":"HG","birthday":"4월 10일","cv":"櫻井浩美"},{"name":"마키(캠핑)","schaleId":20042,"quote":"이 영감을 담아낼 수 있는 좋은 캔버스가 어디 없을까?","illustrator":"CHILD","voice":"jp_ch0235/ch0235_gachaget.mp3","voiceKr":"kr_ch0235/ch0235_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"SPECIAL","weapon":"MG","birthday":"8월 1일","cv":"三上枝織"},{"name":"이즈미(새해)","schaleId":20043,"quote":"새로운 맛 조합을 찾으러 가자!","illustrator":"Mx2J","voice":"jp_ch0197/ch0197_gachaget.mp3","voiceKr":"kr_ch0197/ch0197_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"SPECIAL","weapon":"MG","birthday":"5월 11일","cv":"久保ユリカ"},{"name":"스미레(아르바이트)","schaleId":20044,"quote":"수분과 영양 보충, 모두가 중요합니다.","illustrator":"GULIM ","voice":"jp_ch0287/ch0287_gachaget.mp3","voiceKr":"kr_ch0287/ch0287_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"트레이닝부","squad":"SPECIAL","weapon":"SG","birthday":"8월 20일","cv":"今井麻美"},{"name":"피나(가이드)","schaleId":20045,"quote":"임협, 여기에 등장! 입니다!","illustrator":"Mx2J","voice":"jp_ch0257/ch0257_gachaget.mp3","voiceKr":"kr_ch0257/ch0257_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"마츠리운영관리부","squad":"SPECIAL","weapon":"MG","birthday":"11월 3일","cv":"木戸衣吹"},{"name":"니야","schaleId":20046,"quote":"아~ 역시, 안 하면 안 되겠죠~?\n네~ 네~ 일하겠습니다~","illustrator":"にぎりうさぎ","voice":"jp_ch0109/ch0109_gachaget.mp3","voiceKr":"kr_ch0109/ch0109_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"음양부","squad":"SPECIAL","weapon":"HG","birthday":"1월 1일","cv":"植田佳奈"},{"name":"키쿄(수영복)","schaleId":20047,"quote":"어쩌다 내가 바다에……","illustrator":"GULIM","voice":"jp_ch0300/ch0300_gachaget.mp3","voiceKr":"kr_ch0300/ch0300_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"SPECIAL","weapon":"SR","birthday":"8월 8일","cv":"小松未可子"},{"name":"미사키(수영복)","schaleId":20049,"quote":"이런 게 여름 바다, 인가……","illustrator":"dydldidl","voice":"jp_ch0268/ch0268_gachaget.mp3","voiceKr":"kr_ch0268/ch0268_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"SPECIAL","weapon":"RL","birthday":"1월 13일","cv":"土屋李央"},{"name":"리츠","schaleId":20050,"quote":"선생님~ 나 놀러 왔어!","illustrator":"Paruru","voice":"jp_ch0319/ch0319_gachaget.mp3","voiceKr":"kr_ch0319/ch0319_gachaget.ogg","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"특수교역부 (5동 402호)","squad":"SPECIAL","weapon":"SMG","birthday":"3월 6일","cv":"瀬戸桃子"},{"name":"야쿠모","schaleId":20052,"quote":"혹시 책에 관심 있으십니까?\n에이, 이야기나 좀 나누자구요.","illustrator":"kokosando","voice":"jp_ch0228/ch0228_gachaget.mp3","voiceKr":"kr_ch0228/ch0228_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"출판부","squad":"SPECIAL","weapon":"HG","birthday":"5월 18일","cv":"碧乃梨心"},{"name":"미치루(드레스)","schaleId":20053,"quote":"이 또한 닌자의 의상……!\n많은 관심 부탁한다고!","illustrator":"Blanchat","voice":"jp_ch0296/ch0296_gachaget.mp3","voiceKr":"kr_ch0296/ch0296_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"인법연구부","squad":"SPECIAL","weapon":"SG","birthday":"2월 22일","cv":"水橋かおり "},{"name":"유즈(무장)","schaleId":20055,"quote":"도망치면…… 안 되니까……!","illustrator":"Jehyun","voice":"jp_ch0336/ch0336_gachaget.mp3","voiceKr":"kr_ch0336/ch0336_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"SPECIAL","weapon":"GL","birthday":"8월 12일","cv":"寺澤百花"},{"name":"코유키(파자마)","schaleId":20056,"quote":"행동이 우선, 처신은 나중!","illustrator":"Blanchat","voice":"jp_ch0310/ch0310_gachaget.mp3","voiceKr":"kr_ch0310/ch0310_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"SPECIAL","weapon":"MG","birthday":"2월 14일","cv":"乾夏寧"},{"name":"아카네(교복)","schaleId":20057,"quote":"저와 함께, 밀레니엄을 산책해 보시겠어요?","illustrator":"Jehyun","voice":"jp_ch0307/ch0307_gachaget.mp3","voiceKr":"kr_ch0307/ch0307_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"SPECIAL","weapon":"HG","birthday":"4월 1일","cv":"原由実"},{"name":"에리카","schaleId":20058,"quote":"많이 기다렸지? 미안, 미안.","illustrator":"DoReMi","voice":"jp_erika/erika_gachaget.mp3","voiceKr":"kr_erika/erika_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"반짝반짝부","squad":"SPECIAL","weapon":"SG","birthday":"2월 1일","cv":"中野さいま"},{"name":"무츠키(드레스)","schaleId":20059,"quote":"이번엔 좀 더 화려하게 놀아볼까?","illustrator":"DoReMi","voice":"jp_ch0246/ch0246_gachaget.mp3","voiceKr":"kr_ch0246/ch0246_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"SPECIAL","weapon":"MG","birthday":"7월 29일","cv":"大久保瑠美"},{"name":"카스미(수영복)","schaleId":20061,"quote":"세상은 이렇게 끝나는 법이라고.\n쾅! 소리와 함께.","illustrator":"ramuri","voice":"jp_ch0328/ch0328_gachaget.mp3","voiceKr":"","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"온천개발부","squad":"SPECIAL","weapon":"HG","birthday":"5월 24일","cv":"上坂すみれ"},{"name":"에리나","schaleId":20062,"quote":"공부만 아니면 다 좋아요!","illustrator":"ramuri","voice":"jp_ch0321/ch0321_gachaget.mp3","voiceKr":"","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"183호 특별반","squad":"SPECIAL","weapon":"HG","birthday":"2월 8일","cv":"菱川花菜"},{"name":"우라라","schaleId":20064,"quote":"선생님과 있으면……\n저도 모르게 비밀이 늘어나는 기분이네요.","illustrator":"GULIM","voice":"jp_ch0340/ch0340_gachaget.mp3","voiceKr":"","schoolCode":"WildHunt","schoolName":"와일드헌트 예술학원","club":"예술 평의회","squad":"SPECIAL","weapon":"HG","birthday":"7월 28일","cv":"大葵梨央"}];
const LIMITED_3_POOL = [{"name":"아즈사(수영복)","schaleId":10021,"quote":"바다…… 익숙하지 않은 곳이지만……","illustrator":"NAMYO","voice":"jp_azusaswimsuit/azusaswimsuit_gachaget.mp3","voiceKr":"kr_azusaswimsuit/azusaswimsuit_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"STRIKER","weapon":"AR","birthday":"12월 26일","cv":"種田梨沙"},{"name":"히나(수영복)","schaleId":10022,"quote":"여름이 되어도, 해야할 일은 변하지 않아.","illustrator":"DoReMi","voice":"jp_ch0063/ch0063_gachaget.mp3","voiceKr":"kr_ch0063/ch0063_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"STRIKER","weapon":"MG","birthday":"2월 19일","cv":"広橋涼"},{"name":"이오리(수영복)","schaleId":10023,"quote":"분위기에 취해 교칙을 위반하는 바보는 없겠지?","illustrator":"Mx2J","voice":"jp_ch0064/ch0064_gachaget.mp3","voiceKr":"kr_ch0064/ch0064_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"STRIKER","weapon":"SR","birthday":"11월 8일","cv":"佐倉綾音"},{"name":"네루(바니걸)","schaleId":10026,"quote":"정말이지. 맘에 안 드네, 이거.","illustrator":"Mx2J","voice":"jp_ch0101/ch0101_gachaget.mp3","voiceKr":"kr_ch0101/ch0101_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"SMG","birthday":"8월 17일","cv":"小清水亜美"},{"name":"카린(바니걸)","schaleId":10027,"quote":"어떤 임무라도, 나에게는 문제되지 않아.","illustrator":"Mx2J","voice":"jp_ch0100/ch0100_gachaget.mp3","voiceKr":"kr_ch0100/ch0100_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"SR","birthday":"2월 2일","cv":"沼倉愛美"},{"name":"아루(새해)","schaleId":10031,"quote":"후후후, 올해의 첫 의뢰란 거지?\n좋아. 멋지게 해결해줄게.","illustrator":"DoReMi","voice":"jp_arunewyear/arunewyear_gachaget.mp3","voiceKr":"kr_arunewyear/arunewyear_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"SR","birthday":"3월 12일","cv":"近藤玲奈"},{"name":"무츠키(새해)","schaleId":10032,"quote":"쿠후훗~! 올해도 잔뜩 같이 놀자. 선생님!","illustrator":"DoReMi","voice":"jp_mutsukinewyear/mutsukinewyear_gachaget.mp3","voiceKr":"kr_mutsukinewyear/mutsukinewyear_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"MG","birthday":"7월 29일","cv":"大久保瑠美"},{"name":"이즈나(수영복)","schaleId":10046,"quote":"이번 여름! 이즈나,\n주군과 함께 열심히 수련하겠어요!","illustrator":"はねこと","voice":"jp_ch0179/ch0179_gachaget.mp3","voiceKr":"kr_ch0179/ch0179_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"인법연구부","squad":"STRIKER","weapon":"SMG","birthday":"12월 16일","cv":"阿澄佳奈"},{"name":"치세(수영복)","schaleId":10047,"quote":"바다엔, 신기한 게 잔뜩이네~","illustrator":"CHILD","voice":"jp_ch0178/ch0178_gachaget.mp3","voiceKr":"kr_ch0178/ch0178_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"음양부","squad":"STRIKER","weapon":"GL","birthday":"7월 13일","cv":"嶋村侑"},{"name":"유우카(체육복)","schaleId":10053,"quote":"이번 황륜대제의 준비도 완벽해!","illustrator":"YutokaMizu","voice":"jp_ch0184/ch0184_gachaget.mp3","voiceKr":"kr_ch0184/ch0184_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"SMG","birthday":"3월 14일","cv":"春花らん"},{"name":"마리(체육복)","schaleId":10054,"quote":"이 대운동회를 통해\n모두가 미움을 거두고 화해하기를……","illustrator":"CHILD","voice":"jp_ch0186/ch0186_gachaget.mp3","voiceKr":"kr_ch0186/ch0186_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"STRIKER","weapon":"HG","birthday":"9월 12일","cv":"小澤亜李"},{"name":"하루나(새해)","schaleId":10057,"quote":"계절 음식은 모두 매력적이죠……\n설날이라고 하면, 오세치나 오조니, 오시루코…….\n아아…… 배가 고파졌어요.","illustrator":"whoisshe","voice":"jp_ch0191/ch0191_gachaget.mp3","voiceKr":"kr_ch0191/ch0191_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"STRIKER","weapon":"SR","birthday":"3월 1일","cv":"田所あずさ"},{"name":"토키","schaleId":10062,"quote":"맡겨만 주십시오.\n저는 완벽한 요원이자 메이드이기에.","illustrator":"DoReMi","voice":"jp_ch0187/ch0187_gachaget.mp3","voiceKr":"kr_ch0187/ch0187_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"AR","birthday":"8월 16일","cv":"石川由依"},{"name":"우이(수영복)","schaleId":10073,"quote":"허억, 허억……. 크윽…….\n이런 망ㅎ…….","illustrator":"CHILD","voice":"jp_ch0204/ch0204_gachaget.mp3","voiceKr":"kr_ch0204/ch0204_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"도서부","squad":"STRIKER","weapon":"SR","birthday":"4월 23일","cv":"後藤沙緒里"},{"name":"미사카 미코토","schaleId":10079,"quote":"정말이지, 이곳도 정신없긴 매한가지네.","illustrator":"ミミトケ","voice":"jp_ch9998/ch9998_gachaget.mp3","voiceKr":"","schoolCode":"Tokiwadai","schoolName":"토키와다이 중학교","club":"없음","squad":"STRIKER","weapon":"AR","birthday":"5월 2일","cv":"佐藤利奈"},{"name":"쇼쿠호 미사키","schaleId":10080,"quote":"음~ 어떡할까나? 아아, 이쪽 이야기야?","illustrator":"ミミトケ","voice":"jp_ch9997/ch9997_gachaget.mp3","voiceKr":"","schoolCode":"Tokiwadai","schoolName":"토키와다이 중학교","club":"없음","squad":"STRIKER","weapon":"HG","birthday":"-","cv":"浅倉杏美"},{"name":"아코(드레스)","schaleId":10087,"quote":"제가 나선 만큼, 이번 미션에 빈틈은 없어요!","illustrator":"DoReMi","voice":"jp_ch0231/ch0231_gachaget.mp3","voiceKr":"kr_ch0231/ch0231_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"STRIKER","weapon":"HG","birthday":"12월 22일","cv":"高野麻里佳"},{"name":"카즈사(밴드)","schaleId":10091,"quote":"정말이지, 매일매일 새로워서 질리진 않는다니까.","illustrator":"Mx2J","voice":"jp_ch0250/ch0250_gachaget.mp3","voiceKr":"kr_ch0250/ch0250_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"STRIKER","weapon":"MG","birthday":"8월 5일","cv":"夏吉ゆうこ"},{"name":"요시미(밴드)","schaleId":10092,"quote":"똑바로 보라고!\n두 번은 안 해줄 테니까!","illustrator":"Mx2J","voice":"jp_ch0220/ch0220_gachaget.mp3","voiceKr":"kr_ch0220/ch0220_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"STRIKER","weapon":"AR","birthday":"8월 29일","cv":"真野あゆみ"},{"name":"사오리(수영복)","schaleId":10101,"quote":"다음은 어떤 임무지?","illustrator":"Mx2J","voice":"jp_ch0266/ch0266_gachaget.mp3","voiceKr":"kr_ch0266/ch0266_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"STRIKER","weapon":"AR","birthday":"9월 3일","cv":"石上静香"},{"name":"히요리(수영복)","schaleId":10102,"quote":"여, 여기인가요? 바닷가 축제가……?!","illustrator":"Paruru","voice":"jp_ch0269/ch0269_gachaget.mp3","voiceKr":"kr_ch0269/ch0269_gachaget.ogg","schoolCode":"Arius","schoolName":"아리우스 분교","club":"아리우스 스쿼드","squad":"STRIKER","weapon":"SR","birthday":"1월 8일","cv":"中原麻衣"},{"name":"마리(아이돌)","schaleId":10105,"quote":"실은…… 저 또한 동경하고 있었어요. 아이돌.","illustrator":"Paruru","voice":"jp_ch0273/ch0273_gachaget.mp3","voiceKr":"kr_ch0273/ch0273_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"STRIKER","weapon":"HG","birthday":"9월 12일","cv":"小澤亜李"},{"name":"사쿠라코(아이돌)","schaleId":10106,"quote":"마침내, 그들 또한 알게 될 것입니다.","illustrator":"nemoga","voice":"jp_ch0274/ch0274_gachaget.mp3","voiceKr":"kr_ch0274/ch0274_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"STRIKER","weapon":"AR","birthday":"10월 4일","cv":"加隈亜衣"},{"name":"세이아","schaleId":10110,"quote":"이렇듯, 모든 길은 하나로 이어지게 마련입니다.","illustrator":"kokosando","voice":"jp_ch0070/ch0070_gachaget.mp3","voiceKr":"kr_ch0070/ch0070_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"티파티","squad":"STRIKER","weapon":"HG","birthday":"9월 29일","cv":"種﨑敦美"},{"name":"아스나(교복)","schaleId":10112,"quote":"재미있는 것, 잔~뜩 하자!","illustrator":"Mx2J","voice":"jp_ch0281/ch0281_gachaget.mp3","voiceKr":"kr_ch0281/ch0281_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"AR","birthday":"3월 24일","cv":"長谷川育美"},{"name":"히카리","schaleId":10117,"quote":"히카리 선수 등장-","illustrator":"CHILD","voice":"jp_ch0242/ch0242_gachaget.mp3","voiceKr":"kr_ch0242/ch0242_gachaget.ogg","schoolCode":"Highlander","schoolName":"하이랜더 철도학원","club":"CCC","squad":"STRIKER","weapon":"HG","birthday":"6월 14일","cv":"石見舞菜香"},{"name":"노조미","schaleId":10118,"quote":"파햐햐! 기다렸어?","illustrator":"CHILD","voice":"jp_ch0243/ch0243_gachaget.mp3","voiceKr":"kr_ch0243/ch0243_gachaget.ogg","schoolCode":"Highlander","schoolName":"하이랜더 철도학원","club":"CCC","squad":"STRIKER","weapon":"HG","birthday":"6월 14일","cv":"星谷美緒"},{"name":"세이아(수영복)","schaleId":10123,"quote":"후후. 달라진 것은, 겉모습만이 아닐 겁니다.","illustrator":"kokosando","voice":"jp_ch0295/ch0295_gachaget.mp3","voiceKr":"kr_ch0295/ch0295_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"티파티","squad":"STRIKER","weapon":"HG","birthday":"9월 29일","cv":"種﨑敦美"},{"name":"하스미(수영복)","schaleId":10124,"quote":"역시 저한테는 너무 귀여운 차림이 아닐까요……?","illustrator":"koo3473","voice":"jp_ch0291/ch0291_gachaget.mp3","voiceKr":"kr_ch0291/ch0291_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"정의실현부","squad":"STRIKER","weapon":"SR","birthday":"12월 12일","cv":"瀬戸麻沙美"},{"name":"스즈미(매지컬)","schaleId":10129,"quote":"서, 선생님……!\n이 옷은, 취미가 아닙니다!","illustrator":"koo3473","voice":"jp_ch0325/ch0325_gachaget.mp3","voiceKr":"kr_ch0325/ch0325_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"트리니티 자경단","squad":"STRIKER","weapon":"AR","birthday":"8월 31일","cv":"社本悠"},{"name":"리오(무장)","schaleId":10133,"quote":"전자전이라면 맡겨 줘.\n가장 합리적인 대응을 보여 줄게.","illustrator":"koo3473","voice":"jp_ch0331/ch0331_gachaget.mp3","voiceKr":"kr_ch0331/ch0331_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"HG","birthday":"6월 6일","cv":"Lynn"},{"name":"니코","schaleId":10139,"quote":"FOX 2, 보급 준비를 마쳤습니다.","illustrator":"CHILD","voice":"jp_ch0172/ch0172_gachaget.mp3","voiceKr":"kr_ch0172/ch0172_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"FOX 소대","squad":"STRIKER","weapon":"SG","birthday":"2월 11일","cv":"浅見香月"},{"name":"쿠루미","schaleId":10140,"quote":"눈이 멀고 싶지 않다면.\n내 방패에서 시선을 떼는 게 좋을 거야.","illustrator":"CHILD","voice":"jp_ch0173/ch0173_gachaget.mp3","voiceKr":"kr_ch0173/ch0173_gachaget.ogg","schoolCode":"SRT","schoolName":"SRT 특수학원","club":"FOX 소대","squad":"STRIKER","weapon":"SMG","birthday":"9월 30일","cv":"橘一花"},{"name":"마코토(수영복)","schaleId":10146,"quote":"또 어디선가 이 몸을 필요로 하고 있군.","illustrator":"ramuri","voice":"jp_ch0344/ch0344_gachaget.mp3","voiceKr":"kr_ch0344/ch0344_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"판데모니움 소사이어티","squad":"STRIKER","weapon":"SR","birthday":"3월 19일","cv":"浅川悠"},{"name":"사츠키(수영복)","schaleId":10147,"quote":"불렀어, 선생?\n자아, 자아. 천 년의 협력을 약속해달라고.","illustrator":"koo3473","voice":"jp_ch0345/ch0345_gachaget.mp3","voiceKr":"kr_ch0345/ch0345_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"판데모니움 소사이어티","squad":"STRIKER","weapon":"HG","birthday":"4월 10일","cv":"櫻井浩美"},{"name":"히후미(레이싱)","schaleId":10153,"quote":"목표는 완주, 그리고 안전이에요!","illustrator":"GINGGU","voice":"jp_ch0379/ch0379_gachaget.mp3","voiceKr":"","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"STRIKER","weapon":"AR","birthday":"11월 27일","cv":"本渡楓"},{"name":"마시로(수영복)","schaleId":20004,"quote":"정의는 무더위에도 꺾이지 않습니다!","illustrator":"ポップキュン","voice":"jp_ch0061/ch0061_gachaget.mp3","voiceKr":"kr_ch0061/ch0061_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"정의실현부","squad":"SPECIAL","weapon":"SR","birthday":"6월 5일","cv":"鬼頭明里"},{"name":"하츠네 미쿠","schaleId":20007,"quote":"제 노래를 들어주세요!","illustrator":"YutokaMizu","voice":"jp_ch9999/ch9999_gachaget.mp3","voiceKr":"","schoolCode":"ETC","schoolName":"그 외","club":"없음","squad":"SPECIAL","weapon":"GL","birthday":"8월 31일","cv":"藤田咲"},{"name":"후우카(새해)","schaleId":20022,"quote":"해넘이 국수는 드셨나요. 선생님?\n올해에는 선생님도 저도, 무탈한 한 해가 되었으면 좋겠네요.","illustrator":"7peach","voice":"jp_ch0177/ch0177_gachaget.mp3","voiceKr":"kr_ch0177/ch0177_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"급양부","squad":"SPECIAL","weapon":"SMG","birthday":"4월 30일","cv":"ファイルーズあい"},{"name":"나기사","schaleId":20024,"quote":"…평안하신가요?\n트리니티를 대표하여 인사드립니다.","illustrator":"DoReMi","voice":"jp_nagisa/nagisa_gachaget.mp3","voiceKr":"kr_nagisa/nagisa_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"티파티","squad":"SPECIAL","weapon":"HG","birthday":"7월 4일","cv":"早見沙織"},{"name":"히나타(수영복)","schaleId":20028,"quote":"무거우세요?\n짐 들어드릴까요?","illustrator":"kokosando","voice":"jp_ch0210/ch0210_gachaget.mp3","voiceKr":"kr_ch0210/ch0210_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"SPECIAL","weapon":"HG","birthday":"5월 17일","cv":"日高里菜"},{"name":"마코토","schaleId":20033,"quote":"자아! 선생이여!\n우리 판데모니움 소사이어티와 함께할 때다!","illustrator":"DoReMi","voice":"jp_ch0079/ch0079_gachaget.mp3","voiceKr":"kr_ch0079/ch0079_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"판데모니움 소사이어티","squad":"SPECIAL","weapon":"SR","birthday":"3월 19일","cv":"浅川悠"},{"name":"레이사(매지컬)","schaleId":20051,"quote":"매지컬 자경단, 화려하게 등장!","illustrator":"kokosando","voice":"jp_ch0326/ch0326_gachaget.mp3","voiceKr":"kr_ch0326/ch0326_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"트리니티 자경단","squad":"SPECIAL","weapon":"SG","birthday":"5월 31일","cv":"根本京里"},{"name":"히마리(무장)","schaleId":20054,"quote":"엄청난 일이 되었지만, 할 일은 마찬가지죠.\n냉정하고 우아하게 대처할까요?","illustrator":"kokosando","voice":"jp_ch0332/ch0332_gachaget.mp3","voiceKr":"kr_ch0332/ch0332_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"초현상특무부","squad":"SPECIAL","weapon":"HG","birthday":"12월 10일","cv":"ゆかな"},{"name":"아즈사(레이싱)","schaleId":20063,"quote":"내가 도움이 될 수 있다면.","illustrator":"Gum Shrew","voice":"jp_ch0380/ch0380_gachaget.mp3","voiceKr":"","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"SPECIAL","weapon":"AR","birthday":"12월 26일","cv":"種田梨沙"}];
const TWO_STAR_POOL = [{"name":"아카네","schaleId":13000,"quote":"최고의 봉사를 약속하며. 주인님께 인사 올립니다.","illustrator":"Mx2J","voice":"jp_akane/akane_gachaget.mp3","voiceKr":"kr_akane/akane_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"HG","birthday":"4월 1일","cv":"原由実"},{"name":"치세","schaleId":13001,"quote":"으으음… 그래서 지금부터 무얼 하면 된다고?","illustrator":"Hwansang","voice":"jp_chise/chise_gachaget.mp3","voiceKr":"kr_chise/chise_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"음양부","squad":"STRIKER","weapon":"GL","birthday":"7월 13일","cv":"嶋村侑"},{"name":"아카리","schaleId":13002,"quote":"미식연구회의 아카리예요. 지금부터 같이 맛있는 걸 먹으러 갈까요?","illustrator":"9ml","voice":"jp_akari/akari_gachaget.mp3","voiceKr":"kr_akari/akari_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"STRIKER","weapon":"AR","birthday":"12월 9일","cv":"森嶋優花"},{"name":"하스미","schaleId":13003,"quote":"정의실현부의 하네카와 하스미. 선생님의 지시를 기다리고 있습니다.","illustrator":"Mx2J","voice":"jp_hasumi/hasumi_gachaget.mp3","voiceKr":"kr_hasumi/hasumi_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"정의실현부","squad":"STRIKER","weapon":"SR","birthday":"12월 12일","cv":"瀬戸麻沙美"},{"name":"노노미","schaleId":13004,"quote":"드디어 제가 나설 차례네요!","illustrator":"9ml","voice":"jp_nonomi/nonomi_gachaget.mp3","voiceKr":"kr_nonomi/nonomi_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"STRIKER","weapon":"MG","birthday":"9월 1일","cv":"三浦千幸"},{"name":"카요코","schaleId":13005,"quote":"화난 건 아니니 오해하진 마. 선생. 얼굴이 무섭다는 말은 자주 들으니까.","illustrator":"DoReMi","voice":"jp_kayoko/kayoko_gachaget.mp3","voiceKr":"kr_kayoko/kayoko_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"HG","birthday":"3월 17일","cv":"藤井ゆきよ"},{"name":"무츠키","schaleId":13006,"quote":"짜잔~ 드디어 등장! 응, 이제 재밌게 놀자, 선생님!","illustrator":"DoReMi","voice":"jp_mutsuki/mutsuki_gachaget.mp3","voiceKr":"kr_mutsuki/mutsuki_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"MG","birthday":"7월 29일","cv":"大久保瑠美"},{"name":"준코","schaleId":13007,"quote":"딱히 협력할 생각은 없는데 말야. …응? 먹을 거 준다고? 어떤 거? 어떤 거야?","illustrator":"DoReMi","voice":"jp_zunko/zunko_gachaget.mp3","voiceKr":"kr_zunko/zunko_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"미식연구회","squad":"STRIKER","weapon":"AR","birthday":"12월 27일","cv":"金元 寿子"},{"name":"세리카","schaleId":13008,"quote":"쿠로미 세리카야. 말해두겠지만 내가 함께하는 이상 제대로 해야 한다고?","illustrator":"Hwansang","voice":"jp_serika/serika_gachaget.mp3","voiceKr":"kr_serika/serika_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"STRIKER","weapon":"AR","birthday":"6월 25일","cv":"大橋彩香"},{"name":"츠바키","schaleId":13009,"quote":"꿈인 줄 알았어. 지금 이 순간이… 안녕. 선생님. 앞으로 잘 부탁해.","illustrator":"Mx2J","voice":"jp_tsubaki/tsubaki_gachaget.mp3","voiceKr":"kr_tsubaki/tsubaki_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"수행부","squad":"STRIKER","weapon":"SMG","birthday":"2월 3일","cv":"白砂沙帆"},{"name":"유우카","schaleId":13010,"quote":"조건은 클리어 되었어요. 우리는 오늘 이 순간을. 인연이라 정의하고, 증명하게 될 거예요.","illustrator":"Hwansang","voice":"jp_yuuka/yuuka_gachaget.mp3","voiceKr":"kr_yuuka/yuuka_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"세미나","squad":"STRIKER","weapon":"SMG","birthday":"3월 14일","cv":"春花らん"},{"name":"모모이","schaleId":13011,"quote":"재미있는 이야기가! 지금부터 시작될 거야!","illustrator":"キキ","voice":"jp_momoi/momoi_gachaget.mp3","voiceKr":"kr_momoi/momoi_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"게임개발부","squad":"STRIKER","weapon":"AR","birthday":"12월 8일","cv":"徳井青空"},{"name":"키리노","schaleId":13012,"quote":"발키리 경찰학교의 키리노입니다! 모두, 손을 들고 본관의 지시에 따라 주세요!","illustrator":"DoReMi","voice":"jp_kirino/kirino_gachaget.mp3","voiceKr":"kr_kirino/kirino_gachaget.ogg","schoolCode":"Valkyrie","schoolName":"발키리 경찰학교","club":"생활안전국","squad":"STRIKER","weapon":"HG","birthday":"10월 22일","cv":"中島優衣"},{"name":"모미지","schaleId":13013,"quote":"붉은겨울 연방학원, 지식해방전선의 아키이즈미, 모미지예요…… 세상의 모든 지식을 지키기 위해…… 함께 싸우죠!","illustrator":"キキ","voice":"jp_momiji/momiji_gachaget.mp3","voiceKr":"kr_momiji/momiji_gachaget.ogg","schoolCode":"RedWinter","schoolName":"붉은겨울 연방학원","club":"지식해방전선","squad":"STRIKER","weapon":"RL","birthday":"8월 7일","cv":"大亀あすか"},{"name":"렌게(수영복)","schaleId":13014,"quote":"여름의 청춘 활동은 역시 바다지! 모두 즐길 준비 됐어?","illustrator":"nemoga","voice":"jp_ch0302/ch0302_gachaget.mp3","voiceKr":"kr_ch0302/ch0302_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"백화요란 분쟁조정위원회","squad":"STRIKER","weapon":"SR","birthday":"7월 23일","cv":"小市眞琴"},{"name":"아이리","schaleId":23000,"quote":"반가워요, 선생님~ 선생님은 무슨 아이스크림을 좋아하세요?","illustrator":"まきあっと","voice":"jp_airi/airi_gachaget.mp3","voiceKr":"kr_airi/airi_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"SPECIAL","weapon":"SMG","birthday":"1월 30일","cv":"水森ちこ"},{"name":"후우카","schaleId":23001,"quote":"급양부의 후우카입니다. 먹고 싶은 음식이 있다면 언제든 말씀해주세요.","illustrator":"ヌードル","voice":"jp_fuuka/fuuka_gachaget.mp3","voiceKr":"kr_fuuka/fuuka_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"급양부","squad":"SPECIAL","weapon":"SMG","birthday":"4월 30일","cv":"ファイルーズあい"},{"name":"하나에","schaleId":23002,"quote":"백의의 천사가! 당신을 찾아왔어요!!","illustrator":"tonito","voice":"jp_hanae/hanae_gachaget.mp3","voiceKr":"kr_hanae/hanae_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"구호기사단","squad":"SPECIAL","weapon":"AR","birthday":"5월 12일","cv":"優木かな"},{"name":"하레","schaleId":23003,"quote":"만나서 반가워, 선생님. 밀레니엄의 힘을, 선생님에게 보여줄게.","illustrator":"9ml","voice":"jp_hare/hare_gachaget.mp3","voiceKr":"kr_hare/hare_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"SPECIAL","weapon":"AR","birthday":"4월 19일","cv":"貝原怜奈"},{"name":"우타하","schaleId":23004,"quote":"소녀를 아름답게 하는 것은 화장이 아니라 열정이지","illustrator":"やまかわ","voice":"jp_utaha/utaha_gachaget.mp3","voiceKr":"kr_utaha/utaha_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"엔지니어부","squad":"SPECIAL","weapon":"SMG","birthday":"11월 13일","cv":"青地希望"},{"name":"아야네","schaleId":23005,"quote":"오쿠소라 아야네입니다. 지금부터 선생님을 지원하겠습니다.","illustrator":"Hwansang","voice":"jp_ayane/ayane_gachaget.mp3","voiceKr":"kr_ayane/ayane_gachaget.ogg","schoolCode":"Abydos","schoolName":"아비도스 고등학교","club":"대책위원회","squad":"SPECIAL","weapon":"HG","birthday":"11월 12일","cv":"原田彩楓"},{"name":"시즈코","schaleId":23006,"quote":"에헤헤, 마츠리운영관리부의 시즈코예요~ 앞으로 잘 부탁드려요. 선생님. 아…네네, 영업용 멘트예요. 영업용!","illustrator":"whoisshe","voice":"jp_shizuko/shizuko_gachaget.mp3","voiceKr":"kr_shizuko/shizuko_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"마츠리운영관리부","squad":"SPECIAL","weapon":"SG","birthday":"7월 7일","cv":"森永千才"},{"name":"하나코","schaleId":23007,"quote":"우라와 하나코입니다. 앞으로 여러가지 잘 부탁드립니다. ……네. '여러가지'로.","illustrator":"Hwansang","voice":"jp_hanako/hanako_gachaget.mp3","voiceKr":"kr_hanako/hanako_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"보충수업부","squad":"SPECIAL","weapon":"AR","birthday":"1월 3일","cv":"豊田萌絵"},{"name":"마리","schaleId":23008,"quote":"모든 만남은 필연적인 것…… 잘 부탁드립니다, 선생님.","illustrator":"DoReMi","voice":"jp_mari/mari_gachaget.mp3","voiceKr":"kr_mari/mari_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"시스터후드","squad":"SPECIAL","weapon":"HG","birthday":"9월 12일","cv":"小澤亜李"}];
const ONE_STAR_POOL = [{"name":"하루카","schaleId":16000,"quote":"저, 제가 와도 괜찮은 걸까요? 쓸모없다고 생각되면 어, 언제든지 말씀해주세요…","illustrator":"DoReMi","voice":"jp_haruka/haruka_gachaget.mp3","voiceKr":"kr_haruka/haruka_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"흥신소 68","squad":"STRIKER","weapon":"SG","birthday":"5월 13일","cv":"石飛恵里花"},{"name":"아스나","schaleId":16001,"quote":"주인님과 함께! 신나는 하루! 시작하는 거야!","illustrator":"Mx2J","voice":"jp_asuna/asuna_gachaget.mp3","voiceKr":"kr_asuna/asuna_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"Cleaning&Clearing","squad":"STRIKER","weapon":"AR","birthday":"3월 24일","cv":"長谷川育美"},{"name":"코토리","schaleId":16002,"quote":"설명과 해설이 필요하다면! 제게 맡기세요!","illustrator":"三脚たこ","voice":"jp_kotori/kotori_gachaget.mp3","voiceKr":"kr_kotori/kotori_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"엔지니어부","squad":"STRIKER","weapon":"MG","birthday":"12월 31일","cv":"篠原なるみ"},{"name":"스즈미","schaleId":16003,"quote":"자경단 임무의 연장인가요… 트리니티의 안전을 위해서라면 얼마든지 협력하겠습니다.","illustrator":"Empew","voice":"jp_suzumi/suzumi_gachaget.mp3","voiceKr":"kr_suzumi/suzumi_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"트리니티 자경단","squad":"STRIKER","weapon":"AR","birthday":"8월 31일","cv":"社本悠"},{"name":"피나","schaleId":16004,"quote":"평안하신지요? 아, 이 말이 더 어울리겠군요. 처음 뵙겠습니다!","illustrator":"OSUK2","voice":"jp_pina/pina_gachaget.mp3","voiceKr":"kr_pina/pina_gachaget.ogg","schoolCode":"Hyakkiyako","schoolName":"백귀야행 연합학원","club":"마츠리운영관리부","squad":"STRIKER","weapon":"MG","birthday":"11월 3일","cv":"木戸衣吹"},{"name":"치나츠","schaleId":26000,"quote":"시련이 두렵다면 역경이 버겁다면 제가 함께 도전해 드리죠.","illustrator":"Mx2J","voice":"jp_chinatsu/chinatsu_gachaget.mp3","voiceKr":"kr_chinatsu/chinatsu_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"선도부","squad":"SPECIAL","weapon":"HG","birthday":"8월 22일","cv":"香月はるか"},{"name":"코타마","schaleId":26001,"quote":"밀레니엄 사이언스 스쿨 소속, 오토세 코타마. 선생님의 목소리가 들려, 이곳에 왔습니다.","illustrator":"mona","voice":"jp_kotama/kotama_gachaget.mp3","voiceKr":"kr_kotama/kotama_gachaget.ogg","schoolCode":"Millennium","schoolName":"밀레니엄 사이언스 스쿨","club":"베리타스","squad":"SPECIAL","weapon":"HG","birthday":"1월 5일","cv":"高川みな"},{"name":"주리","schaleId":26002,"quote":"게헨나 급양부의 주리라고 해요. 배가 고프면 제게 꼭 말씀해 주셔야 해요?","illustrator":"nino","voice":"jp_juri/juri_gachaget.mp3","voiceKr":"kr_juri/juri_gachaget.ogg","schoolCode":"Gehenna","schoolName":"게헨나 학원","club":"급양부","squad":"SPECIAL","weapon":"SG","birthday":"10월 20일","cv":"田辺留依"},{"name":"세리나","schaleId":26003,"quote":"다치신 분은 어디에 계신가요? 제가 바로 찾아갈게요.","illustrator":"RONOPU","voice":"jp_serina/serina_gachaget.mp3","voiceKr":"kr_serina/serina_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"구호기사단","squad":"SPECIAL","weapon":"AR","birthday":"1월 6일","cv":"涼本あきほ"},{"name":"시미코","schaleId":26004,"quote":"책에 담긴 이야기처럼 우리의 이야기가 시작됩니다!","illustrator":"あやみ","voice":"jp_shimiko/shimiko_gachaget.mp3","voiceKr":"kr_shimiko/shimiko_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"도서부","squad":"SPECIAL","weapon":"AR","birthday":"11월 30일","cv":"富田美憂"},{"name":"요시미","schaleId":26005,"quote":"작다고 얕보지 마! 내 가능성은 엄청나게 크니까!","illustrator":"Mx2J","voice":"jp_yoshimi/yoshimi_gachaget.mp3","voiceKr":"kr_yoshimi/yoshimi_gachaget.ogg","schoolCode":"Trinity","schoolName":"트리니티 종합학원","club":"방과후 디저트부","squad":"SPECIAL","weapon":"AR","birthday":"8월 29일","cv":"真野あゆみ"}];


  const MODE_DEFAULT_BANNER = {
    fes: "iroha_swimsuit",
    limited: "lim_nagisa",
    normal: "kokoro",
    archive: "arch_ako",
  };

  function normalizeMode(mode) {
    if (mode === "limited" || mode === "normal" || mode === "archive") return mode;
    return "fes";
  }

  function devNameFromVoice(voicePath) {
    if (!voicePath || !voicePath.includes("/")) return "";
    return voicePath.split("/")[0].replace(/^jp_/, "");
  }

  function makeBannerFromStudent(student, mode, customId, desc) {
    const dev = devNameFromVoice(student.voice);
    const cleanName = String(student.name || "").replace(/\s*\[[^\]]+\]$/, "");
    const safeMode = normalizeMode(mode);
    const id = customId || `custom_${safeMode}_${student.schaleId}`;
    const clubLabel = student.club && student.club !== "-" && student.club !== "없음" ? ` · ${student.club}` : "";
    return {
      id,
      mode: safeMode,
      schaleId: student.schaleId,
      name: cleanName,
      school: `${student.schoolName || "S.C.H.A.L.E"}${clubLabel}`,
      quote: student.quote || "",
      illustrator: student.illustrator || "SchaleDB",
      elephIcon: student.elephIcon || (dev ? `item_icon_secretstone_${dev}` : ""),
      voice: student.voice || "",
      voiceKr: student.voiceKr || "",
      schoolCode: student.schoolCode || "ETC",
      schoolName: student.schoolName || "S.C.H.A.L.E",
      club: student.club || "-",
      squad: student.squad || "STRIKER",
      weapon: student.weapon || "-",
      birthday: student.birthday || "-",
      cv: student.cv || "",
      desc:
        desc ||
        (safeMode === "archive"
          ? "아카이브 대상 ★3 학생 선택 모집 중! 200pt 달성 시 확정 교환 가능 (픽업 엘레프 100개)"
          : safeMode === "limited"
          ? "한정 ★3 직접 지정 픽업 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!"
          : safeMode === "normal"
          ? "통상 ★3 직접 지정 픽업 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!"
          : "페스 ★3 직접 지정 픽업 모집 중! 최초 획득 시 전용 엘레프 100개 보너스 지급!"),
    };
  }

  // 공식 아카이브 대상 3성 풀 (IsLimited[0]=4 구형 통상 38종)
  const ARCHIVE_3_POOL = STANDARD_3_POOL.filter((s) => ARCHIVE_3_IDS.has(s.schaleId));

  // 전체 페스 3성 풀 (신규 + 복각 16종 중복 제거)
  const FES_ALL_POOL = [];
  const _seenFesIds = new Set();
  for (const s of [BANNERS.iroha_swimsuit, BANNERS.ibuki_swimsuit, ...FES_RERUN_POOL]) {
    if (!_seenFesIds.has(s.schaleId)) {
      _seenFesIds.add(s.schaleId);
      FES_ALL_POOL.push(s);
    }
  }

  // 한정 / 아카이브 모드 기본 프리셋 배너 등록 (직접 선택으로 전 학생 교체 가능)
  const _stdById = new Map(STANDARD_3_POOL.map((s) => [s.schaleId, s]));
  const _limById = new Map(LIMITED_3_POOL.map((s) => [s.schaleId, s]));
  const _presetDefs = [
    ["lim_nagisa", "limited", _limById.get(20024)],
    ["lim_toki", "limited", _limById.get(10062)],
    ["lim_yuuka_track", "limited", _limById.get(10053)],
    ["lim_seia", "limited", _limById.get(10153)],
    ["arch_ako", "archive", _stdById.get(20008)],
    ["arch_shun", "archive", _stdById.get(10011)],
    ["arch_hibiki", "archive", _stdById.get(20000)],
    ["arch_hoshino", "archive", _stdById.get(10005)],
  ];
  for (const [bid, bmode, stu] of _presetDefs) {
    if (stu) {
      BANNERS[bid] = makeBannerFromStudent(stu, bmode, bid);
    }
  }

  // 아카이브 모집 티켓 획득 미션 (인게임 사양: 계정 레벨 60회 + 가이드 미션 140회 = 총 200회)
  const ARCHIVE_LEVEL_REWARDS = [
    { id: "arch_lv_10", title: "계정 레벨 10 달성", tickets10: 1, tickets1: 0, label: "10회 아카이브 티켓 ×1" },
    { id: "arch_lv_20", title: "계정 레벨 20 달성", tickets10: 1, tickets1: 0, label: "10회 아카이브 티켓 ×1" },
    { id: "arch_lv_35", title: "계정 레벨 35 달성", tickets10: 1, tickets1: 0, label: "10회 아카이브 티켓 ×1" },
    { id: "arch_lv_50", title: "계정 레벨 50 달성", tickets10: 1, tickets1: 0, label: "10회 아카이브 티켓 ×1" },
    { id: "arch_lv_70", title: "계정 레벨 70 달성", tickets10: 1, tickets1: 0, label: "10회 아카이브 티켓 ×1" },
    { id: "arch_lv_90", title: "계정 레벨 90 달성", tickets10: 1, tickets1: 0, label: "10회 아카이브 티켓 ×1" },
  ];

  const ARCHIVE_GUIDE_REWARDS = [
    { id: "arch_guide_1", title: "가이드 미션 1단계", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
    { id: "arch_guide_2", title: "가이드 미션 2단계", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
    { id: "arch_guide_3", title: "가이드 미션 3단계", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
    { id: "arch_guide_4", title: "가이드 미션 4단계", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
    { id: "arch_guide_5", title: "가이드 미션 5단계", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
    { id: "arch_guide_6", title: "가이드 미션 6단계", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
    { id: "arch_guide_final", title: "가이드 미션 최종 완료", tickets10: 2, tickets1: 0, label: "10회 아카이브 티켓 ×2" },
  ];

  // 이름 기반 메타데이터 조회 맵
  const STUDENT_BY_NAME = {};
  for (const b of Object.values(BANNERS)) {
    STUDENT_BY_NAME[b.name] = b;
  }
  for (const group of [FES_RERUN_POOL, STANDARD_3_POOL, LIMITED_3_POOL, TWO_STAR_POOL, ONE_STAR_POOL]) {
    for (const s of group) {
      if (!STUDENT_BY_NAME[s.name]) STUDENT_BY_NAME[s.name] = s;
      const clean = String(s.name || "").replace(/\s*\[[^\]]+\]$/, "");
      if (clean && !STUDENT_BY_NAME[clean]) STUDENT_BY_NAME[clean] = s;
    }
  }

  // 성작(신비 해방 & 고유무기) 필요 엘레프 공식 (1성~5성 + 고유무기 1~4성 = 총 8단계)
  const MYSTIC_UNLOCK_REQUIREMENTS = {
    1: { costEleph: 30, nextLabel: "★2" },
    2: { costEleph: 80, nextLabel: "★3" },
    3: { costEleph: 100, nextLabel: "★4" },
    4: { costEleph: 120, nextLabel: "★5 (전무 ★1)" },
    5: { costEleph: 120, nextLabel: "★5 · 전무 ★2" },
    6: { costEleph: 180, nextLabel: "★5 · 전무 ★3" },
    7: { costEleph: 200, nextLabel: "★5 · 전무 ★4 (MAX)" },
  };
  const MAX_UPGRADE_LEVEL = 8;
  const ELIGMA_TIER_SIZE = 20;
  const MAX_ELIGMA_UNIT_PRICE = 5;

  function formatUpgradeLevelLabel(level) {
    const lv = Math.max(1, Math.min(MAX_UPGRADE_LEVEL, Number(level) || 3));
    if (lv <= 4) return `★${lv}`;
    return `★5 · 전무★${lv - 4}`;
  }

  function getEligmaUnitPrice(alreadyBought) {
    return Math.min(MAX_ELIGMA_UNIT_PRICE, Math.floor(Math.max(0, alreadyBought || 0) / ELIGMA_TIER_SIZE) + 1);
  }

  function calcEligmaPurchaseCost(alreadyBought, qty) {
    let bought = Math.max(0, Math.floor(alreadyBought || 0));
    let rem = Math.max(0, Math.floor(qty || 0));
    let cost = 0;
    while (rem > 0) {
      const rate = getEligmaUnitPrice(bought);
      if (rate >= MAX_ELIGMA_UNIT_PRICE) {
        cost += rem * MAX_ELIGMA_UNIT_PRICE;
        break;
      }
      const nextTierBoundary = Math.floor(bought / ELIGMA_TIER_SIZE + 1) * ELIGMA_TIER_SIZE;
      const chunk = Math.min(rem, nextTierBoundary - bought);
      cost += chunk * rate;
      bought += chunk;
      rem -= chunk;
    }
    return cost;
  }

  function buyElephWithEligma(state, studentName, qty) {
    const cleanQty = Math.floor(Number(qty));
    if (!studentName || !state.ownedNames || !state.ownedNames[studentName]) {
      return { error: "not_owned" };
    }
    if (!Number.isFinite(cleanQty) || cleanQty <= 0) {
      return { error: "invalid_qty" };
    }
    state.eligmaShopBought = state.eligmaShopBought || {};
    state.studentElephs = state.studentElephs || {};
    const alreadyBought = state.eligmaShopBought[studentName] || 0;
    const cost = calcEligmaPurchaseCost(alreadyBought, cleanQty);
    if ((state.eligma || 0) < cost) {
      return { error: "insufficient_eligma", required: cost, owned: state.eligma || 0 };
    }
    state.eligma -= cost;
    state.eligmaShopBought[studentName] = alreadyBought + cleanQty;
    state.studentElephs[studentName] = (state.studentElephs[studentName] || 0) + cleanQty;
    addLog(
      state,
      `[엘리그마 상점] ${studentName} 엘레프 +${cleanQty}개 구매 (카케라 -${cost}개 · 현재 단가 ${getEligmaUnitPrice(state.eligmaShopBought[studentName])}개)`,
      "reward"
    );
    return {
      studentName,
      qty: cleanQty,
      cost,
      elephTotal: state.studentElephs[studentName],
      boughtTotal: state.eligmaShopBought[studentName],
      newUnitPrice: getEligmaUnitPrice(state.eligmaShopBought[studentName]),
    };
  }

  function performMysticUnlock(state, studentName) {
    if (!studentName || !state.ownedNames || !state.ownedNames[studentName]) {
      return { error: "not_owned" };
    }
    state.studentStars = state.studentStars || {};
    state.studentElephs = state.studentElephs || {};
    const meta = (state.ownedStudents && state.ownedStudents[studentName]) || STUDENT_BY_NAME[studentName] || {};
    const curLevel = state.studentStars[studentName] || meta.baseStar || 3;
    if (curLevel >= MAX_UPGRADE_LEVEL) {
      return { error: "max_level", level: curLevel };
    }
    const req = MYSTIC_UNLOCK_REQUIREMENTS[curLevel];
    const held = state.studentElephs[studentName] || 0;
    if (held < req.costEleph) {
      return { error: "insufficient_eleph", required: req.costEleph, held };
    }
    state.studentElephs[studentName] = held - req.costEleph;
    state.studentStars[studentName] = curLevel + 1;
    addLog(
      state,
      `[신비 해방 완료] ${studentName} ${formatUpgradeLevelLabel(curLevel)} → ${formatUpgradeLevelLabel(curLevel + 1)}! (엘레프 -${req.costEleph}개)`,
      "highlight"
    );
    return {
      studentName,
      fromLevel: curLevel,
      toLevel: curLevel + 1,
      costEleph: req.costEleph,
      remainingEleph: state.studentElephs[studentName],
      label: formatUpgradeLevelLabel(curLevel + 1),
    };
  }

  function calcElephNeededToMax(currentLevel, heldElephs = 0) {
    let total = 0;
    for (let lv = Math.max(1, currentLevel); lv < MAX_UPGRADE_LEVEL; lv++) {
      const r = MYSTIC_UNLOCK_REQUIREMENTS[lv];
      if (r) total += r.costEleph;
    }
    return Math.max(0, total - Math.max(0, heldElephs || 0));
  }

  function unlockStudentToMax(state, studentName) {
    let steps = 0;
    let lastRes = null;
    for (let i = 0; i < MAX_UPGRADE_LEVEL; i++) {
      const res = performMysticUnlock(state, studentName);
      if (res.error) {
        if (steps === 0) return res;
        break;
      }
      steps += 1;
      lastRes = res;
    }
    return {
      studentName,
      steps,
      finalLevel: lastRes ? lastRes.toLevel : (state.studentStars && state.studentStars[studentName]) || 3,
      label: lastRes ? lastRes.label : "",
    };
  }

  // 학생 레벨업(Lv.1~90) & 스킬 육성 (EX 1~5, 기본/강화/서브 1~10)
  const MAX_STUDENT_LEVEL = 90;
  const SKILL_MAX_LEVEL = { ex: 5, normal: 10, passive: 10, sub: 10 };
  const SKILL_LABEL_KR = { ex: "EX 스킬", normal: "기본 스킬", passive: "강화 스킬", sub: "서브 스킬" };
  const EX_BD_COSTS = [0, 3, 5, 8, 12];
  const EX_NOTE_COSTS = [0, 4, 8, 12, 18];
  const EX_CREDIT_COSTS = [0, 80000, 150000, 300000, 600000];
  const SUB_NOTE_COSTS = [0, 2, 3, 4, 6, 8, 10, 12, 16, 20];
  const SUB_CREDIT_COSTS = [0, 10000, 20000, 40000, 80000, 150000, 250000, 400000, 650000, 1000000];

  function getStudentGrowth(state, studentName) {
    state.studentGrowth = state.studentGrowth || {};
    if (!state.studentGrowth[studentName]) {
      state.studentGrowth[studentName] = { level: 1, ex: 1, normal: 1, passive: 1, sub: 1 };
    }
    return state.studentGrowth[studentName];
  }

  function calcLevelUpCost(curLv, targetLv) {
    const clampedCur = Math.max(1, Math.min(MAX_STUDENT_LEVEL, Number(curLv) || 1));
    const clampedTarget = Math.max(clampedCur, Math.min(MAX_STUDENT_LEVEL, Number(targetLv) || clampedCur));
    const levels = clampedTarget - clampedCur;
    return {
      levels,
      targetLv: clampedTarget,
      exp: levels * 2500,
      credits: levels * 5000,
    };
  }

  function levelUpStudent(state, studentName, addLevels) {
    if (!studentName || !state.ownedNames || !state.ownedNames[studentName]) {
      return { error: "not_owned" };
    }
    const g = getStudentGrowth(state, studentName);
    if (g.level >= MAX_STUDENT_LEVEL) {
      return { error: "max_level", level: g.level };
    }
    const targetLv = Math.min(MAX_STUDENT_LEVEL, g.level + Math.max(1, Math.floor(addLevels || 1)));
    const cost = calcLevelUpCost(g.level, targetLv);
    if ((state.reportExp || 0) < cost.exp) {
      return { error: "insufficient_exp", required: cost.exp, owned: state.reportExp || 0 };
    }
    if ((state.credits || 0) < cost.credits) {
      return { error: "insufficient_credits", required: cost.credits, owned: state.credits || 0 };
    }
    const fromLv = g.level;
    state.reportExp -= cost.exp;
    state.credits -= cost.credits;
    g.level = cost.targetLv;
    addLog(state, `[학생 레벨업] ${studentName} Lv.${fromLv} → Lv.${g.level} (보고서 EXP -${cost.exp.toLocaleString("ko-KR")})`, "highlight");
    return { studentName, fromLv, toLv: g.level, cost };
  }

  function calcSkillUpgradeCost(slot, curLv, targetLv) {
    const maxLv = SKILL_MAX_LEVEL[slot] || 10;
    const from = Math.max(1, Math.min(maxLv, Number(curLv) || 1));
    const to = Math.max(from, Math.min(maxLv, Number(targetLv) || from));
    let notes = 0;
    let bds = 0;
    let credits = 0;
    for (let lv = from; lv < to; lv++) {
      if (slot === "ex") {
        bds += EX_BD_COSTS[lv] || 0;
        notes += EX_NOTE_COSTS[lv] || 0;
        credits += EX_CREDIT_COSTS[lv] || 0;
      } else {
        notes += SUB_NOTE_COSTS[lv] || 0;
        credits += SUB_CREDIT_COSTS[lv] || 0;
      }
    }
    return { slot, from, to, notes, bds, credits };
  }

  function upgradeStudentSkill(state, studentName, slot, targetLv) {
    if (!studentName || !state.ownedNames || !state.ownedNames[studentName]) {
      return { error: "not_owned" };
    }
    const maxLv = SKILL_MAX_LEVEL[slot] || 10;
    const g = getStudentGrowth(state, studentName);
    const cur = g[slot] || 1;
    if (cur >= maxLv) {
      return { error: "max_skill", level: cur };
    }
    const cost = calcSkillUpgradeCost(slot, cur, targetLv || cur + 1);
    if ((state.tacticalBds || 0) < cost.bds) {
      return { error: "insufficient_bds", required: cost.bds, owned: state.tacticalBds || 0 };
    }
    if ((state.techNotes || 0) < cost.notes) {
      return { error: "insufficient_notes", required: cost.notes, owned: state.techNotes || 0 };
    }
    if ((state.credits || 0) < cost.credits) {
      return { error: "insufficient_credits", required: cost.credits, owned: state.credits || 0 };
    }
    state.tacticalBds -= cost.bds;
    state.techNotes -= cost.notes;
    state.credits -= cost.credits;
    g[slot] = cost.to;
    addLog(state, `[스킬 강화] ${studentName} ${SKILL_LABEL_KR[slot]} Lv.${cost.from} → Lv.${cost.to}`, "reward");
    return { studentName, slot, from: cost.from, to: cost.to, cost };
  }

  function fullGrowStudent(state, studentName) {
    if (!studentName || !state.ownedNames || !state.ownedNames[studentName]) {
      return { error: "not_owned" };
    }
    const g = getStudentGrowth(state, studentName);
    const lvCost = calcLevelUpCost(g.level, MAX_STUDENT_LEVEL);
    const exCost = calcSkillUpgradeCost("ex", g.ex, 5);
    const nCost = calcSkillUpgradeCost("normal", g.normal, 10);
    const pCost = calcSkillUpgradeCost("passive", g.passive, 10);
    const sCost = calcSkillUpgradeCost("sub", g.sub, 10);

    const totalExp = lvCost.exp;
    const totalBds = exCost.bds;
    const totalNotes = exCost.notes + nCost.notes + pCost.notes + sCost.notes;
    const totalCredits = lvCost.credits + exCost.credits + nCost.credits + pCost.credits + sCost.credits;

    if ((state.reportExp || 0) < totalExp) return { error: "insufficient_exp", required: totalExp, owned: state.reportExp || 0 };
    if ((state.tacticalBds || 0) < totalBds) return { error: "insufficient_bds", required: totalBds, owned: state.tacticalBds || 0 };
    if ((state.techNotes || 0) < totalNotes) return { error: "insufficient_notes", required: totalNotes, owned: state.techNotes || 0 };
    if ((state.credits || 0) < totalCredits) return { error: "insufficient_credits", required: totalCredits, owned: state.credits || 0 };

    state.reportExp -= totalExp;
    state.tacticalBds -= totalBds;
    state.techNotes -= totalNotes;
    state.credits -= totalCredits;
    g.level = MAX_STUDENT_LEVEL;
    g.ex = 5;
    g.normal = 10;
    g.passive = 10;
    g.sub = 10;
    addLog(state, `[일괄 완전 육성] ${studentName} Lv.90 · EX M · 10/10/10 달성!`, "highlight");
    return { studentName, level: 90, totalExp, totalBds, totalNotes, totalCredits };
  }

  // 2026.11 개편 마일리지 초회 특전 테이블 (10 ~ 390, 공식 아이콘 포함)
  const INITIAL_MILEAGE_REWARDS = [
    { threshold: 10, type: "material", label: "상급 전술 교육 BD 선택 상자 ×2", icon: BD_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { threshold: 30, type: "eligma", label: "신명의 카케라 ×10", icon: ELIGMA_ICON_URL, eligma: 10, eleph: 0, tickets: 0 },
    { threshold: 50, type: "material", label: "고급 기술 노트 선택 상자 ×5", icon: NOTE_2_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { threshold: 70, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 90, type: "eleph", label: "선물 박스 ×2 · 엘레프 선택 상자 ×5", icon: ELEPH_ICON_URL, eligma: 0, eleph: 5, tickets: 0 },
    { threshold: 110, type: "eligma", label: "신명의 카케라 ×20", icon: ELIGMA_ICON_URL, eligma: 20, eleph: 0, tickets: 0 },
    { threshold: 130, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 150, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 170, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 190, type: "material", label: "최상급 기술 노트 선택 상자 ×5", icon: NOTE_3_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { threshold: 210, type: "material", label: "상급 전술 교육 BD 선택 상자 ×2", icon: BD_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { threshold: 230, type: "eligma", label: "신명의 카케라 ×10", icon: ELIGMA_ICON_URL, eligma: 10, eleph: 0, tickets: 0 },
    { threshold: 250, type: "material", label: "고급 기술 노트 선택 상자 ×5", icon: NOTE_2_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { threshold: 270, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 290, type: "eleph", label: "선물 박스 ×2 · 엘레프 선택 상자 ×10", icon: ELEPH_ICON_URL, eligma: 0, eleph: 10, tickets: 0 },
    { threshold: 310, type: "eligma", label: "신명의 카케라 ×20", icon: ELIGMA_ICON_URL, eligma: 20, eleph: 0, tickets: 0 },
    { threshold: 330, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 350, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 370, type: "ticket", label: "보너스 10회 모집 티켓 ×1", icon: TICKET_10_ICON_URL, eligma: 0, eleph: 0, tickets: 1 },
    { threshold: 390, type: "material", label: "최상급 기술 노트 선택 상자 ×5", icon: NOTE_3_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
  ];

  const REPEAT_REWARDS = [
    { type: "material", label: "반복 특전: 상급 전술 교육 BD 선택 상자 ×2", icon: BD_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { type: "material", label: "반복 특전: 상급 기술 노트 선택 상자 ×3", icon: NOTE_2_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { type: "eleph", label: "반복 특전: 선물 박스 ×2 · 엘레프 선택 상자 ×5", icon: GIFT_BOX_ICON_URL, eligma: 0, eleph: 5, tickets: 0 },
    { type: "material", label: "반복 특전: 키스톤의 카케라 ×15", icon: KEYSTONE_ICON_URL, eligma: 0, eleph: 0, tickets: 0 },
    { type: "eligma", label: "반복 특전: 신명의 카케라 ×15", icon: ELIGMA_ICON_URL, eligma: 15, eleph: 0, tickets: 0 },
  ];

  function createInitialState() {
    return {
      recruitMode: "fes",
      bannerId: "iroha_swimsuit",
      fesBannerId: "iroha_swimsuit",
      limitedBannerId: "lim_nagisa",
      normalBannerId: "kokoro",
      archiveBannerId: "arch_ako",
      customBanners: {},
      stack: 0,
      fesStack: 0,
      limitedStack: 0,
      normalStack: 0,
      archivePoints: 0,
      mileage: 0,
      totalPulls: 0,
      pyroxeneOwned: INITIAL_PYROXENE,
      pyroxeneSpent: 0,
      pyroxeneSaved: 0,
      ticketsOwned: 0,
      ticketsEarned: 0,
      ticketsUsed: 0,
      archiveTicket1: 0,
      archiveTicket10: 0,
      archiveTicketsUsed1: 0,
      archiveTicketsUsed10: 0,
      archiveClaims: {},
      pickupEleph: 0,
      otherEleph: 0,
      eligma: 0,
      threeStarStats: {
        total: 0,
        pickup: 0,
        fes_rerun: 0,
        limited: 0,
        standard: 0,
      },
      obtained3Stars: {},
      firstPickupObtained: {},
      ownedNames: {},
      ownedStudents: {},
      studentStars: {},
      studentElephs: {},
      eligmaShopBought: {},
      reportExp: 250000,
      techNotes: 60,
      tacticalBds: 20,
      credits: 2000000,
      studentGrowth: {},
      claimedMilestones: [],
      lastRepeatThreshold: 390,
      lastBatch: null,
      recentRewards: [],
      logs: [],
      rosterFilter: "all",
      voiceLang: "kr",
      shopVirtualKrw: 0,
      shopPurchases: {},
    };
  }

  function resolveActiveBanner(state, opts = {}) {
    const id = opts.bannerId || state.bannerId;
    if (id && BANNERS[id]) return BANNERS[id];
    const mode = normalizeMode(opts.recruitMode || state.recruitMode);
    const isValidForMode = (cb) =>
      cb && (cb.mode !== "fes" || FES_ALL_POOL.some((f) => f.schaleId === cb.schaleId));
    if (state.customBanners && isValidForMode(state.customBanners[mode])) {
      const cb = state.customBanners[mode];
      if (!id || id === cb.id) return cb;
    }
    if (id && state.customBanners) {
      for (const cb of Object.values(state.customBanners)) {
        if (cb && cb.id === id && isValidForMode(cb)) return cb;
      }
    }
    return BANNERS[MODE_DEFAULT_BANNER[mode]] || BANNERS.iroha_swimsuit;
  }

  function pickRandomExcluding(list, excludeId, rng) {
    if (!excludeId || list.length <= 1) return pickRandom(list, rng);
    const filtered = list.filter((s) => s.schaleId !== excludeId);
    return pickRandom(filtered.length > 0 ? filtered : list, rng);
  }

  function modeCounterKey(mode) {
    if (mode === "archive") return "archivePoints";
    if (mode === "limited") return "limitedStack";
    if (mode === "normal") return "normalStack";
    return "fesStack";
  }

  function pickRandom(list, rng) {
    const idx = Math.floor(rng() * list.length);
    return list[Math.min(idx, list.length - 1)];
  }

  function grantStudentAcquisition(state, studentObj, category, triggerType, stackAtRoll, unlockedRewards) {
    const studentName = String(studentObj.name || "").replace(/\s*\[[^\]]+\]$/, "");
    const schaleId = studentObj.schaleId;
    const bonusKey = studentObj.id || `sid_${schaleId}`;

    let isFirstAcquire = false;
    let isFirstPickupBonus = false;
    let elephGain = 0;
    let eligmaGain = 0;

    if (!state.ownedNames[studentName]) {
      isFirstAcquire = true;
      state.ownedNames[studentName] = true;
    }

    if (category === "pickup") {
      if (!state.firstPickupObtained[bonusKey]) {
        state.firstPickupObtained[bonusKey] = true;
        isFirstPickupBonus = true;
        elephGain = 100;
      } else {
        elephGain = 100;
        eligmaGain = 50;
      }
      state.pickupEleph += elephGain;
      state.eligma += eligmaGain;
    } else if (studentObj.rarity === 3 || category === "fes_rerun" || category === "limited" || category === "standard") {
      if (!isFirstAcquire) {
        elephGain = 30;
        eligmaGain = 50;
        state.otherEleph += elephGain;
        state.eligma += eligmaGain;
      }
    } else if (category === "two_star") {
      if (!isFirstAcquire) {
        elephGain = 5;
        eligmaGain = 10;
        state.otherEleph += elephGain;
        state.eligma += eligmaGain;
      }
    } else {
      if (!isFirstAcquire) {
        elephGain = 1;
        eligmaGain = 1;
        state.otherEleph += elephGain;
        state.eligma += eligmaGain;
      }
    }

    const rarity = category === "two_star" ? 2 : category === "one_star" ? 1 : 3;
    if (rarity === 3) {
      state.threeStarStats.total += 1;
      state.threeStarStats[category] = (state.threeStarStats[category] || 0) + 1;
      const key = `${category}::${studentName}`;
      if (!state.obtained3Stars[key]) {
        state.obtained3Stars[key] = {
          name: studentName,
          schaleId,
          category,
          count: 0,
        };
      }
      state.obtained3Stars[key].count += 1;
    }

    state.ownedStudents = state.ownedStudents || {};
    state.studentStars = state.studentStars || {};
    state.studentElephs = state.studentElephs || {};
    if (!state.ownedStudents[studentName]) {
      state.ownedStudents[studentName] = {
        name: studentName,
        schaleId,
        baseStar: rarity,
        category,
        schoolCode: studentObj.schoolCode || "ETC",
        schoolName: studentObj.schoolName || "S.C.H.A.L.E",
        club: studentObj.club || "-",
      };
    }
    if (!state.studentStars[studentName]) {
      state.studentStars[studentName] = rarity;
    }
    if (elephGain > 0) {
      state.studentElephs[studentName] = (state.studentElephs[studentName] || 0) + elephGain;
    }

    return {
      pullNumber: state.totalPulls,
      rarity,
      category,
      name: studentName,
      schaleId,
      quote: studentObj.quote || "",
      illustrator: studentObj.illustrator || "",
      voice: studentObj.voice || "",
      voiceKr: studentObj.voiceKr || "",
      schoolCode: studentObj.schoolCode || "ETC",
      schoolName: studentObj.schoolName || "S.C.H.A.L.E",
      club: studentObj.club || "-",
      squad: studentObj.squad || "STRIKER",
      weapon: studentObj.weapon || "-",
      birthday: studentObj.birthday || "-",
      cv: studentObj.cv || "",
      triggerType,
      stackBefore: Math.max(0, stackAtRoll - 1),
      stackAtRoll,
      stackAfter: state.stack,
      stackReset: false,
      isFirstAcquire,
      isFirstPickupBonus,
      elephGain,
      eligmaGain,
      unlockedRewards: unlockedRewards || [],
    };
  }

  function resolveSinglePull(state, opts = {}) {
    const rng = opts.rng || Math.random;
    const isTenthGuaranteedSlot = Boolean(opts.isTenthGuaranteedSlot);
    const banner = resolveActiveBanner(state, opts);
    const mode = normalizeMode(opts.recruitMode || banner.mode || state.recruitMode);
    const isFesMode = mode === "fes";
    const isArchiveMode = mode === "archive";
    const includeLimited =
      (mode === "fes" || mode === "limited") &&
      (opts.includeLimited !== undefined ? opts.includeLimited : true);
    const counterKey = modeCounterKey(mode);

    state.totalPulls += 1;
    state.mileage += 1;
    state.stack = (state.stack || 0) + 1;
    state[counterKey] = state.stack;

    const stackAtRoll = state.stack;
    let triggerType = "normal";
    let category = null;
    let rarity = 1;

    if (!isArchiveMode && stackAtRoll === 200) {
      triggerType = "stack_200";
      rarity = 3;
      category = "pickup";
    } else if (!isArchiveMode && stackAtRoll === 100) {
      triggerType = "stack_100";
      rarity = 3;
      if (rng() < 0.5) {
        category = "pickup";
      } else if (isFesMode) {
        const nonPickupSum = 0.9 + 4.4;
        category = rng() < 0.9 / nonPickupSum ? "fes_rerun" : "standard";
      } else {
        category = "standard";
      }
    } else if (isTenthGuaranteedSlot) {
      triggerType = "tenth_slot";
      const r = rng();
      if (isFesMode) {
        if (r < 0.007) {
          rarity = 3;
          category = "pickup";
        } else if (r < 0.016) {
          rarity = 3;
          category = "fes_rerun";
        } else if (r < 0.06) {
          rarity = 3;
          category = "standard";
        } else {
          rarity = 2;
          category = "two_star";
        }
      } else {
        if (r < 0.007) {
          rarity = 3;
          category = "pickup";
        } else if (r < 0.03) {
          rarity = 3;
          category = "standard";
        } else {
          rarity = 2;
          category = "two_star";
        }
      }
    } else {
      const r = rng();
      if (isFesMode) {
        if (r < 0.007) {
          rarity = 3;
          category = "pickup";
        } else if (r < 0.016) {
          rarity = 3;
          category = "fes_rerun";
        } else if (r < 0.06) {
          rarity = 3;
          category = "standard";
        } else if (r < 0.245) {
          rarity = 2;
          category = "two_star";
        } else {
          rarity = 1;
          category = "one_star";
        }
      } else {
        if (r < 0.007) {
          rarity = 3;
          category = "pickup";
        } else if (r < 0.03) {
          rarity = 3;
          category = "standard";
        } else if (r < 0.215) {
          rarity = 2;
          category = "two_star";
        } else {
          rarity = 1;
          category = "one_star";
        }
      }
    }

    let studentObj;
    if (category === "pickup") {
      studentObj = banner;
    } else if (category === "fes_rerun") {
      studentObj = pickRandomExcluding(FES_RERUN_POOL, banner.schaleId, rng);
    } else if (category === "standard") {
      if (isArchiveMode) {
        studentObj = pickRandomExcluding(ARCHIVE_3_POOL, banner.schaleId, rng);
      } else if (includeLimited && LIMITED_3_POOL.length > 0) {
        const stdPool = STANDARD_3_POOL;
        const limPool = LIMITED_3_POOL.filter((s) => s.schaleId !== banner.schaleId);
        const combinedLen = stdPool.length + limPool.length;
        const pickIdx = Math.min(Math.floor(rng() * combinedLen), combinedLen - 1);
        if (pickIdx >= stdPool.length) {
          studentObj = limPool[pickIdx - stdPool.length];
          category = "limited";
        } else {
          studentObj = pickRandomExcluding(stdPool, banner.schaleId, rng);
        }
      } else {
        studentObj = pickRandomExcluding(STANDARD_3_POOL, banner.schaleId, rng);
      }
    } else if (category === "two_star") {
      studentObj = pickRandom(TWO_STAR_POOL, rng);
    } else {
      studentObj = pickRandom(ONE_STAR_POOL, rng);
    }

    let stackReset = false;
    if (category === "pickup" && !isArchiveMode) {
      state.stack = 0;
      state[counterKey] = 0;
      stackReset = true;
    }

    const unlockedRewards = checkMileageRewards(state);
    const card = grantStudentAcquisition(state, studentObj, category, triggerType, stackAtRoll, unlockedRewards);
    card.stackReset = stackReset;
    card.mode = mode;
    return card;
  }

  function exchangeArchivePoint(state) {
    const pts = state.archivePoints || 0;
    if (pts < 200) {
      return { error: "insufficient_points", points: pts };
    }
    const banner = resolveActiveBanner(state, { recruitMode: "archive" });
    state.archivePoints = pts - 200;
    if (normalizeMode(state.recruitMode) === "archive") {
      state.stack = state.archivePoints;
    }
    const card = grantStudentAcquisition(state, banner, "pickup", "archive_200", 200, []);
    card.stackReset = true;
    card.mode = "archive";
    addLog(state, `[아카이브 200pt 확정 교환] ${banner.name} 영입! (잔여 포인트 ${state.archivePoints}pt)`, "highlight");
    state.lastBatch = {
      count: 1,
      mode: "archive",
      usedTicket: false,
      usedTicketType: null,
      cost: 0,
      cards: [card],
      rewards: [],
      endStack: state.archivePoints,
      isExchange: true,
    };
    return state.lastBatch;
  }

  function checkMileageRewards(state) {
    const unlocked = [];

    for (const item of INITIAL_MILEAGE_REWARDS) {
      if (state.mileage >= item.threshold && !state.claimedMilestones.includes(item.threshold)) {
        state.claimedMilestones.push(item.threshold);
        applyMileageReward(state, item.threshold, item, unlocked);
      }
    }

    while (state.mileage >= state.lastRepeatThreshold + 20) {
      state.lastRepeatThreshold += 20;
      const idx = Math.floor((state.lastRepeatThreshold - 410) / 20) % REPEAT_REWARDS.length;
      const rep = REPEAT_REWARDS[idx];
      applyMileageReward(state, state.lastRepeatThreshold, rep, unlocked);
    }

    return unlocked;
  }

  function applyMileageReward(state, threshold, reward, unlockedList) {
    if (reward.tickets > 0) {
      state.ticketsOwned += reward.tickets;
      state.ticketsEarned += reward.tickets;
    }
    if (reward.eligma > 0) {
      state.eligma += reward.eligma;
    }
    if (reward.eleph > 0) {
      state.otherEleph += reward.eleph;
    }
    if (reward.type === "material") {
      if (String(reward.label).includes("BD")) state.tacticalBds = (state.tacticalBds || 0) + 2;
      if (String(reward.label).includes("기술 노트")) state.techNotes = (state.techNotes || 0) + 5;
    }
    const entry = {
      threshold,
      type: reward.type,
      label: reward.label,
      icon: reward.icon || ELEPH_ICON_URL,
      tickets: reward.tickets,
    };
    unlockedList.push(entry);
    state.recentRewards.unshift(entry);
    if (state.recentRewards.length > 30) {
      state.recentRewards.length = 30;
    }
  }

  function executeRecruit(state, count, opts = {}) {
    const rng = opts.rng || Math.random;
    const preferTicket = opts.preferTicket !== undefined ? opts.preferTicket : true;
    const enforceBalance = Boolean(opts.enforceBalance);
    const includeLimited = opts.includeLimited !== undefined ? opts.includeLimited : true;
    const activeBanner = resolveActiveBanner(state, opts);
    const mode = normalizeMode(opts.recruitMode || activeBanner.mode || state.recruitMode);
    const isArchive = mode === "archive";

    let usedTicket = false;
    let usedTicketType = null;
    let cost = 0;

    if (isArchive) {
      if (count === 10 && preferTicket && (state.archiveTicket10 || 0) > 0) {
        state.archiveTicket10 -= 1;
        state.archiveTicketsUsed10 = (state.archiveTicketsUsed10 || 0) + 1;
        state.pyroxeneSaved += 1200;
        usedTicket = true;
        usedTicketType = "archive_10";
      } else if (count === 10 && preferTicket && (state.archiveTicket1 || 0) >= 10) {
        state.archiveTicket1 -= 10;
        state.archiveTicketsUsed1 = (state.archiveTicketsUsed1 || 0) + 10;
        state.pyroxeneSaved += 1200;
        usedTicket = true;
        usedTicketType = "archive_1_x10";
      } else if (count === 1 && preferTicket && (state.archiveTicket1 || 0) > 0) {
        state.archiveTicket1 -= 1;
        state.archiveTicketsUsed1 = (state.archiveTicketsUsed1 || 0) + 1;
        state.pyroxeneSaved += 120;
        usedTicket = true;
        usedTicketType = "archive_1";
      } else {
        cost = count * 120;
        if (enforceBalance && state.pyroxeneOwned < cost) {
          return { error: "insufficient_pyroxene", required: cost, owned: state.pyroxeneOwned };
        }
        state.pyroxeneOwned = Math.max(0, state.pyroxeneOwned - cost);
        state.pyroxeneSpent += cost;
      }
    } else if (count === 10 && preferTicket && state.ticketsOwned > 0) {
      state.ticketsOwned -= 1;
      state.ticketsUsed += 1;
      state.pyroxeneSaved += 1200;
      usedTicket = true;
      usedTicketType = "bonus_10";
    } else {
      cost = count * 120;
      if (enforceBalance && state.pyroxeneOwned < cost) {
        return { error: "insufficient_pyroxene", required: cost, owned: state.pyroxeneOwned };
      }
      state.pyroxeneOwned = Math.max(0, state.pyroxeneOwned - cost);
      state.pyroxeneSpent += cost;
    }

    const cards = [];
    const batchRewards = [];

    for (let i = 0; i < count; i++) {
      const isTenthGuaranteedSlot = count === 10 && i === 9;
      const res = resolveSinglePull(state, { ...opts, recruitMode: mode, isTenthGuaranteedSlot, rng, includeLimited });
      cards.push(res);
      if (res.unlockedRewards.length > 0) {
        batchRewards.push(...res.unlockedRewards);
      }
    }

    const threeStars = cards.filter((c) => c.rarity === 3);
    const pickupHits = cards.filter((c) => c.category === "pickup");
    const stackTriggers = cards.filter((c) => c.triggerType === "stack_100" || c.triggerType === "stack_200");

    if (pickupHits.length > 0) {
      for (const hit of pickupHits) {
        const triggerText = isArchive
          ? "[아카이브 대상]"
          : hit.triggerType === "stack_200"
          ? "[200스택 확정]"
          : hit.triggerType === "stack_100"
          ? "[100스택 50%]"
          : "[일반 확률]";
        const bonusText = hit.isFirstPickupBonus ? " · 초회 엘레프 +100!" : "";
        const stackSuffix = isArchive ? ` · 아카이브 ${hit.stackAfter}pt` : ` · 스택 ${hit.stackAtRoll} → 0 초기화`;
        addLog(
          state,
          `#${hit.pullNumber}회 ${triggerText} ${hit.name} 획득!${stackSuffix}${bonusText}`,
          "highlight"
        );
      }
    } else if (stackTriggers.length > 0) {
      for (const st of stackTriggers) {
        addLog(
          state,
          `#${st.pullNumber}회 [100스택 확정] ${st.name} (${categoryLabel(st.category)}) 등장 · 픽업 미달성으로 스택 100 유지`,
          "normal"
        );
      }
    } else if (threeStars.length > 0) {
      const suffix = isArchive ? `아카이브 ${state.stack}pt` : `현재 스택 ${state.stack}/200`;
      addLog(
        state,
        `${count}회 모집 완료 (★3 ${threeStars.length}명: ${threeStars.map((c) => c.name).join(", ")}) · ${suffix}`,
        "normal"
      );
    }

    for (const rw of batchRewards) {
      addLog(state, `마일리지 ${rw.threshold} 달성 보상: ${rw.label}`, "reward");
    }

    state.lastBatch = {
      count,
      mode,
      usedTicket,
      usedTicketType,
      cost,
      cards,
      rewards: batchRewards,
      endStack: state.stack,
    };

    return state.lastBatch;
  }

  function addLog(state, message, kind = "normal") {
    state.logs.unshift({ message, kind });
    if (state.logs.length > 40) {
      state.logs.length = 40;
    }
  }

  function categoryLabel(cat) {
    if (cat === "pickup") return "신규 픽업";
    if (cat === "fes_rerun") return "복각 페스";
    if (cat === "limited") return "한정 3성";
    if (cat === "standard") return "통상 3성";
    if (cat === "two_star") return "2성";
    return "1성";
  }

  function toBase64UrlUtf8(str) {
    if (typeof Buffer !== "undefined") {
      return Buffer.from(str, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64UrlUtf8(token) {
    const norm = String(token || "").replace(/-/g, "+").replace(/_/g, "/");
    const pad = norm.length % 4 === 0 ? "" : "=".repeat(4 - (norm.length % 4));
    if (typeof Buffer !== "undefined") {
      return Buffer.from(norm + pad, "base64").toString("utf8");
    }
    const bin = atob(norm + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function encodeSharePayload(state) {
    const banner = resolveActiveBanner(state || {});
    const mode = normalizeMode(banner.mode || (state && state.recruitMode));
    const recent3 = Array.isArray(state && state.lastResults)
      ? state.lastResults.filter((r) => r && r.rarity === 3).map((r) => r.name)
      : [];
    const roster3 = Object.values((state && state.obtained3Stars) || {})
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .map((item) => item.name);
    const highlights = (recent3.length > 0 ? recent3 : roster3).slice(0, 5);
    const payload = {
      v: 1,
      m: mode,
      b: String(banner.name || banner.pickupName || banner.shortTitle || "페스 모집"),
      p: Number((state && state.totalPulls) || 0),
      k: Number((state && state.stack) || 0),
      t: Number((state && state.threeStarStats && state.threeStarStats.total) || 0),
      u: Object.keys((state && state.obtained3Stars) || {}).length,
      s: highlights,
    };
    return `#s=${toBase64UrlUtf8(JSON.stringify(payload))}`;
  }

  function decodeSharePayload(input) {
    try {
      const raw = String(input || "");
      const hashPart = raw.includes("#") ? raw.slice(raw.indexOf("#") + 1) : raw;
      const match = hashPart.match(/(?:^|&)s=([A-Za-z0-9_-]+)/);
      const token = match ? match[1] : /^[A-Za-z0-9_-]{8,}$/.test(hashPart.trim()) ? hashPart.trim() : "";
      if (!token) return null;
      const parsed = JSON.parse(fromBase64UrlUtf8(token));
      if (!parsed || typeof parsed !== "object" || typeof parsed.b !== "string") return null;
      return {
        version: Number(parsed.v || 1),
        mode: normalizeMode(parsed.m),
        bannerName: parsed.b,
        totalPulls: Math.max(0, Number(parsed.p || 0)),
        stack: Math.max(0, Number(parsed.k || 0)),
        threeStarTotal: Math.max(0, Number(parsed.t || 0)),
        uniqueThreeStars: Math.max(0, Number(parsed.u || 0)),
        highlights: Array.isArray(parsed.s) ? parsed.s.slice(0, 6).map((x) => String(x)) : [],
      };
    } catch {
      return null;
    }
  }

  const coreExports = {
    INITIAL_PYROXENE,
    BANNERS,
    FES_RERUN_POOL,
    FES_ALL_POOL,
    STANDARD_3_POOL,
    ARCHIVE_3_POOL,
    LIMITED_3_POOL,
    TWO_STAR_POOL,
    ONE_STAR_POOL,
    ARCHIVE_LEVEL_REWARDS,
    ARCHIVE_GUIDE_REWARDS,
    INITIAL_MILEAGE_REWARDS,
    MYSTIC_UNLOCK_REQUIREMENTS,
    MAX_UPGRADE_LEVEL,
    makeBannerFromStudent,
    resolveActiveBanner,
    createInitialState,
    resolveSinglePull,
    executeRecruit,
    exchangeArchivePoint,
    getEligmaUnitPrice,
    calcEligmaPurchaseCost,
    buyElephWithEligma,
    performMysticUnlock,
    calcElephNeededToMax,
    unlockStudentToMax,
    getStudentGrowth,
    calcLevelUpCost,
    levelUpStudent,
    calcSkillUpgradeCost,
    upgradeStudentSkill,
    fullGrowStudent,
    formatUpgradeLevelLabel,
    collectionUrl,
    portraitUrl,
    voiceUrl,
    krVoiceUrl,
    resolveStudentVoice,
    encodeSharePayload,
    decodeSharePayload,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = coreExports;
  }

  if (typeof document === "undefined") {
    return;
  }

  // ---------------- 브라우저 UI 바인딩 ----------------
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      const merged = Object.assign(base, parsed);
      merged.threeStarStats = Object.assign(base.threeStarStats, parsed.threeStarStats || {});
      merged.shopPurchases = Object.assign({}, parsed.shopPurchases || {});
      merged.customBanners = Object.assign({}, parsed.customBanners || {});
      merged.archiveClaims = Object.assign({}, parsed.archiveClaims || {});
      merged.ownedStudents = Object.assign({}, parsed.ownedStudents || {});
      merged.studentStars = Object.assign({}, parsed.studentStars || {});
      merged.studentElephs = Object.assign({}, parsed.studentElephs || {});
      merged.eligmaShopBought = Object.assign({}, parsed.eligmaShopBought || {});
      merged.studentGrowth = Object.assign({}, parsed.studentGrowth || {});
      for (const item of Object.values(merged.obtained3Stars || {})) {
        if (item && item.name && !merged.ownedStudents[item.name]) {
          const meta = STUDENT_BY_NAME[item.name] || {};
          merged.ownedStudents[item.name] = {
            name: item.name,
            schaleId: item.schaleId || meta.schaleId,
            baseStar: 3,
            category: item.category,
            schoolCode: meta.schoolCode || "ETC",
            schoolName: meta.schoolName || "S.C.H.A.L.E",
            club: meta.club || "-",
          };
          if (!merged.studentStars[item.name]) merged.studentStars[item.name] = 3;
        }
      }
      return merged;
    } catch {
      return createInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  const els = {
    hudStack: document.getElementById("hudStack"),
    hudStackLabel: document.getElementById("hudStackLabel"),
    hudDualStackSub: document.getElementById("hudDualStackSub"),
    hudStackHint: document.getElementById("hudStackHint"),
    stackStageBadge: document.getElementById("stackStageBadge"),
    stackBarFill: document.getElementById("stackBarFill"),
    nextRailLabel: document.getElementById("nextRailLabel"),
    heroRatePill: document.getElementById("heroRatePill"),
    heroStackRulePill: document.getElementById("heroStackRulePill"),
    showcaseModeTitle: document.getElementById("showcaseModeTitle"),
    showcasePeriod: document.getElementById("showcasePeriod"),
    includeLimitedWrap: document.getElementById("includeLimitedWrap"),
    btnPickCustomStudent: document.getElementById("btnPickCustomStudent"),
    btnRailCustomPick: document.getElementById("btnRailCustomPick"),
    railCustomPickLabel: document.getElementById("railCustomPickLabel"),
    btnOpenArchiveTicketBtn: document.getElementById("btnOpenArchiveTicketBtn"),
    btnArchiveExchange: document.getElementById("btnArchiveExchange"),
    btn1Cost: document.getElementById("btn1Cost"),
    resPickupElephIcon: document.getElementById("resPickupElephIcon"),
    hudMileage: document.getElementById("hudMileage"),
    hudNextMilestone: document.getElementById("hudNextMilestone"),
    hudTickets: document.getElementById("hudTickets"),
    topbarTickets: document.getElementById("topbarTickets"),
    topbarArchiveTickets: document.getElementById("topbarArchiveTickets"),
    btnOpenArchiveTicketModal: document.getElementById("btnOpenArchiveTicketModal"),
    topbarEligma: document.getElementById("topbarEligma"),
    btnOpenUpgradeModal: document.getElementById("btnOpenUpgradeModal"),
    btnSidebarUpgradeModal: document.getElementById("btnSidebarUpgradeModal"),
    btnOpenUpgradeForStudent: document.getElementById("btnOpenUpgradeForStudent"),
    topbarCredits: document.getElementById("topbarCredits"),
    btnOpenShareModal: document.getElementById("btnOpenShareModal"),
    sharedImportBanner: document.getElementById("sharedImportBanner"),
    sharedImportText: document.getElementById("sharedImportText"),
    btnDismissSharedBanner: document.getElementById("btnDismissSharedBanner"),
    btnOpenGrowthModal: document.getElementById("btnOpenGrowthModal"),
    btnSidebarGrowthModal: document.getElementById("btnSidebarGrowthModal"),
    btnOpenGrowthForStudent: document.getElementById("btnOpenGrowthForStudent"),
    btnJumpToUpgradeFromGrowth: document.getElementById("btnJumpToUpgradeFromGrowth"),
    btnJumpToGrowthFromUpgrade: document.getElementById("btnJumpToGrowthFromUpgrade"),
    growthModal: document.getElementById("growthModal"),
    growthExpOwned: document.getElementById("growthExpOwned"),
    growthNotesOwned: document.getElementById("growthNotesOwned"),
    growthBdsOwned: document.getElementById("growthBdsOwned"),
    growthCreditsOwned: document.getElementById("growthCreditsOwned"),
    btnOpenGrowthShop: document.getElementById("btnOpenGrowthShop"),
    growthSearchInput: document.getElementById("growthSearchInput"),
    growthFilterRow: document.getElementById("growthFilterRow"),
    growthStudentList: document.getElementById("growthStudentList"),
    growthDetailCol: document.getElementById("growthDetailCol"),
    upgradeModal: document.getElementById("upgradeModal"),
    upgradeOwnedCredits: document.getElementById("upgradeOwnedCredits"),
    upgradeOwnedEligma: document.getElementById("upgradeOwnedEligma"),
    upgradeSearchInput: document.getElementById("upgradeSearchInput"),
    upgradeFilterRow: document.getElementById("upgradeFilterRow"),
    upgradeStudentList: document.getElementById("upgradeStudentList"),
    upgradeDetailCol: document.getElementById("upgradeDetailCol"),
    btnGrantTestEligma: document.getElementById("btnGrantTestEligma"),
    hudPyroxeneOwned: document.getElementById("hudPyroxeneOwned"),
    hudPyroxene: document.getElementById("hudPyroxene"),
    hudTotalPulls: document.getElementById("hudTotalPulls"),
    hudSavedPyroxene: document.getElementById("hudSavedPyroxene"),
    btnOpenChargeModal: document.getElementById("btnOpenChargeModal"),
    hudThreeStarTotal: document.getElementById("hudThreeStarTotal"),
    hudThreeStarRate: document.getElementById("hudThreeStarRate"),
    hudThreeStarBreakdown: document.getElementById("hudThreeStarBreakdown"),
    heroSchool: document.getElementById("heroSchool"),
    heroName: document.getElementById("heroName"),
    heroQuote: document.getElementById("heroQuote"),
    heroDesc: document.getElementById("heroDesc"),
    heroPortrait: document.getElementById("heroPortrait"),
    heroIllustrator: document.getElementById("heroIllustrator"),
    firstBonusStatus: document.getElementById("firstBonusStatus"),
    includeLimitedToggle: document.getElementById("includeLimitedToggle"),
    useSfxToggle: document.getElementById("useSfxToggle"),
    useMotionToggle: document.getElementById("useMotionToggle"),
    useTicketToggle: document.getElementById("useTicketToggle"),
    btnRecruit1: document.getElementById("btnRecruit1"),
    btnRecruit10: document.getElementById("btnRecruit10"),
    btn10Cost: document.getElementById("btn10Cost"),
    btnReset: document.getElementById("btnReset"),
    resultSummaryLine: document.getElementById("resultSummaryLine"),
    resultEventBadges: document.getElementById("resultEventBadges"),
    resultsGrid: document.getElementById("resultsGrid"),
    threeStarRoster: document.getElementById("threeStarRoster"),
    rosterCountChip: document.getElementById("rosterCountChip"),
    elephTotalChip: document.getElementById("elephTotalChip"),
    resPickupEleph: document.getElementById("resPickupEleph"),
    resOtherEleph: document.getElementById("resOtherEleph"),
    resEligma: document.getElementById("resEligma"),
    resTicketsEarned: document.getElementById("resTicketsEarned"),
    recentRewardsList: document.getElementById("recentRewardsList"),
    eventLog: document.getElementById("eventLog"),
    logCountChip: document.getElementById("logCountChip"),
    toastContainer: document.getElementById("toastContainer"),
    ratesModal: document.getElementById("ratesModal"),
    mileageModal: document.getElementById("mileageModal"),
    mileageTableGrid: document.getElementById("mileageTableGrid"),
    pickupPickerModal: document.getElementById("pickupPickerModal"),
    pickupPickerTitle: document.getElementById("pickupPickerTitle"),
    pickupPickerModeBadge: document.getElementById("pickupPickerModeBadge"),
    pickupPickerDesc: document.getElementById("pickupPickerDesc"),
    pickupSearchInput: document.getElementById("pickupSearchInput"),
    pickupPickerCount: document.getElementById("pickupPickerCount"),
    pickupSchoolFilters: document.getElementById("pickupSchoolFilters"),
    pickupPickerGrid: document.getElementById("pickupPickerGrid"),
    archiveTicketModal: document.getElementById("archiveTicketModal"),
    archModalOwned10: document.getElementById("archModalOwned10"),
    archModalOwned1: document.getElementById("archModalOwned1"),
    btnClaimAllArchiveRewards: document.getElementById("btnClaimAllArchiveRewards"),
    btnResetArchiveClaims: document.getElementById("btnResetArchiveClaims"),
    btnGoToArchiveMode: document.getElementById("btnGoToArchiveMode"),
    archiveLevelClaimsGrid: document.getElementById("archiveLevelClaimsGrid"),
    archiveGuideClaimsGrid: document.getElementById("archiveGuideClaimsGrid"),
    customArchiveTicketForm: document.getElementById("customArchiveTicketForm"),
    customArchiveTicketType: document.getElementById("customArchiveTicketType"),
    customArchiveTicketQty: document.getElementById("customArchiveTicketQty"),
    chargeModal: document.getElementById("chargeModal"),
    chargeModalOwned: document.getElementById("chargeModalOwned"),
    shopVirtualKrw: document.getElementById("shopVirtualKrw"),
    btnResetShopLimits: document.getElementById("btnResetShopLimits"),
    customChargeForm: document.getElementById("customChargeForm"),
    customChargeInput: document.getElementById("customChargeInput"),
    studentModal: document.getElementById("studentModal"),
    studentModalTitle: document.getElementById("studentModalTitle"),
    studentModalImg: document.getElementById("studentModalImg"),
    studentModalStars: document.getElementById("studentModalStars"),
    studentModalName: document.getElementById("studentModalName"),
    studentModalQuote: document.getElementById("studentModalQuote"),
    studentVoiceBtn: document.getElementById("studentVoiceBtn"),
    studentLangKrBtn: document.getElementById("studentLangKrBtn"),
    studentLangJpBtn: document.getElementById("studentLangJpBtn"),
    studentVoiceStatus: document.getElementById("studentVoiceStatus"),
    studentModalCredit: document.getElementById("studentModalCredit"),
    // 가챠 연출 오버레이 요소
    gachaOverlay: document.getElementById("gachaOverlay"),
    gachaStagePill: document.getElementById("gachaStagePill"),
    gachaSkipBtn: document.getElementById("gachaSkipBtn"),
    gachaIntroStage: document.getElementById("gachaIntroStage"),
    introCaptionBar: document.getElementById("introCaptionBar"),
    gachaEnvelopeStage: document.getElementById("gachaEnvelopeStage"),
    aronaCompanion: document.getElementById("aronaCompanion"),
    planaCompanion: document.getElementById("planaCompanion"),
    aronaHearts: document.getElementById("aronaHearts"),
    planaHearts: document.getElementById("planaHearts"),
    aiDialogueBubble: document.getElementById("aiDialogueBubble"),
    gachaEnvelope: document.getElementById("gachaEnvelope"),
    envelopeRarityHint: document.getElementById("envelopeRarityHint"),
    signatureZone: document.getElementById("signatureZone"),
    signatureCanvas: document.getElementById("signatureCanvas"),
    signaturePlaceholder: document.getElementById("signaturePlaceholder"),
    gachaLaunchStage: document.getElementById("gachaLaunchStage"),
    launchCardsFan: document.getElementById("launchCardsFan"),
    gachaCutinStage: document.getElementById("gachaCutinStage"),
    cutinIntroRibbon: document.getElementById("cutinIntroRibbon"),
    cutinIntroEmblem: document.getElementById("cutinIntroEmblem"),
    cutinIntroQuote: document.getElementById("cutinIntroQuote"),
    cutinDupRewardPanel: document.getElementById("cutinDupRewardPanel"),
    cutinPortraitWrap: document.getElementById("cutinPortraitWrap"),
    cutinPortrait: document.getElementById("cutinPortrait"),
    cutinSchoolEmblem: document.getElementById("cutinSchoolEmblem"),
    cutinSchoolTag: document.getElementById("cutinSchoolTag"),
    cutinClub: document.getElementById("cutinClub"),
    cutinSquad: document.getElementById("cutinSquad"),
    cutinWeapon: document.getElementById("cutinWeapon"),
    cutinBirthday: document.getElementById("cutinBirthday"),
    cutinStars: document.getElementById("cutinStars"),
    cutinBadges: document.getElementById("cutinBadges"),
    cutinName: document.getElementById("cutinName"),
    cutinCv: document.getElementById("cutinCv"),
    cutinRewardBox: document.getElementById("cutinRewardBox"),
    cutinVoiceBtn: document.getElementById("cutinVoiceBtn"),
    cutinLangKrBtn: document.getElementById("cutinLangKrBtn"),
    cutinLangJpBtn: document.getElementById("cutinLangJpBtn"),
    cutinVoiceStatus: document.getElementById("cutinVoiceStatus"),
    cutinSpeakerPill: document.getElementById("cutinSpeakerPill"),
    cutinQuote: document.getElementById("cutinQuote"),
    cutinMeta: document.getElementById("cutinMeta"),
    cutinTapHint: document.getElementById("cutinTapHint"),
    gachaSummaryStage: document.getElementById("gachaSummaryStage"),
    summaryCardsGrid: document.getElementById("summaryCardsGrid"),
    summaryStackPill: document.getElementById("summaryStackPill"),
    summaryEligmaTotal: document.getElementById("summaryEligmaTotal"),
    summaryElephTotal: document.getElementById("summaryElephTotal"),
    gachaSummaryAgainBtn: document.getElementById("gachaSummaryAgainBtn"),
    gachaSummaryShareBtn: document.getElementById("gachaSummaryShareBtn"),
    gachaSummaryConfirmBtn: document.getElementById("gachaSummaryConfirmBtn"),
    shareModal: document.getElementById("shareModal"),
    shareModalTitle: document.getElementById("shareModalTitle"),
    shareSummaryPreview: document.getElementById("shareSummaryPreview"),
    shareUrlInput: document.getElementById("shareUrlInput"),
    btnCopyShareLink: document.getElementById("btnCopyShareLink"),
    btnNativeShare: document.getElementById("btnNativeShare"),
    btnDownloadSingleHtml: document.getElementById("btnDownloadSingleHtml"),
    shareQrPanel: document.getElementById("shareQrPanel"),
    shareQrImg: document.getElementById("shareQrImg"),
    shareQrHint: document.getElementById("shareQrHint"),
  };

  function showToast(title, message, variant = "blue") {
    const toast = document.createElement("div");
    toast.className = `ba-toast ${variant}`;
    toast.innerHTML = `<div class="toast-title">${escapeHtml(title)}</div><div class="toast-msg">${escapeHtml(message)}</div>`;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4500);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getNextMilestoneText(mileage) {
    for (const item of INITIAL_MILEAGE_REWARDS) {
      if (mileage < item.threshold) {
        const tag = item.tickets > 0 ? "10회 티켓" : "육성 재화";
        return `다음: ${item.threshold}회 (${tag})`;
      }
    }
    const nextRep = Math.floor(mileage / 20) * 20 + 20;
    return `반복 특전: ${nextRep}회`;
  }

  function renderAll() {
    renderHud();
    renderBanner();
    renderResults();
    renderRoster();
    renderResources();
    renderLogs();
    renderMileageTable();
  }

  function renderHud() {
    const banner = resolveActiveBanner(state);
    const mode = normalizeMode(banner.mode || state.recruitMode);
    const counterKey = modeCounterKey(mode);
    state[counterKey] = state.stack || 0;

    if (els.hudStackLabel) {
      els.hudStackLabel.textContent =
        mode === "archive"
          ? "아카이브 모집 포인트"
          : mode === "limited"
          ? "한정 모집 스택"
          : mode === "normal"
          ? "일반 모집 스택"
          : "특별 모집 스택";
    }
    els.hudStack.textContent = mode === "archive" ? `${state.stack} / 200 pt` : `${state.stack} / 200`;
    els.stackBarFill.style.width = `${Math.min(100, (state.stack / 200) * 100)}%`;
    if (els.hudDualStackSub) {
      els.hudDualStackSub.textContent = `페스 ${state.fesStack || 0} · 한정 ${state.limitedStack || 0} · 통상 ${state.normalStack || 0} · 아카이브 ${state.archivePoints || 0}pt`;
    }

    if (mode === "archive") {
      if (state.stack >= 200) {
        els.hudStackHint.textContent = "우측 '200pt 확정 교환' 버튼으로 대상 영입 가능!";
        els.stackStageBadge.textContent = "200pt 교환 가능";
        els.stackStageBadge.className = "stat-badge near-200";
      } else {
        els.hudStackHint.textContent = `아카이브 200pt 교환까지 ${200 - state.stack}회`;
        els.stackStageBadge.textContent = "포인트 누적";
        els.stackStageBadge.className = state.stack >= 100 ? "stat-badge near-100" : "stat-badge";
      }
    } else if (state.stack < 100) {
      els.hudStackHint.textContent = `100스택(★3 확정)까지 ${100 - state.stack}회`;
      els.stackStageBadge.textContent = "일반 구간";
      els.stackStageBadge.className = "stat-badge";
    } else {
      els.hudStackHint.textContent = `200스택(픽업 확정)까지 ${200 - state.stack}회`;
      els.stackStageBadge.textContent = "100스택 돌파";
      els.stackStageBadge.className = state.stack >= 180 ? "stat-badge near-200" : "stat-badge near-100";
    }

    els.hudMileage.textContent = state.mileage.toLocaleString("ko-KR");
    els.hudNextMilestone.textContent = getNextMilestoneText(state.mileage);
    els.hudTickets.textContent = `${state.ticketsOwned}장`;
    if (els.topbarTickets) {
      els.topbarTickets.textContent = `티켓 ${state.ticketsOwned}장`;
    }
    if (els.topbarArchiveTickets) {
      els.topbarArchiveTickets.textContent = `아카이브 10회 ${state.archiveTicket10 || 0} · 1회 ${state.archiveTicket1 || 0}`;
    }
    if (els.topbarEligma) {
      els.topbarEligma.textContent = (state.eligma || 0).toLocaleString("ko-KR");
    }
    if (els.topbarCredits) {
      els.topbarCredits.textContent = `${(state.credits || 0).toLocaleString("ko-KR")} C`;
    }
    if (els.upgradeModal && !els.upgradeModal.classList.contains("hidden")) {
      renderUpgradeModal();
    }
    if (els.growthModal && !els.growthModal.classList.contains("hidden")) {
      renderGrowthModal();
    }

    els.hudPyroxeneOwned.textContent = state.pyroxeneOwned.toLocaleString("ko-KR");
    els.hudPyroxeneOwned.classList.toggle("low", state.pyroxeneOwned < 1200);
    if (els.chargeModalOwned) {
      els.chargeModalOwned.textContent = state.pyroxeneOwned.toLocaleString("ko-KR");
    }
    els.hudPyroxene.textContent = `${state.pyroxeneSpent.toLocaleString("ko-KR")}개`;
    els.hudTotalPulls.textContent = `총 ${state.totalPulls.toLocaleString("ko-KR")}회`;
    els.hudSavedPyroxene.textContent = `${state.pyroxeneSaved.toLocaleString("ko-KR")}개`;

    const threeTotal = state.threeStarStats.total;
    const rate = state.totalPulls > 0 ? ((threeTotal / state.totalPulls) * 100).toFixed(2) : "0.00";
    els.hudThreeStarTotal.textContent = String(threeTotal);
    els.hudThreeStarRate.textContent = `${rate}%`;
    const limCount = state.threeStarStats.limited || 0;
    els.hudThreeStarBreakdown.textContent = `픽업 ${state.threeStarStats.pickup} · 페스 ${state.threeStarStats.fes_rerun} · 한정 ${limCount} · 통상 ${state.threeStarStats.standard}`;
    syncVoiceLangUi();
    renderShopState();
  }

  function formatVoiceStatusText(info, lang) {
    const res = resolveStudentVoice(info, lang);
    if (!res.url) return "음성 없음";
    if (lang === "kr") {
      return res.fallbackUsed ? "일본어 (한국어 미지원)" : "한국어 더빙";
    }
    return "일본어 음성";
  }

  function syncVoiceLangUi() {
    const lang = state.voiceLang === "jp" ? "jp" : "kr";
    document.querySelectorAll(".voice-lang-btn[data-voice-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.voiceLang === lang);
    });
  }

  function renderBanner() {
    const banner = resolveActiveBanner(state);
    const mode = normalizeMode(banner.mode || state.recruitMode);
    state.recruitMode = mode;

    els.heroSchool.textContent = banner.school;
    els.heroName.textContent = banner.name;
    els.heroQuote.textContent = `“${banner.quote}”`;
    els.heroDesc.textContent = banner.desc;
    els.heroIllustrator.textContent = `Illustrator: ${banner.illustrator}`;
    els.heroPortrait.src = portraitUrl(banner.schaleId);
    els.heroPortrait.alt = `${banner.name} 일러스트`;

    if (els.resPickupElephIcon) {
      els.resPickupElephIcon.onerror = () => {
        els.resPickupElephIcon.src = ELEPH_ICON_URL;
      };
      els.resPickupElephIcon.src = elephItemUrl(banner.elephIcon);
      els.resPickupElephIcon.alt = `${banner.name}의 엘레프`;
    }

    const showcaseStage = document.querySelector(".showcase-art-stage");
    if (showcaseStage) {
      showcaseStage.classList.toggle("normal-mode", mode === "normal");
      showcaseStage.classList.toggle("limited-mode", mode === "limited");
      showcaseStage.classList.toggle("archive-mode", mode === "archive");
    }
    if (els.heroRatePill) {
      els.heroRatePill.textContent =
        mode === "archive"
          ? "아카이브 모집 ★3 3.0% (대상 선택)"
          : mode === "limited"
          ? "한정 픽업 ★3 확률 3.0%"
          : mode === "normal"
          ? "통상 픽업 ★3 확률 3.0%"
          : "5th FES ★3 확률 2배 (6.0%)";
      els.heroRatePill.className =
        mode === "archive"
          ? "ba-pill archive-mode"
          : mode === "limited"
          ? "ba-pill limited-mode"
          : mode === "normal"
          ? "ba-pill normal-mode"
          : "ba-pill fes";
    }
    if (els.heroStackRulePill) {
      els.heroStackRulePill.textContent =
        mode === "archive" ? "아카이브 200pt 직접 교환" : "100스택 3성 · 200스택 확정";
    }
    if (els.showcaseModeTitle) {
      els.showcaseModeTitle.textContent =
        mode === "archive"
          ? "아카이브 모집 (ARCHIVE)"
          : mode === "limited"
          ? "한정 픽업 모집 (LIMITED)"
          : mode === "normal"
          ? "통상 픽업 모집"
          : "특별 페스(Fes) 모집";
    }
    if (els.showcasePeriod) {
      els.showcasePeriod.textContent =
        mode === "archive"
          ? "상시 개방 · 38명 대상 자유 선택"
          : mode === "limited"
          ? "커스텀 한정 픽업 선택 가능"
          : mode === "normal"
          ? "2026.12.08(11:00)~12.22(10:59)까지"
          : "2026.11.17(11:00)~11.24(10:59)까지";
    }
    if (els.nextRailLabel) {
      els.nextRailLabel.innerHTML =
        mode === "archive"
          ? "ARCHIVE<br /><strong>SELECT</strong>"
          : mode === "limited"
          ? "LIMITED<br /><strong>PICK UP</strong>"
          : mode === "normal"
          ? "통상<br /><strong>PICK UP</strong>"
          : "FES<br /><strong>PICK UP</strong>";
    }
    const disableLimitedOpt = mode === "normal" || mode === "archive";
    if (els.includeLimitedWrap) {
      els.includeLimitedWrap.style.opacity = disableLimitedOpt ? "0.48" : "1";
      els.includeLimitedWrap.title =
        mode === "archive"
          ? "아카이브 모집에는 구형 아카이브 풀 38종만 등장합니다."
          : mode === "normal"
          ? "통상 픽업 모집에는 페스/한정 캐릭터가 포함되지 않습니다."
          : "";
    }
    if (els.includeLimitedToggle) {
      els.includeLimitedToggle.disabled = disableLimitedOpt;
    }

    if (els.btnPickCustomStudent) {
      els.btnPickCustomStudent.textContent =
        mode === "archive"
          ? "🎯 아카이브 대상 변경 (38종)"
          : mode === "limited"
          ? "🎯 한정 픽업 직접 선택"
          : mode === "normal"
          ? "🎯 통상 픽업 직접 선택"
          : "🎯 페스 학생 직접 선택 (16종)";
    }
    if (els.btnRailCustomPick) {
      const isCustomBanner = !BANNERS[banner.id];
      els.btnRailCustomPick.classList.toggle("active", isCustomBanner);
      if (els.railCustomPickLabel) {
        els.railCustomPickLabel.textContent = isCustomBanner ? `선택: ${banner.name}` : "직접 픽업 선택";
      }
    }
    if (els.btnOpenArchiveTicketBtn) {
      els.btnOpenArchiveTicketBtn.classList.toggle("hidden", mode !== "archive");
    }
    if (els.btnArchiveExchange) {
      els.btnArchiveExchange.classList.toggle("hidden", mode !== "archive");
      const pts = state.archivePoints || 0;
      els.btnArchiveExchange.disabled = pts < 200;
      els.btnArchiveExchange.textContent =
        pts >= 200 ? `✨ 200pt 확정 교환 (${banner.name})` : `✨ 교환 ${pts}/200pt`;
    }

    document.querySelectorAll(".recruit-mode-tab").forEach((tab) => {
      const isModeActive = tab.dataset.recruitMode === mode;
      tab.classList.toggle("active", isModeActive);
      tab.setAttribute("aria-selected", String(isModeActive));
    });

    const bonusKey = banner.id || `sid_${banner.schaleId}`;
    const claimed = Boolean(state.firstPickupObtained[bonusKey]);
    if (claimed) {
      els.firstBonusStatus.textContent = "초회 보너스 수령 완료 (전용 엘레프 100개 지급됨)";
      els.firstBonusStatus.className = "first-bonus-tag claimed";
    } else {
      els.firstBonusStatus.textContent = "초회 보너스: 미획득 (최초 획득 시 엘레프 100개)";
      els.firstBonusStatus.className = "first-bonus-tag";
    }

    document.querySelectorAll(".rail-banner-btn").forEach((btn) => {
      const btnMode = normalizeMode(btn.dataset.mode);
      btn.classList.toggle("mode-hidden", btnMode !== mode);
      const isActive = btn.dataset.banner === banner.id;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    const preferTicket = els.useTicketToggle.checked;
    if (mode === "archive") {
      if (els.btn1Cost) {
        if (preferTicket && (state.archiveTicket1 || 0) > 0) {
          els.btn1Cost.innerHTML = `<img class="btn-gem-icon" src="${ARCHIVE_TICKET_1_ICON_URL}" alt="" /> 아카이브 1회 티켓 (${state.archiveTicket1}장)`;
        } else {
          els.btn1Cost.innerHTML = `<img class="btn-gem-icon" src="${GEM_ICON_URL}" alt="" /> 청휘석 120`;
        }
      }
      if (preferTicket && (state.archiveTicket10 || 0) > 0) {
        els.btnRecruit10.classList.add("using-ticket");
        els.btn10Cost.innerHTML = `<img class="btn-gem-icon" src="${ARCHIVE_TICKET_10_ICON_URL}" alt="" /> 아카이브 10회 티켓 사용 (보유 ${state.archiveTicket10}장)`;
      } else if (preferTicket && (state.archiveTicket1 || 0) >= 10) {
        els.btnRecruit10.classList.add("using-ticket");
        els.btn10Cost.innerHTML = `<img class="btn-gem-icon" src="${ARCHIVE_TICKET_1_ICON_URL}" alt="" /> 1회 티켓 ×10장 사용 (보유 ${state.archiveTicket1}장)`;
      } else {
        els.btnRecruit10.classList.remove("using-ticket");
        els.btn10Cost.innerHTML = `<img class="btn-gem-icon" src="${GEM_ICON_URL}" alt="" /> 청휘석 1,200`;
      }
    } else {
      if (els.btn1Cost) {
        els.btn1Cost.innerHTML = `<img class="btn-gem-icon" src="${GEM_ICON_URL}" alt="" /> 청휘석 120`;
      }
      const useTicket = preferTicket && state.ticketsOwned > 0;
      if (useTicket) {
        els.btnRecruit10.classList.add("using-ticket");
        els.btn10Cost.textContent = `보너스 10회 티켓 1장 사용 (보유 ${state.ticketsOwned}장)`;
      } else {
        els.btnRecruit10.classList.remove("using-ticket");
        els.btn10Cost.innerHTML = `<img class="btn-gem-icon" src="${GEM_ICON_URL}" alt="" /> 청휘석 1,200`;
      }
    }
  }

  function buildPullCardsHtml(batch, animate = true) {
    return batch.cards
      .map((card, idx) => {
        const stars = "★".repeat(card.rarity);
        const tags = [];

        if (card.category === "pickup") {
          tags.push(`<span class="card-tag pickup">신규 픽업</span>`);
        } else if (card.category === "fes_rerun") {
          tags.push(`<span class="card-tag fes">복각 페스</span>`);
        } else if (card.category === "limited") {
          tags.push(`<span class="card-tag limited">한정 3성</span>`);
        }

        if (card.triggerType === "stack_100") {
          tags.push(`<span class="card-tag pity">100스택</span>`);
        } else if (card.triggerType === "stack_200") {
          tags.push(`<span class="card-tag pity">200스택 확정</span>`);
        } else if (card.triggerType === "archive_200") {
          tags.push(`<span class="card-tag pity">아카이브 교환</span>`);
        } else if (card.triggerType === "tenth_slot") {
          tags.push(`<span class="card-tag">10회 보정</span>`);
        }

        if (card.isFirstPickupBonus) {
          tags.push(`<span class="card-tag new-bonus">초회 엘레프 +100</span>`);
        } else if (card.isFirstAcquire) {
          tags.push(`<span class="card-tag new-bonus">NEW</span>`);
        }

        if (card.elephGain > 0 && !card.isFirstPickupBonus) {
          tags.push(`<span class="card-tag eleph">엘레프 +${card.elephGain}</span>`);
        }
        if (card.eligmaGain > 0) {
          tags.push(`<span class="card-tag eligma"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> 엘리그마 +${card.eligmaGain}</span>`);
        }

        const stackText =
          card.mode === "archive"
            ? card.triggerType === "archive_200"
              ? "200pt 확정 교환 완료"
              : `아카이브 ${card.stackAfter} / 200 pt`
            : card.stackReset
            ? `스택 ${card.stackAtRoll} → 0 초기화`
            : `스택 ${card.stackAfter} / 200`;

        const imgHtml = card.schaleId
          ? `<img class="card-portrait-img" src="${collectionUrl(card.schaleId)}" alt="${escapeHtml(card.name)}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><span class="card-portrait-fallback" style="display:none">${escapeHtml(card.name.charAt(0))}</span>`
          : `<span class="card-portrait-fallback">${escapeHtml(card.name.charAt(0))}</span>`;

        const delayStyle = animate ? `style="animation-delay: ${idx * 45}ms"` : "";

        return `
          <div class="pull-card rarity-${card.rarity}" data-student-name="${escapeHtml(card.name)}" data-rarity="${card.rarity}" ${delayStyle}>
            <div class="card-top">
              <span class="card-stars">${stars}</span>
              <span class="card-slot-info">#${card.pullNumber}</span>
            </div>
            <div class="card-portrait-wrap">${imgHtml}</div>
            <div class="card-name">${escapeHtml(card.name)}</div>
            <div class="card-tags">${tags.join("")}</div>
            <div class="card-stack-foot ${card.stackReset ? "reset" : ""}">${stackText}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderResults() {
    const batch = state.lastBatch;
    if (!batch) {
      els.resultSummaryLine.textContent = "모집 버튼을 눌러 페스 모집을 시작하세요. (카드 클릭 시 스탠딩 일러스트 확인)";
      els.resultEventBadges.innerHTML = "";
      els.resultsGrid.className = "cards-grid";
      els.resultsGrid.innerHTML = `
        <div class="empty-results">
          <div class="schale-whale-envelope" aria-hidden="true">
            <div class="whale-flap"></div>
            <div class="whale-seal">🐳</div>
            <div class="whale-barcode">||| || |||</div>
          </div>
          <p>아로나와 프라나가 샬레(S.C.H.A.L.E.) 모집 서류를 준비하고 있습니다.<br /><strong>1회 모집</strong> 또는 <strong>10회 모집</strong>을 눌러보세요!</p>
        </div>
      `;
      return;
    }

    const threeCount = batch.cards.filter((c) => c.rarity === 3).length;
    const pickupCount = batch.cards.filter((c) => c.category === "pickup").length;
    const batchEligma = batch.cards.reduce((s, c) => s + (c.eligmaGain || 0), 0);
    const batchEleph = batch.cards.reduce((s, c) => s + (c.elephGain || 0), 0);
    const costLabel =
      batch.usedTicketType === "archive_10"
        ? "아카이브 10회 티켓 1장 사용 (청휘석 0)"
        : batch.usedTicketType === "archive_1_x10"
        ? "아카이브 1회 티켓 10장 사용 (청휘석 0)"
        : batch.usedTicketType === "archive_1"
        ? "아카이브 1회 티켓 1장 사용 (청휘석 0)"
        : batch.usedTicket
        ? "보너스 10회 티켓 사용 (청휘석 0)"
        : batch.isExchange
        ? "아카이브 200pt 확정 교환 (청휘석 0)"
        : `청휘석 ${batch.cost.toLocaleString("ko-KR")}개 소모`;
    els.resultSummaryLine.textContent = `${batch.count}회 모집 결과 · ★3 ${threeCount}명 · ${costLabel}`;

    const badges = [];
    if (pickupCount > 0) {
      badges.push(`<span class="event-chip pink">신규 픽업 ${pickupCount}명 · 스택 초기화</span>`);
    }
    if (batchEligma > 0) {
      badges.push(`<span class="event-chip"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> 엘리그마 +${batchEligma} · 엘레프 +${batchEleph}</span>`);
    }
    if (batch.cards.some((c) => c.triggerType === "stack_100")) {
      badges.push(`<span class="event-chip gold">100스택 발동</span>`);
    }
    if (batch.cards.some((c) => c.triggerType === "stack_200")) {
      badges.push(`<span class="event-chip pink">200스택 천장 확정</span>`);
    }
    if (batch.rewards.length > 0) {
      badges.push(`<span class="event-chip blue">마일리지 보상 ${batch.rewards.length}건 달성</span>`);
    }
    els.resultEventBadges.innerHTML = badges.join("");

    els.resultsGrid.className = batch.count === 1 ? "cards-grid single-mode" : "cards-grid";
    els.resultsGrid.innerHTML = buildPullCardsHtml(batch, true);
  }

  function renderRoster() {
    const items = Object.values(state.obtained3Stars);
    const filtered = items.filter((item) => state.rosterFilter === "all" || item.category === state.rosterFilter);

    const priority = { pickup: 0, fes_rerun: 1, limited: 2, standard: 3 };
    filtered.sort((a, b) => (priority[a.category] ?? 9) - (priority[b.category] ?? 9) || b.count - a.count || a.name.localeCompare(b.name, "ko"));

    els.rosterCountChip.textContent = `${items.length}종 / 총 ${state.threeStarStats.total}명`;

    if (filtered.length === 0) {
      els.threeStarRoster.innerHTML = `<div class="empty-side">해당 분류의 ★3 학생이 없습니다.</div>`;
      return;
    }

    els.threeStarRoster.innerHTML = filtered
      .map((item) => {
        const meta = STUDENT_BY_NAME[item.name] || {};
        const sid = item.schaleId || meta.schaleId;
        const lv = (state.studentStars && state.studentStars[item.name]) || 3;
        const lvTag = lv > 3 ? ` · ${formatUpgradeLevelLabel(lv)}` : "";
        const thumb = sid
          ? `<img class="roster-thumb" src="${collectionUrl(sid)}" alt="${escapeHtml(item.name)}" loading="lazy" />`
          : "";
        return `
          <div class="roster-item ${item.category}" data-student-name="${escapeHtml(item.name)}" data-rarity="${Math.min(5, lv)}">
            <div class="roster-left">
              ${thumb}
              <span class="roster-cat ${item.category}">${categoryLabel(item.category)}</span>
              <span class="roster-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}${lvTag}</span>
            </div>
            <span class="roster-count">×${item.count}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderResources() {
    const totalEleph = state.pickupEleph + state.otherEleph;
    els.elephTotalChip.textContent = `엘레프 ${totalEleph.toLocaleString("ko-KR")}개`;
    els.resPickupEleph.textContent = `${state.pickupEleph.toLocaleString("ko-KR")}개`;
    els.resOtherEleph.textContent = `${state.otherEleph.toLocaleString("ko-KR")}개`;
    els.resEligma.textContent = `${state.eligma.toLocaleString("ko-KR")}개`;
    els.resTicketsEarned.textContent = `${state.ticketsEarned}장`;

    if (state.recentRewards.length === 0) {
      els.recentRewardsList.innerHTML = `<div class="empty-side small">마일리지 달성 보상이 여기에 기록됩니다.</div>`;
    } else {
      els.recentRewardsList.innerHTML = state.recentRewards
        .slice(0, 10)
        .map((rw) => {
          const fallbackIcon = rw.tickets > 0 ? TICKET_10_ICON_URL : rw.type === "eligma" ? ELIGMA_ICON_URL : ELEPH_ICON_URL;
          const iconSrc = rw.icon || fallbackIcon;
          return `
            <div class="log-entry reward">
              <img class="reward-item-icon" src="${iconSrc}" alt="" />
              <span><strong>[${rw.threshold}pt]</strong> ${escapeHtml(rw.label)}</span>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderLogs() {
    els.logCountChip.textContent = `${state.logs.length}건`;
    if (state.logs.length === 0) {
      els.eventLog.innerHTML = `<div class="empty-side small">최근 모집 및 스택 초기화 기록이 표시됩니다.</div>`;
      return;
    }
    els.eventLog.innerHTML = state.logs
      .map((log) => `<div class="log-entry ${log.kind}">${escapeHtml(log.message)}</div>`)
      .join("");
  }

  function renderMileageTable() {
    els.mileageTableGrid.innerHTML = INITIAL_MILEAGE_REWARDS.map((item) => {
      const claimed = state.claimedMilestones.includes(item.threshold);
      const classes = ["mileage-cell"];
      if (item.tickets > 0) classes.push("ticket");
      if (claimed) classes.push("claimed");
      return `
        <div class="${classes.join(" ")}">
          <div class="mileage-cell-top">
            <span>${item.threshold} 마일리지</span>
            <span>${claimed ? "수령 완료" : item.tickets > 0 ? "티켓 페이백" : "재화"}</span>
          </div>
          <div class="mileage-cell-reward-row">
            <img class="reward-item-icon" src="${item.icon}" alt="" loading="lazy" />
            <div class="mileage-cell-reward">${escapeHtml(item.label)}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  let currentModalStudent = null;

  function openStudentModal(name, rarity = 3) {
    const info = STUDENT_BY_NAME[name];
    if (!info) return;
    currentModalStudent = info;
    const curStar = (state.studentStars && state.studentStars[name]) || Number(rarity) || 3;
    els.studentModalTitle.textContent = `${name} 일러스트`;
    els.studentModalImg.src = portraitUrl(info.schaleId);
    els.studentModalImg.alt = `${name} 스탠딩 일러스트`;
    els.studentModalStars.textContent = curStar >= 5 ? `★★★★★ (전무★${curStar - 4})` : "★".repeat(curStar);
    els.studentModalName.textContent = name;
    els.studentModalQuote.textContent = info.quote ? `“${info.quote}”` : "샬레 학생 모집 명단에 등록된 학생입니다.";
    syncVoiceLangUi();
    const resolved = resolveStudentVoice(info, state.voiceLang || "kr");
    if (els.studentVoiceBtn) {
      els.studentVoiceBtn.dataset.voice = info.voice || "";
      els.studentVoiceBtn.dataset.voiceKr = info.voiceKr || "";
      els.studentVoiceBtn.dataset.resolvedUrl = resolved.url || "";
      els.studentVoiceBtn.disabled = !resolved.url;
    }
    if (els.studentVoiceStatus) {
      els.studentVoiceStatus.textContent = formatVoiceStatusText(info, state.voiceLang || "kr");
    }
    els.studentModalCredit.innerHTML = `
      ${info.illustrator ? `<div>Illustrator: <strong>${escapeHtml(info.illustrator)}</strong></div>` : ""}
      <div>출처: <a href="https://schaledb.com" target="_blank" rel="noopener noreferrer">SchaleDB</a> &amp; <a href="https://blue-utils.me/tool/voice" target="_blank" rel="noopener noreferrer">Blue-Utils</a> (ID: ${info.schaleId})</div>
    `;
    els.studentModal.classList.remove("hidden");
    if (resolved.url) {
      BaSoundEngine.playStudentVoice(info, state.voiceLang || "kr");
    }
  }

  // ---------------- 블루 아카이브 인게임 스타일 효과음 엔진 (FM Bell + Reverb + 공식 학생 음성) ----------------
  const BaSoundEngine = (() => {
    let ctx = null;
    let masterGain = null;
    let reverbNode = null;
    let reverbGain = null;
    let lastDrawSfxAt = 0;
    let currentVoiceAudio = null;

    function isEnabled() {
      return !els.useSfxToggle || els.useSfxToggle.checked;
    }

    function createReverbImpulse(c, seconds = 1.4, decay = 3.2) {
      const len = Math.floor(c.sampleRate * seconds);
      const buf = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const env = Math.pow(1 - i / len, decay);
          data[i] = (Math.random() * 2 - 1) * env;
        }
      }
      return buf;
    }

    function ensureContext() {
      if (!isEnabled()) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) {
        ctx = new AudioCtx();
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -14;
        compressor.ratio.value = 4;
        compressor.connect(ctx.destination);

        masterGain = ctx.createGain();
        masterGain.gain.value = 0.34;
        masterGain.connect(compressor);

        // 싯딤의 상자 공간감용 유리질 리버브 버스
        reverbNode = ctx.createConvolver();
        reverbNode.buffer = createReverbImpulse(ctx, 1.35, 3.4);
        const dampFilter = ctx.createBiquadFilter();
        dampFilter.type = "lowpass";
        dampFilter.frequency.value = 5200;
        reverbGain = ctx.createGain();
        reverbGain.gain.value = 0.28;
        reverbNode.connect(dampFilter);
        dampFilter.connect(reverbGain);
        reverbGain.connect(compressor);
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    // 맑은 유리/크리스탈 FM 벨 (블루아카이브 특유의 투명한 전자음 질감)
    function fmBell(freq, delay, duration, peak = 0.24, modRatio = 2.0, modIndex = 1.8, sendWet = true) {
      const c = ensureContext();
      if (!c) return;
      const now = c.currentTime + delay;

      const carrier = c.createOscillator();
      const mod = c.createOscillator();
      const modGain = c.createGain();
      const env = c.createGain();

      carrier.type = "sine";
      carrier.frequency.setValueAtTime(freq, now);

      mod.type = "sine";
      mod.frequency.setValueAtTime(freq * modRatio, now);
      modGain.gain.setValueAtTime(freq * modIndex, now);
      modGain.gain.exponentialRampToValueAtTime(Math.max(1, freq * 0.08), now + Math.min(0.18, duration * 0.6));

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(env);
      env.connect(masterGain);
      if (sendWet && reverbNode) {
        env.connect(reverbNode);
      }

      carrier.start(now);
      mod.start(now);
      carrier.stop(now + duration + 0.03);
      mod.stop(now + duration + 0.03);
    }

    // 부드러운 신스 패드 스웰
    function padNote(freq, delay, duration, peak = 0.12) {
      const c = ensureContext();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const filter = c.createBiquadFilter();
      const env = c.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(3400, now + duration * 0.4);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + Math.min(0.18, duration * 0.3));
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(masterGain);
      if (reverbNode) env.connect(reverbNode);

      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    // 공기감 있는 전자 스윕 / 봉인 해제 효과
    function airSweep(delay, duration, startFreq, endFreq, peak = 0.16) {
      const c = ensureContext();
      if (!c) return;
      const len = Math.max(1, Math.floor(c.sampleRate * duration));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const src = c.createBufferSource();
      src.buffer = buf;

      const now = c.currentTime + delay;
      const filter = c.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 2.4;
      filter.frequency.setValueAtTime(startFreq, now);
      filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

      const env = c.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(env);
      env.connect(masterGain);
      if (reverbNode) env.connect(reverbNode);
      src.start(now);
      src.stop(now + duration + 0.02);
    }

    return {
      playUiClick() {
        fmBell(1318.51, 0, 0.08, 0.18, 2.0, 0.9, false);
        fmBell(1760.0, 0.028, 0.09, 0.14, 2.0, 0.7, false);
      },
      playIntroSequence(hasThreeStar) {
        // 1s~6s 인트로 차임: 등장 스윕 -> 봉투 스파클 -> 하트 토스 -> 서류 락온
        airSweep(0, 0.25, 650, 2600, 0.11);
        fmBell(880.0, 1.05, 0.36, 0.14, 2.0, 0.9, true);
        fmBell(1174.66, 1.15, 0.42, 0.15, 2.0, 1.0, true);
        if (hasThreeStar) {
          fmBell(1760.0, 1.25, 0.52, 0.16, 2.5, 1.2, true);
        }
        fmBell(1318.51, 2.65, 0.4, 0.14, 2.0, 1.0, true);
        fmBell(1567.98, 2.75, 0.48, 0.15, 2.0, 1.1, true);
        airSweep(3.9, 0.3, 1200, 5200, 0.16);
      },
      playEnvelopeAppear(hasThreeStar) {
        // 싯딤의 상자 아로나 태블릿 부팅 차임 (맑은 Dmaj9)
        airSweep(0, 0.22, 900, 3200, 0.12);
        fmBell(587.33, 0.02, 0.35, 0.16, 2.0, 1.2);
        fmBell(880.0, 0.08, 0.38, 0.18, 2.0, 1.0);
        fmBell(1318.51, 0.14, 0.45, 0.16, 2.0, 0.9);
        fmBell(1479.98, 0.2, 0.55, 0.15, 2.0, 0.8);
        if (hasThreeStar) {
          // 프라나 + ★3 반응 하이 스파클
          fmBell(1760.0, 0.28, 0.55, 0.18, 3.0, 1.4);
          fmBell(2217.46, 0.34, 0.62, 0.16, 2.0, 1.2);
          fmBell(2637.02, 0.4, 0.7, 0.14, 2.0, 1.0);
        }
      },
      playSignatureStroke() {
        const nowMs = Date.now();
        if (nowMs - lastDrawSfxAt < 75) return;
        lastDrawSfxAt = nowMs;
        // 맑은 디지털 펜 터치 반짝임
        const notes = [1760, 1975.5, 2217.5, 2637];
        const f = notes[Math.floor(Math.random() * notes.length)];
        fmBell(f, 0, 0.08, 0.08, 2.0, 0.5, true);
      },
      playEnvelopeOpen(hasThreeStar) {
        // 봉인 해제 전자 스냅 + 빛줄기 스윕
        fmBell(440.0, 0, 0.09, 0.22, 1.5, 2.5, false);
        airSweep(0.02, 0.32, 1200, 6200, 0.22);

        if (hasThreeStar) {
          // 블루아카이브 핑크 봉투 영롱한 크리스탈 하프 글리산도 + 패드 스웰
          padNote(293.66, 0.05, 1.25, 0.11); // D4
          padNote(440.0, 0.08, 1.25, 0.09);  // A4
          padNote(554.37, 0.1, 1.25, 0.08);  // C#5
          const harp = [587.33, 659.25, 739.99, 880.0, 1108.73, 1174.66, 1479.98, 1760.0, 2349.32];
          harp.forEach((f, i) => {
            fmBell(f, 0.06 + i * 0.036, 0.65, 0.22, 2.0, 1.4, true);
          });
        } else {
          // 일반 블루 봉투 맑은 차임
          const blueChord = [587.33, 739.99, 880.0, 1174.66];
          blueChord.forEach((f, i) => {
            fmBell(f, 0.05 + i * 0.045, 0.42, 0.18, 2.0, 1.0, true);
          });
        }
      },
      playStudentCutin(rarity, isPickup) {
        if (rarity === 3) {
          this.playThreeStarCutin(isPickup);
          return;
        }
        if (rarity === 2) {
          airSweep(0, 0.14, 1500, 4200, 0.12);
          fmBell(880.0, 0.01, 0.25, 0.16, 2.0, 1.0, true);
          fmBell(1174.66, 0.05, 0.28, 0.15, 2.0, 0.9, true);
          return;
        }
        fmBell(783.99, 0, 0.16, 0.12, 2.0, 0.6, true);
        fmBell(1046.5, 0.04, 0.18, 0.1, 2.0, 0.5, true);
      },
      playHeadpat() {
        fmBell(1318.51, 0, 0.14, 0.15, 2.0, 0.8, true);
        fmBell(1567.98, 0.05, 0.18, 0.14, 2.0, 0.7, true);
      },
      playThreeStarCutin(isPickup) {
        // ★3 등장 임팩트 + 반짝이는 스탠딩 컷인 팡파레
        const c = ensureContext();
        if (!c) return;
        const now = c.currentTime;
        // 부드러운 서브 임팩트
        const sub = c.createOscillator();
        const subGain = c.createGain();
        sub.type = "sine";
        sub.frequency.setValueAtTime(140, now);
        sub.frequency.exponentialRampToValueAtTime(48, now + 0.28);
        subGain.gain.setValueAtTime(0.32, now);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
        sub.connect(subGain);
        subGain.connect(masterGain);
        sub.start(now);
        sub.stop(now + 0.35);

        airSweep(0, 0.26, 2000, 7500, 0.2);
        padNote(440.0, 0.04, 1.1, 0.1);
        padNote(554.37, 0.06, 1.1, 0.09);

        const fanfare = [880.0, 1108.73, 1318.51, 1661.22, 1975.53];
        fanfare.forEach((f, i) => fmBell(f, 0.04 + i * 0.042, 0.72, 0.21, 2.0, 1.3, true));
        if (isPickup) {
          fmBell(2217.46, 0.24, 0.85, 0.2, 2.0, 1.5, true);
          fmBell(2637.02, 0.3, 0.9, 0.18, 2.0, 1.3, true);
        }
      },
      playResultCards(cards) {
        cards.forEach((card, idx) => {
          const d = idx * 0.045;
          if (card.rarity === 3) {
            fmBell(1318.51, d, 0.36, 0.2, 2.0, 1.3, true);
            fmBell(1760.0, d + 0.035, 0.42, 0.18, 2.0, 1.1, true);
          } else if (card.rarity === 2) {
            fmBell(1046.5, d, 0.16, 0.12, 2.0, 0.8, false);
          } else {
            fmBell(783.99, d, 0.07, 0.07, 2.0, 0.4, false);
          }
        });
      },
      playPyroxeneCharge() {
        const notes = [880.0, 1108.73, 1318.51, 1760.0];
        notes.forEach((f, i) => fmBell(f, i * 0.055, 0.36, 0.2, 2.0, 1.1, true));
      },
      playReset() {
        this.stopStudentVoice();
        fmBell(783.99, 0, 0.12, 0.14, 2.0, 0.6, false);
        fmBell(587.33, 0.06, 0.16, 0.12, 2.0, 0.5, false);
      },
      stopStudentVoice() {
        if (currentVoiceAudio) {
          try {
            currentVoiceAudio.pause();
            currentVoiceAudio.currentTime = 0;
          } catch {
            // ignore audio stop errors
          }
          currentVoiceAudio = null;
        }
      },
      playStudentVoice(infoOrPath, preferredLang = "kr") {
        this.stopStudentVoice();
        if (!isEnabled() || !infoOrPath) return "";
        const resolved =
          typeof infoOrPath === "string"
            ? { url: voiceUrl(infoOrPath), fallbackUrl: "" }
            : resolveStudentVoice(infoOrPath, preferredLang);
        if (!resolved.url) return "";
        try {
          const audio = new Audio(resolved.url);
          audio.volume = 0.72;
          let triedFallback = false;
          audio.addEventListener("error", () => {
            if (!triedFallback && resolved.fallbackUrl && currentVoiceAudio === audio) {
              triedFallback = true;
              audio.src = resolved.fallbackUrl;
              const fp = audio.play();
              if (fp && typeof fp.catch === "function") fp.catch(() => {});
            }
          });
          currentVoiceAudio = audio;
          const p = audio.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {});
          }
        } catch {
          // ignore autoplay restriction in headless/unfocused environments
        }
        return resolved.url;
      },
    };
  })();

  // ---------------- 인게임 가챠 연출 모션 컨트롤러 (아로나 & 프라나) ----------------
  let activeMotion = null;

  function clearSignatureCanvas() {
    const ctx = els.signatureCanvas.getContext("2d");
    ctx.clearRect(0, 0, els.signatureCanvas.width, els.signatureCanvas.height);
    els.signaturePlaceholder.style.display = "block";
  }

  function getCanvasCoords(e) {
    const rect = els.signatureCanvas.getBoundingClientRect();
    const scaleX = els.signatureCanvas.width / (rect.width || 1);
    const scaleY = els.signatureCanvas.height / (rect.height || 1);
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function spawnPatHearts(container) {
    if (!container) return;
    const symbols = ["♥", "♪", "♥"];
    symbols.forEach((sym, i) => {
      const span = document.createElement("span");
      span.className = "pat-heart";
      span.textContent = sym;
      span.style.left = `${20 + i * 38 + (Math.random() * 14 - 7)}px`;
      span.style.animationDelay = `${i * 70}ms`;
      container.appendChild(span);
      setTimeout(() => span.remove(), 950);
    });
  }

  function playGachaMotion(batch, onComplete) {
    if (activeMotion) {
      finishGachaMotion(true);
    }

    const hasThreeStar = batch.cards.some((c) => c.rarity === 3);
    const allCards = batch.cards;

    // 가챠 연출 2.0 등장 패턴: ★3 포함 시 합동/프라나 중심, 일반은 아로나/프라나/합동 랜덤
    const modeRoll = Math.random();
    const companionMode = hasThreeStar
      ? modeRoll < 0.72
        ? "duo"
        : "plana"
      : modeRoll < 0.45
      ? "arona"
      : modeRoll < 0.75
      ? "duo"
      : "plana";

    els.aronaCompanion.classList.toggle("hidden-companion", companionMode === "plana");
    els.planaCompanion.classList.toggle("hidden-companion", companionMode === "arona");

    els.gachaOverlay.classList.remove("hidden");
    els.gachaOverlay.classList.toggle("has-three-star", hasThreeStar);
    els.gachaOverlay.dataset.companion = companionMode;
    if (els.introCaptionBar) {
      els.introCaptionBar.textContent =
        companionMode === "plana"
          ? "SHITTIM CHEST · 프라나가 모집 서류를 준비하고 있습니다 (클릭 시 바로 결재 서명으로 이동)"
          : companionMode === "duo"
          ? "SHITTIM CHEST · 아로나와 프라나가 함께 모집 서류를 준비하고 있습니다 (클릭 시 바로 결재 서명으로 이동)"
          : "SHITTIM CHEST · 아로나가 모집 서류를 준비하고 있습니다 (클릭 시 바로 결재 서명으로 이동)";
    }
    if (els.gachaIntroStage) {
      els.gachaIntroStage.classList.remove("hidden");
      els.gachaIntroStage.dataset.introPhase = "popup";
      els.gachaEnvelopeStage.classList.add("hidden");
    } else {
      els.gachaEnvelopeStage.classList.remove("hidden");
    }
    els.gachaLaunchStage.classList.add("hidden");
    els.gachaCutinStage.classList.add("hidden");
    els.gachaSummaryStage.classList.add("hidden");
    if (els.cutinIntroRibbon) els.cutinIntroRibbon.classList.add("hidden");
    els.gachaEnvelope.classList.remove("opening");

    els.gachaStagePill.textContent = hasThreeStar
      ? "★3 RECRUITMENT SIGNAL · SHITTIM CHEST 2.0"
      : "SHITTIM CHEST 2.0 · RECRUITMENT";
    els.envelopeRarityHint.textContent = hasThreeStar
      ? "★3 보라·핑크빛 봉인 반응!"
      : "SCHALE SEAL";

    if (hasThreeStar) {
      els.aiDialogueBubble.textContent =
        companionMode === "plana"
          ? "프라나: ……★3 반응 감지. 특별 승인 봉투로 전환했습니다. 결재 부탁드립니다."
          : "프라나: ★3 신호 포착 완료. / 아로나: 와아! 선생님, 결재 부탁드립니다!";
    } else if (companionMode === "plana") {
      els.aiDialogueBubble.textContent = "프라나: 모집 신청서를 가져왔습니다. 결재 부탁드립니다.";
    } else if (companionMode === "duo") {
      els.aiDialogueBubble.textContent = "아로나: 프라나랑 같이 왔어요! 선생님, 결재 부탁드립니다!";
    } else {
      els.aiDialogueBubble.textContent = "아로나: 선생님! 모집 신청서가 도착했어요. 결재 부탁드립니다!";
    }

    clearSignatureCanvas();

    let isDrawing = false;
    let hasUserDrawn = false;
    let introDone = !els.gachaIntroStage;
    let opened = false;
    let launchDone = false;
    let cutinIndex = 0;
    let inSilhouettePhase = false;
    let silhouetteTimer = null;
    let inSummaryStage = false;
    let currentCutinCard = null;

    const enterEnvelopeStage = () => {
      if (introDone || inSummaryStage) return;
      introDone = true;
      if (els.gachaIntroStage) {
        els.gachaIntroStage.classList.add("hidden");
      }
      els.gachaEnvelopeStage.classList.remove("hidden");
      BaSoundEngine.playEnvelopeAppear(hasThreeStar);
    };

    const enterSummaryStage = () => {
      if (inSummaryStage) return;
      inSummaryStage = true;
      BaSoundEngine.stopStudentVoice();
      if (silhouetteTimer) {
        clearTimeout(silhouetteTimer);
        silhouetteTimer = null;
      }
      if (els.cutinIntroRibbon) els.cutinIntroRibbon.classList.add("hidden");
      if (els.gachaIntroStage) els.gachaIntroStage.classList.add("hidden");
      els.gachaEnvelopeStage.classList.add("hidden");
      els.gachaLaunchStage.classList.add("hidden");
      els.gachaCutinStage.classList.add("hidden");
      els.gachaSummaryStage.classList.remove("hidden");
      els.gachaStagePill.textContent = `RECRUITMENT SUMMARY · ${allCards.length}명`;

      const totalEligma = allCards.reduce((sum, c) => sum + (c.eligmaGain || 0), 0);
      const totalEleph = allCards.reduce((sum, c) => sum + (c.elephGain || 0), 0);

      els.summaryStackPill.textContent =
        batch.mode === "archive"
          ? `아카이브 포인트 ${state.stack} / 200 pt`
          : `모집 스택 ${state.stack} / 200`;
      els.summaryEligmaTotal.innerHTML = `<img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="엘리그마" /> 신명의 카케라(엘리그마) ×${totalEligma.toLocaleString("ko-KR")}`;
      els.summaryElephTotal.innerHTML = `<img class="inline-item-icon" src="${ELEPH_ICON_URL}" alt="엘레프" /> ★ 엘레프 ×${totalEleph.toLocaleString("ko-KR")}`;
      els.summaryCardsGrid.className = allCards.length === 1 ? "summary-cards-grid single-mode" : "summary-cards-grid";
      els.summaryCardsGrid.innerHTML = buildPullCardsHtml(batch, true);

      BaSoundEngine.playResultCards(allCards);
    };

    const enterCutinSequence = () => {
      if (launchDone || inSummaryStage) return;
      launchDone = true;
      els.gachaLaunchStage.classList.add("hidden");
      showNextCutin();
    };

    const triggerEnvelopeOpen = (autoSignIfEmpty) => {
      if (opened) return;
      opened = true;

      if (autoSignIfEmpty && !hasUserDrawn) {
        const ctx = els.signatureCanvas.getContext("2d");
        ctx.strokeStyle = hasThreeStar ? "#ec4899" : "#0284c7";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(28, 46);
        ctx.quadraticCurveTo(110, 18, 228, 40);
        ctx.stroke();
        els.signaturePlaceholder.style.display = "none";
      }

      BaSoundEngine.playEnvelopeOpen(hasThreeStar);
      els.gachaEnvelope.classList.add("opening");
      const timer = setTimeout(() => {
        if (!activeMotion || inSummaryStage) return;
        els.gachaEnvelopeStage.classList.add("hidden");

        // 단계 2: 5×2 샬레 모집 서류 전개 연출 (참고 이미지 3)
        els.gachaLaunchStage.classList.remove("hidden");
        els.gachaStagePill.textContent = `DEPLOYING ${allCards.length} S.C.H.A.L.E FILE(S)...`;
        els.launchCardsFan.classList.toggle("single-file", allCards.length === 1);
        els.launchCardsFan.innerHTML = allCards
          .map(
            (c, i) => `
              <div class="launch-card r${c.rarity}" style="animation-delay: ${i * 35}ms">
                <span class="launch-clip" aria-hidden="true"></span>
                <div class="launch-inner-panel">
                  <svg class="launch-emblem-svg" viewBox="0 0 200 200" aria-hidden="true">
                    <ellipse cx="100" cy="36" rx="52" ry="12" fill="none" stroke="currentColor" stroke-width="5" />
                    <circle cx="100" cy="108" r="54" fill="none" stroke="currentColor" stroke-width="6" />
                    <circle cx="100" cy="108" r="40" fill="none" stroke="currentColor" stroke-width="2.5" />
                    <line x1="100" y1="34" x2="100" y2="184" stroke="currentColor" stroke-width="3" />
                    <line x1="24" y1="108" x2="176" y2="108" stroke="currentColor" stroke-width="3" />
                    <path d="M100 84 L106 102 L124 108 L106 114 L100 132 L94 114 L76 108 L94 102 Z" fill="none" stroke="currentColor" stroke-width="3" />
                  </svg>
                </div>
                <span class="launch-card-label">S.C.H.A.L.E</span>
              </div>
            `
          )
          .join("");

        const launchTimer = setTimeout(() => {
          if (!activeMotion || inSummaryStage) return;
          enterCutinSequence();
        }, 720);
        activeMotion.timers.push(launchTimer);
      }, 360);
      activeMotion.timers.push(timer);
    };

    const revealFullCutinColor = () => {
      if (!inSilhouettePhase) return;
      inSilhouettePhase = false;
      if (silhouetteTimer) {
        clearTimeout(silhouetteTimer);
        silhouetteTimer = null;
      }
      if (els.cutinIntroRibbon) {
        els.cutinIntroRibbon.classList.add("hidden");
      }
      els.cutinPortraitWrap.classList.remove("silhouette-phase");
      const flash = els.gachaCutinStage.querySelector(".cutin-flash");
      flash.style.animation = "none";
      void flash.offsetWidth;
      flash.style.animation = "";
      if (currentCutinCard) {
        BaSoundEngine.playStudentVoice(currentCutinCard, state.voiceLang || "kr");
      }
    };

    const syncCutinVoiceMeta = (card) => {
      if (!card) return;
      const lang = state.voiceLang || "kr";
      const resolved = resolveStudentVoice(card, lang);
      if (els.cutinVoiceBtn) {
        els.cutinVoiceBtn.dataset.voice = card.voice || "";
        els.cutinVoiceBtn.dataset.voiceKr = card.voiceKr || "";
        els.cutinVoiceBtn.dataset.resolvedUrl = resolved.url || "";
        els.cutinVoiceBtn.disabled = !resolved.url;
      }
      if (els.cutinVoiceStatus) {
        els.cutinVoiceStatus.textContent = formatVoiceStatusText(card, lang);
      }
      syncVoiceLangUi();
    };

    // 1성·2성·3성 모두 스킵 없이 순차 공개 (3성은 실루엣 -> 컬러 공개)
    const showNextCutin = () => {
      if (inSummaryStage) return;
      if (inSilhouettePhase) {
        revealFullCutinColor();
        return;
      }
      if (cutinIndex >= allCards.length) {
        enterSummaryStage();
        return;
      }
      const card = allCards[cutinIndex++];
      currentCutinCard = card;
      BaSoundEngine.stopStudentVoice();
      els.gachaCutinStage.classList.remove("hidden", "cutin-rarity-1", "cutin-rarity-2", "cutin-rarity-3");
      els.gachaCutinStage.classList.add(`cutin-rarity-${card.rarity}`);
      els.gachaStagePill.textContent = `RECRUITMENT (${cutinIndex} / ${allCards.length}) · ${"★".repeat(card.rarity)}`;
      BaSoundEngine.playStudentCutin(card.rarity, card.category === "pickup");
      syncCutinVoiceMeta(card);

      const flash = els.gachaCutinStage.querySelector(".cutin-flash");
      flash.style.animation = "none";
      void flash.offsetWidth;
      flash.style.animation = "";

      const emblemSrc = schoolIconUrl(card.schoolCode);
      if (els.cutinSchoolEmblem) {
        els.cutinSchoolEmblem.src = emblemSrc;
        els.cutinSchoolEmblem.onerror = () => {
          els.cutinSchoolEmblem.onerror = null;
          els.cutinSchoolEmblem.src = schoolIconUrl("ETC");
        };
      }
      if (els.cutinIntroEmblem) {
        els.cutinIntroEmblem.src = emblemSrc;
        els.cutinIntroEmblem.onerror = () => {
          els.cutinIntroEmblem.onerror = null;
          els.cutinIntroEmblem.src = schoolIconUrl("ETC");
        };
      }
      els.cutinSchoolTag.textContent = card.schoolName || "S.C.H.A.L.E";
      if (els.cutinClub) els.cutinClub.textContent = card.club || "-";
      if (els.cutinSquad) {
        const sq = card.squad || "STRIKER";
        els.cutinSquad.textContent = sq;
        els.cutinSquad.className = `spec-val squad-val ${sq === "SPECIAL" ? "special" : "striker"}`;
      }
      if (els.cutinWeapon) els.cutinWeapon.textContent = card.weapon || "-";
      if (els.cutinBirthday) els.cutinBirthday.textContent = card.birthday || "-";

      els.cutinStars.textContent = "★".repeat(card.rarity);
      els.cutinPortrait.src = portraitUrl(card.schaleId);
      els.cutinPortrait.alt = `${card.name} 일러스트`;
      els.cutinName.textContent = card.name;
      if (els.cutinCv) {
        els.cutinCv.textContent = card.cv ? `CV. ${card.cv}` : "";
      }
      els.cutinSpeakerPill.textContent = card.name;
      const quoteStr = card.quote
        ? card.quote
        : card.rarity === 2
        ? "선생님! 오늘도 열심히 임무를 수행하겠습니다!"
        : "선생님, 앞으로 잘 부탁드려요!";
      els.cutinQuote.textContent = quoteStr;
      if (els.cutinIntroQuote) {
        els.cutinIntroQuote.textContent = quoteStr;
      }
      els.cutinMeta.textContent = `출처: SchaleDB (ID: ${card.schaleId})${card.illustrator ? ` · Illustrator: ${card.illustrator}` : ""}`;
      els.cutinTapHint.textContent =
        cutinIndex < allCards.length
          ? `NEXT (${cutinIndex} / ${allCards.length}) ▶`
          : "결과 요약 ▶";

      const badges = [];
      if (card.category === "pickup") badges.push(`<span class="card-tag pickup">신규 페스 픽업</span>`);
      else if (card.category === "fes_rerun") badges.push(`<span class="card-tag fes">복각 페스 한정</span>`);
      else if (card.category === "limited") badges.push(`<span class="card-tag limited">한정 ★3</span>`);
      else if (card.rarity === 3) badges.push(`<span class="card-tag eleph">통상 ★3</span>`);
      else badges.push(`<span class="card-tag">★${card.rarity} 학생</span>`);

      if (card.triggerType === "tenth_slot") badges.push(`<span class="card-tag">10회 확정 슬롯</span>`);
      if (card.triggerType === "stack_100") badges.push(`<span class="card-tag pity">100스택 확정</span>`);
      if (card.triggerType === "stack_200") badges.push(`<span class="card-tag pity">200스택 천장</span>`);
      els.cutinBadges.innerHTML = badges.join("");

      // 중복 시 좌상단 '아이템 획득' 박스 표시 (영상 00:35, 00:54)
      const rewardParts = [];
      if (card.isFirstPickupBonus) {
        rewardParts.push(`<span class="card-tag new-bonus">NEW 초회 픽업 보너스</span>`);
        rewardParts.push(`<span class="card-tag eleph"><img class="inline-item-icon" src="${ELEPH_ICON_URL}" alt="" /> 전용 엘레프 +100</span>`);
      } else if (card.isFirstAcquire) {
        rewardParts.push(`<span class="card-tag new-bonus">NEW! 신규 영입</span>`);
      } else {
        if (card.eligmaGain > 0) rewardParts.push(`<span class="card-tag eligma"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> 엘리그마 ×${card.eligmaGain}</span>`);
        if (card.elephGain > 0) rewardParts.push(`<span class="card-tag eleph"><img class="inline-item-icon" src="${ELEPH_ICON_URL}" alt="" /> 엘레프 ×${card.elephGain}</span>`);
      }
      els.cutinRewardBox.innerHTML = rewardParts.join(" ");
      if (els.cutinDupRewardPanel) {
        els.cutinDupRewardPanel.classList.remove("hidden");
      }

      // 3성은 학교 마크 + 가로 대사 리본 -> 실루엣 -> 컬러 스탠딩 공개 (영상 00:25~00:31, 00:41~00:47)
      if (card.rarity === 3) {
        inSilhouettePhase = true;
        els.cutinPortraitWrap.classList.add("silhouette-phase");
        if (els.cutinIntroRibbon) els.cutinIntroRibbon.classList.remove("hidden");
        silhouetteTimer = setTimeout(() => {
          revealFullCutinColor();
        }, 420);
        activeMotion.timers.push(silhouetteTimer);
      } else {
        inSilhouettePhase = false;
        if (els.cutinIntroRibbon) els.cutinIntroRibbon.classList.add("hidden");
        els.cutinPortraitWrap.classList.remove("silhouette-phase");
        BaSoundEngine.playStudentVoice(card, state.voiceLang || "kr");
      }
    };

    const onAronaPat = () => {
      if (opened) return;
      BaSoundEngine.playHeadpat();
      els.aronaCompanion.classList.remove("companion-patted");
      void els.aronaCompanion.offsetWidth;
      els.aronaCompanion.classList.add("companion-patted");
      spawnPatHearts(els.aronaHearts);
      els.aiDialogueBubble.textContent = "아로나: 에헤헤~ 선생님, 간지러워요! 좋은 학생 데려올게요♥";
    };

    const onPlanaPat = () => {
      if (opened) return;
      BaSoundEngine.playHeadpat();
      els.planaCompanion.classList.remove("companion-patted");
      void els.planaCompanion.offsetWidth;
      els.planaCompanion.classList.add("companion-patted");
      spawnPatHearts(els.planaHearts);
      els.aiDialogueBubble.textContent = "프라나: ……선생님, 업무 시간 중입니다. (…하지만 싫지는 않습니다 ♪)";
    };

    const onPointerDown = (e) => {
      if (opened) return;
      isDrawing = true;
      hasUserDrawn = true;
      els.signaturePlaceholder.style.display = "none";
      const pt = getCanvasCoords(e);
      const ctx = els.signatureCanvas.getContext("2d");
      ctx.strokeStyle = hasThreeStar ? "#f472b6" : "#38bdf8";
      ctx.shadowColor = hasThreeStar ? "rgba(236, 72, 153, 0.85)" : "rgba(56, 189, 248, 0.9)";
      ctx.shadowBlur = 10;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x + 0.5, pt.y + 0.5);
      ctx.stroke();
    };

    const onPointerMove = (e) => {
      if (!isDrawing || opened) return;
      BaSoundEngine.playSignatureStroke();
      const pt = getCanvasCoords(e);
      const ctx = els.signatureCanvas.getContext("2d");
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    };

    const onPointerUp = () => {
      if (!isDrawing) return;
      isDrawing = false;
      const openDelay = setTimeout(() => triggerEnvelopeOpen(false), 160);
      if (activeMotion) activeMotion.timers.push(openDelay);
    };

    const onEnvelopeClick = (e) => {
      if (e.target.closest("#signatureZone")) return;
      triggerEnvelopeOpen(true);
    };

    const onLaunchClick = () => enterCutinSequence();
    const onCutinClick = () => showNextCutin();
    const onCutinVoiceClick = (e) => {
      e.stopPropagation();
      if (currentCutinCard) {
        BaSoundEngine.playStudentVoice(currentCutinCard, state.voiceLang || "kr");
      }
    };
    const onCutinLangClick = (e) => {
      e.stopPropagation();
      const lang = e.currentTarget.dataset.voiceLang;
      if (!lang) return;
      state.voiceLang = lang;
      saveState();
      syncCutinVoiceMeta(currentCutinCard);
      if (currentCutinCard && !inSilhouettePhase) {
        BaSoundEngine.playStudentVoice(currentCutinCard, lang);
      }
    };

    const onIntroClick = () => {
      BaSoundEngine.playUiClick();
      enterEnvelopeStage();
    };
    if (els.gachaIntroStage) {
      els.gachaIntroStage.addEventListener("click", onIntroClick);
    }
    els.aronaCompanion.addEventListener("click", onAronaPat);
    els.planaCompanion.addEventListener("click", onPlanaPat);
    els.signatureZone.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    els.gachaEnvelope.addEventListener("click", onEnvelopeClick);
    els.gachaLaunchStage.addEventListener("click", onLaunchClick);
    els.gachaCutinStage.addEventListener("click", onCutinClick);
    if (els.cutinVoiceBtn) {
      els.cutinVoiceBtn.addEventListener("click", onCutinVoiceClick);
    }
    if (els.cutinLangKrBtn) els.cutinLangKrBtn.addEventListener("click", onCutinLangClick);
    if (els.cutinLangJpBtn) els.cutinLangJpBtn.addEventListener("click", onCutinLangClick);

    const introTimers = [];
    if (els.gachaIntroStage) {
      BaSoundEngine.playIntroSequence(hasThreeStar);
      introTimers.push(
        setTimeout(() => {
          if (!introDone && !inSummaryStage) els.gachaIntroStage.dataset.introPhase = "envelope";
        }, 1050),
        setTimeout(() => {
          if (!introDone && !inSummaryStage) els.gachaIntroStage.dataset.introPhase = "toss";
        }, 2650),
        setTimeout(() => {
          if (!introDone && !inSummaryStage) els.gachaIntroStage.dataset.introPhase = "slam";
        }, 3950),
        setTimeout(() => {
          enterEnvelopeStage();
        }, 4950)
      );
    } else {
      BaSoundEngine.playEnvelopeAppear(hasThreeStar);
    }

    activeMotion = {
      timers: introTimers,
      onComplete,
      isInSummary: () => inSummaryStage,
      skipToSummary: enterSummaryStage,
      cleanup: () => {
        if (els.gachaIntroStage) {
          els.gachaIntroStage.removeEventListener("click", onIntroClick);
        }
        els.aronaCompanion.removeEventListener("click", onAronaPat);
        els.planaCompanion.removeEventListener("click", onPlanaPat);
        els.signatureZone.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        els.gachaEnvelope.removeEventListener("click", onEnvelopeClick);
        els.gachaLaunchStage.removeEventListener("click", onLaunchClick);
        els.gachaCutinStage.removeEventListener("click", onCutinClick);
        if (els.cutinVoiceBtn) {
          els.cutinVoiceBtn.removeEventListener("click", onCutinVoiceClick);
        }
        if (els.cutinLangKrBtn) els.cutinLangKrBtn.removeEventListener("click", onCutinLangClick);
        if (els.cutinLangJpBtn) els.cutinLangJpBtn.removeEventListener("click", onCutinLangClick);
      },
    };
  }

  function handleOverlaySkip() {
    if (!activeMotion) return;
    if (!activeMotion.isInSummary()) {
      activeMotion.skipToSummary();
    } else {
      finishGachaMotion(true);
    }
  }

  function finishGachaMotion(skipped) {
    BaSoundEngine.stopStudentVoice();
    if (!activeMotion) return;
    const { timers, onComplete, cleanup } = activeMotion;
    timers.forEach((t) => clearTimeout(t));
    cleanup();
    activeMotion = null;
    els.gachaOverlay.classList.add("hidden");
    els.gachaSummaryStage.classList.add("hidden");
    els.summaryCardsGrid.innerHTML = "";
    if (typeof onComplete === "function") {
      onComplete(skipped);
    }
  }

  function notifyBatchRewards(batch) {
    const firstPickups = batch.cards.filter((c) => c.isFirstPickupBonus);
    for (const fp of firstPickups) {
      showToast("초회 획득 보너스!", `${fp.name} 최초 영입! 전용 엘레프 100개가 지급되었습니다.`, "pink");
    }
    for (const rw of batch.rewards) {
      const variant = rw.tickets > 0 ? "pink" : "gold";
      showToast(`모집 마일리지 ${rw.threshold} 달성!`, rw.label, variant);
    }
  }

  function handleRecruit(count) {
    BaSoundEngine.playUiClick();
    const preferTicket = els.useTicketToggle.checked;
    const includeLimited = els.includeLimitedToggle ? els.includeLimitedToggle.checked : true;
    const batch = executeRecruit(state, count, { preferTicket, enforceBalance: true, includeLimited });
    if (batch.error === "insufficient_pyroxene") {
      showToast(
        "청휘석 부족",
        `필요 청휘석 ${batch.required.toLocaleString("ko-KR")}개 (보유 ${batch.owned.toLocaleString("ko-KR")}개). 청휘석 충전 창에서 충전하세요!`,
        "gold"
      );
      openChargeModal();
      return;
    }

    saveState();

    if (els.useMotionToggle.checked) {
      playGachaMotion(batch, () => {
        renderAll();
        BaSoundEngine.playResultCards(batch.cards);
        notifyBatchRewards(batch);
      });
    } else {
      renderAll();
      BaSoundEngine.playResultCards(batch.cards);
      notifyBatchRewards(batch);
    }
  }

  function renderShopState() {
    if (els.shopVirtualKrw) {
      els.shopVirtualKrw.textContent = `가상 결제: KRW ${(state.shopVirtualKrw || 0).toLocaleString("ko-KR")}`;
    }
    const purchases = state.shopPurchases || {};
    document.querySelectorAll(".ba-pack-card[data-pack-id]").forEach((btn) => {
      const packId = btn.dataset.packId;
      const limit = Number(btn.dataset.limit || 0);
      const baseLabel = btn.dataset.limitLabel || "구매 가능";
      const used = purchases[packId] || 0;
      const limitBar = btn.querySelector(".ba-limit-bar");
      if (limit > 0) {
        const remaining = Math.max(0, limit - used);
        const soldOut = remaining <= 0;
        btn.disabled = soldOut;
        btn.classList.toggle("sold-out", soldOut);
        if (limitBar) {
          limitBar.textContent = soldOut ? "구매 완료 (0회 남음)" : `${baseLabel} · 남은 ${remaining}/${limit}회`;
        }
      } else {
        btn.disabled = false;
        btn.classList.remove("sold-out");
        if (limitBar) {
          limitBar.textContent = baseLabel;
        }
      }
    });
  }

  function selectShopTab(target) {
    const safeTarget = target === "packages" || target === "growth" ? target : "pyroxene";
    document.querySelectorAll(".ba-shop-tab").forEach((t) => {
      const active = t.dataset.shopTab === safeTarget;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    const gridP = document.getElementById("shopGridPyroxene");
    const gridPkg = document.getElementById("shopGridPackages");
    const gridGrow = document.getElementById("shopGridGrowth");
    if (gridP) gridP.classList.toggle("hidden", safeTarget !== "pyroxene");
    if (gridPkg) gridPkg.classList.toggle("hidden", safeTarget !== "packages");
    if (gridGrow) gridGrow.classList.toggle("hidden", safeTarget !== "growth");
  }

  function openChargeModal(initialTab) {
    if (els.chargeModalOwned) {
      els.chargeModalOwned.textContent = state.pyroxeneOwned.toLocaleString("ko-KR");
    }
    if (initialTab) {
      selectShopTab(initialTab);
    }
    renderShopState();
    els.chargeModal.classList.remove("hidden");
  }

  function chargePyroxene(amount) {
    const val = Math.floor(Number(amount));
    if (!Number.isFinite(val) || val <= 0) {
      showToast("입력 오류", "1 이상의 유효한 청휘석 수량을 입력해 주세요.", "gold");
      return;
    }
    state.pyroxeneOwned += val;
    saveState();
    renderHud();
    BaSoundEngine.playPyroxeneCharge();
    showToast("청휘석 충전 완료", `보유 청휘석이 +${val.toLocaleString("ko-KR")}개 충전되었습니다!`, "blue");
  }

  function handleReset() {
    finishGachaMotion(true);
    BaSoundEngine.playReset();
    const keepBanner = state.bannerId;
    const keepMode = state.recruitMode;
    const keepFesBanner = state.fesBannerId;
    const keepLimitedBanner = state.limitedBannerId;
    const keepNormalBanner = state.normalBannerId;
    const keepArchiveBanner = state.archiveBannerId;
    const keepCustomBanners = Object.assign({}, state.customBanners || {});
    const keepVoice = state.voiceLang;
    state = createInitialState();
    state.bannerId = keepBanner;
    state.recruitMode = keepMode;
    state.fesBannerId = keepFesBanner;
    state.limitedBannerId = keepLimitedBanner;
    state.normalBannerId = keepNormalBanner;
    state.archiveBannerId = keepArchiveBanner;
    state.customBanners = keepCustomBanners;
    state.voiceLang = keepVoice;
    saveState();
    renderAll();
    showToast("데이터 초기화 완료", "보유 청휘석(24,000), 페스·한정·통상·아카이브 기록이 초기화되었습니다.", "blue");
  }

  // ---------------- 픽업 / 아카이브 대상 학생 직접 선택 창 ----------------
  let pickerSchoolFilter = "ALL";
  let pickerActiveMode = "fes";

  function getPickerCandidatesForMode(mode) {
    if (mode === "archive") {
      return ARCHIVE_3_POOL.map((s) => ({ ...s, _poolCat: "archive", _poolLabel: "아카이브" }));
    }
    if (mode === "normal") {
      return STANDARD_3_POOL.map((s) => ({ ...s, _poolCat: "standard", _poolLabel: "통상 ★3" }));
    }
    if (mode === "limited") {
      return [
        ...LIMITED_3_POOL.map((s) => ({ ...s, _poolCat: "limited", _poolLabel: "한정 ★3" })),
        ...FES_ALL_POOL.map((s) => ({ ...s, _poolCat: "fes", _poolLabel: "페스 ★3" })),
      ];
    }
    return FES_ALL_POOL.map((s) => ({ ...s, _poolCat: "fes", _poolLabel: "페스 ★3" }));
  }

  function selectCustomPickup(mode, studentObj) {
    const safeMode = normalizeMode(mode);
    const banner = makeBannerFromStudent(studentObj, safeMode);
    state.customBanners = state.customBanners || {};
    state.customBanners[safeMode] = banner;
    state[`${safeMode}BannerId`] = banner.id;
    state.bannerId = banner.id;
    state.recruitMode = safeMode;
    if (els.pickupPickerModal) {
      els.pickupPickerModal.classList.add("hidden");
    }
    saveState();
    renderAll();
    showToast("픽업 대상 변경", `[${banner.name}] 학생이 ${safeMode === "archive" ? "아카이브 대상" : "0.7% 픽업"}으로 설정되었습니다!`, "pink");
  }

  function renderPickupPickerGrid() {
    if (!els.pickupPickerGrid) return;
    const mode = normalizeMode(pickerActiveMode);
    const activeBanner = resolveActiveBanner(state, { recruitMode: mode });
    const all = getPickerCandidatesForMode(mode);
    const query = (els.pickupSearchInput ? els.pickupSearchInput.value : "").trim().toLowerCase();

    const filtered = all.filter((s) => {
      if (pickerSchoolFilter !== "ALL" && (s.schoolCode || "ETC") !== pickerSchoolFilter) return false;
      if (!query) return true;
      const hay = `${s.name} ${s.schoolName || ""} ${s.club || ""}`.toLowerCase();
      return hay.includes(query);
    });

    if (els.pickupPickerCount) {
      els.pickupPickerCount.textContent = `${filtered.length}명 / 전체 ${all.length}명`;
    }

    if (filtered.length === 0) {
      els.pickupPickerGrid.innerHTML = `<div class="empty-side">검색 조건에 맞는 학생이 없습니다.</div>`;
      return;
    }

    els.pickupPickerGrid.innerHTML = filtered
      .map((s) => {
        const cleanName = String(s.name || "").replace(/\s*\[[^\]]+\]$/, "");
        const isSelected = activeBanner.schaleId === s.schaleId;
        const isOwned = Boolean(state.ownedNames && state.ownedNames[cleanName]);
        return `
          <button type="button" class="picker-student-card ${isSelected ? "selected" : ""}" data-pick-sid="${s.schaleId}">
            <span class="picker-cat-tag ${s._poolCat}">${s._poolLabel}</span>
            ${isOwned ? `<span class="picker-owned-tag">보유</span>` : ""}
            <img class="picker-thumb" src="${collectionUrl(s.schaleId)}" alt="${escapeHtml(cleanName)}" loading="lazy" />
            <span class="picker-student-name">${escapeHtml(cleanName)}</span>
            <span class="picker-student-sub">${escapeHtml(s.schoolName || "")}</span>
          </button>
        `;
      })
      .join("");
  }

  function openPickupPickerModal(mode) {
    pickerActiveMode = normalizeMode(mode || state.recruitMode);
    pickerSchoolFilter = "ALL";
    if (els.pickupSearchInput) els.pickupSearchInput.value = "";

    const modeMeta = {
      fes: { badge: "페스 ★3 직접 선택 (16종)", desc: "페스(6.0%) 모집에서 0.7% 확률의 픽업 대상으로 페스 한정 학생(16종)만 직접 고릅니다." },
      limited: { badge: "한정 ★3 직접 선택", desc: "한정 픽업(★3 3.0%)에서 원하는 한정·페스 학생을 0.7% 픽업으로 직접 지정합니다." },
      normal: { badge: "통상 ★3 직접 선택", desc: "통상 픽업(★3 3.0%)에서 전체 통상 3성 160명 중 원하는 학생을 0.7% 픽업으로 지정합니다." },
      archive: { badge: "아카이브 ★3 대상 선택 (38종)", desc: "아카이브 모집 대상(공식 구형 통상 38종) 중 원하는 학생을 선택하세요. (200pt 교환 가능)" },
    };
    const info = modeMeta[pickerActiveMode];
    if (els.pickupPickerModeBadge) els.pickupPickerModeBadge.textContent = info.badge;
    if (els.pickupPickerDesc) els.pickupPickerDesc.textContent = info.desc;

    const candidates = getPickerCandidatesForMode(pickerActiveMode);
    const schoolMap = new Map();
    candidates.forEach((s) => {
      const code = s.schoolCode || "ETC";
      if (!schoolMap.has(code)) schoolMap.set(code, s.schoolName || code);
    });
    if (els.pickupSchoolFilters) {
      const buttons = [`<button type="button" class="picker-school-btn active" data-school-code="ALL">전체 (${candidates.length})</button>`];
      for (const [code, label] of schoolMap.entries()) {
        const shortLabel = label.replace(/ 종합학원| 사이언스 스쿨| 연합학원| 고급중학교| 연방학원| 고등학교| 특수학원| 분교| 예술학원| 학원/g, "");
        buttons.push(`<button type="button" class="picker-school-btn" data-school-code="${escapeHtml(code)}">${escapeHtml(shortLabel)}</button>`);
      }
      els.pickupSchoolFilters.innerHTML = buttons.join("");
    }

    renderPickupPickerGrid();
    if (els.pickupPickerModal) {
      els.pickupPickerModal.classList.remove("hidden");
    }
  }

  // ---------------- 아카이브 모집 티켓 획득 창 ----------------
  function renderArchiveTicketModal() {
    if (!els.archiveTicketModal) return;
    if (els.archModalOwned10) els.archModalOwned10.textContent = `${state.archiveTicket10 || 0}장`;
    if (els.archModalOwned1) els.archModalOwned1.textContent = `${state.archiveTicket1 || 0}장`;

    const claims = state.archiveClaims || {};
    const buildGrid = (list) =>
      list
        .map((rw) => {
          const isClaimed = Boolean(claims[rw.id]);
          const icon = rw.tickets10 > 0 ? ARCHIVE_TICKET_10_ICON_URL : ARCHIVE_TICKET_1_ICON_URL;
          return `
            <button type="button" class="archive-claim-card ${isClaimed ? "claimed" : ""}" data-archive-claim="${rw.id}" ${isClaimed ? "disabled" : ""}>
              <span class="archive-claim-left">
                <img src="${icon}" alt="" />
                <span>
                  <span class="archive-claim-title">${escapeHtml(rw.title)}</span>
                  <span class="archive-claim-reward">${escapeHtml(rw.label)}</span>
                </span>
              </span>
              <span class="archive-claim-status">${isClaimed ? "수령 완료" : "수령"}</span>
            </button>
          `;
        })
        .join("");

    if (els.archiveLevelClaimsGrid) els.archiveLevelClaimsGrid.innerHTML = buildGrid(ARCHIVE_LEVEL_REWARDS);
    if (els.archiveGuideClaimsGrid) els.archiveGuideClaimsGrid.innerHTML = buildGrid(ARCHIVE_GUIDE_REWARDS);
  }

  function openArchiveTicketModal() {
    renderArchiveTicketModal();
    if (els.archiveTicketModal) {
      els.archiveTicketModal.classList.remove("hidden");
    }
  }

  function grantArchiveTickets(type, qty, reasonText) {
    const num = Math.floor(Number(qty));
    if (!Number.isFinite(num) || num <= 0) {
      showToast("입력 오류", "1 이상의 티켓 수량을 입력해 주세요.", "gold");
      return;
    }
    if (String(type) === "1") {
      state.archiveTicket1 = (state.archiveTicket1 || 0) + num;
    } else {
      state.archiveTicket10 = (state.archiveTicket10 || 0) + num;
    }
    const kindLabel = String(type) === "1" ? "1회 아카이브 티켓" : "10회 아카이브 티켓";
    addLog(state, `${reasonText || "아카이브 티켓 획득"}: ${kindLabel} +${num}장`, "reward");
    saveState();
    renderHud();
    renderBanner();
    renderLogs();
    renderArchiveTicketModal();
    BaSoundEngine.playPyroxeneCharge();
    showToast("아카이브 티켓 획득", `${kindLabel} ${num}장을 획득했습니다!`, "blue");
  }

  function claimArchiveReward(claimId) {
    const allRewards = [...ARCHIVE_LEVEL_REWARDS, ...ARCHIVE_GUIDE_REWARDS];
    const target = allRewards.find((r) => r.id === claimId);
    if (!target) return;
    state.archiveClaims = state.archiveClaims || {};
    if (state.archiveClaims[claimId]) return;
    state.archiveClaims[claimId] = true;
    state.archiveTicket10 = (state.archiveTicket10 || 0) + (target.tickets10 || 0);
    state.archiveTicket1 = (state.archiveTicket1 || 0) + (target.tickets1 || 0);
    addLog(state, `아카이브 미션 달성 [${target.title}]: ${target.label}`, "reward");
    saveState();
    renderHud();
    renderBanner();
    renderLogs();
    renderArchiveTicketModal();
    BaSoundEngine.playPyroxeneCharge();
    showToast(target.title, `${target.label} 수령 완료!`, "blue");
  }

  function claimAllArchiveRewards() {
    const allRewards = [...ARCHIVE_LEVEL_REWARDS, ...ARCHIVE_GUIDE_REWARDS];
    state.archiveClaims = state.archiveClaims || {};
    let added10 = 0;
    let added1 = 0;
    let count = 0;
    for (const rw of allRewards) {
      if (!state.archiveClaims[rw.id]) {
        state.archiveClaims[rw.id] = true;
        added10 += rw.tickets10 || 0;
        added1 += rw.tickets1 || 0;
        count += 1;
      }
    }
    if (count === 0) {
      showToast("알림", "수령 가능한 레벨·가이드 미션 티켓을 모두 받았습니다.", "gold");
      return;
    }
    state.archiveTicket10 = (state.archiveTicket10 || 0) + added10;
    state.archiveTicket1 = (state.archiveTicket1 || 0) + added1;
    addLog(state, `아카이브 레벨·가이드 미션 일괄 수령 (${count}건): 10회 티켓 +${added10}장`, "reward");
    saveState();
    renderHud();
    renderBanner();
    renderLogs();
    renderArchiveTicketModal();
    BaSoundEngine.playPyroxeneCharge();
    showToast("일괄 수령 완료", `10회 아카이브 모집 티켓 +${added10}장 (${added10 * 10}회분) 획득!`, "pink");
  }

  function handleArchiveExchange() {
    BaSoundEngine.playUiClick();
    const res = exchangeArchivePoint(state);
    if (res.error === "insufficient_points") {
      showToast("아카이브 포인트 부족", `현재 ${res.points} / 200 pt 입니다. 200pt 달성 시 선택한 학생으로 교환할 수 있습니다.`, "gold");
      return;
    }
    saveState();
    renderAll();
    BaSoundEngine.playResultCards(res.cards);
    const card = res.cards[0];
    if (card) {
      BaSoundEngine.playStudentVoice(card, state.voiceLang || "kr");
      showToast("아카이브 200pt 확정 교환!", `${card.name} 학생을 아카이브 포인트로 영입했습니다!`, "pink");
    }
  }

  els.btnRecruit1.addEventListener("click", () => handleRecruit(1));
  els.btnRecruit10.addEventListener("click", () => handleRecruit(10));
  els.btnReset.addEventListener("click", handleReset);
  els.btnOpenChargeModal.addEventListener("click", () => {
    BaSoundEngine.playUiClick();
    openChargeModal();
  });
  document.querySelectorAll(".ba-shop-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      selectShopTab(tabBtn.dataset.shopTab);
    });
  });

  document.querySelectorAll(".ba-pack-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const packId = btn.dataset.packId;
      const limit = Number(btn.dataset.limit || 0);
      const krw = Number(btn.dataset.krw || 0);
      state.shopPurchases = state.shopPurchases || {};
      const used = state.shopPurchases[packId] || 0;
      if (limit > 0 && used >= limit) {
        showToast("구매 횟수 제한", "해당 상품은 구매 가능 횟수를 모두 소진했습니다. (상단 '횟수 리셋'으로 초기화 가능)", "gold");
        return;
      }
      if (packId) {
        state.shopPurchases[packId] = used + 1;
      }
      if (Number.isFinite(krw) && krw > 0) {
        state.shopVirtualKrw = (state.shopVirtualKrw || 0) + krw;
      }

      const addGem = Number(btn.dataset.chargeAmount || 0);
      const addExp = Number(btn.dataset.grantExp || 0);
      const addNotes = Number(btn.dataset.grantNotes || 0);
      const addBds = Number(btn.dataset.grantBds || 0);
      const addCredits = Number(btn.dataset.grantCredits || 0);
      const addEligma = Number(btn.dataset.grantEligma || 0);

      if (addGem > 0) state.pyroxeneOwned += addGem;
      if (addExp > 0) state.reportExp = (state.reportExp || 0) + addExp;
      if (addNotes > 0) state.techNotes = (state.techNotes || 0) + addNotes;
      if (addBds > 0) state.tacticalBds = (state.tacticalBds || 0) + addBds;
      if (addCredits > 0) state.credits = (state.credits || 0) + addCredits;
      if (addEligma > 0) state.eligma = (state.eligma || 0) + addEligma;

      const gainedParts = [];
      if (addGem > 0) gainedParts.push(`청휘석 +${addGem.toLocaleString("ko-KR")}`);
      if (addExp > 0) gainedParts.push(`보고서 EXP +${addExp.toLocaleString("ko-KR")}`);
      if (addNotes > 0) gainedParts.push(`기술 노트 +${addNotes}`);
      if (addBds > 0) gainedParts.push(`전술 교육 BD +${addBds}`);
      if (addCredits > 0) gainedParts.push(`크레딧 +${addCredits.toLocaleString("ko-KR")}`);
      if (addEligma > 0) gainedParts.push(`엘리그마 +${addEligma.toLocaleString("ko-KR")}`);

      if (gainedParts.length > 0) {
        addLog(state, `[상점 구매] ${gainedParts.join(" · ")}`, "reward");
        showToast("상점 구매 완료", gainedParts.join(" · "), "blue");
      }
      saveState();
      renderAll();
      BaSoundEngine.playPyroxeneCharge();
    });
  });

  if (els.btnResetShopLimits) {
    els.btnResetShopLimits.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      state.shopPurchases = {};
      saveState();
      renderShopState();
      showToast("상점 구매 횟수 초기화", "청휘석·패키지 상품의 구매 가능 횟수가 초기화되었습니다.", "blue");
    });
  }

  if (els.studentVoiceBtn) {
    els.studentVoiceBtn.addEventListener("click", () => {
      if (currentModalStudent) {
        BaSoundEngine.playStudentVoice(currentModalStudent, state.voiceLang || "kr");
      }
    });
  }

  document.querySelectorAll("#voiceLangSwitch .voice-lang-btn, #studentLangKrBtn, #studentLangJpBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      const lang = btn.dataset.voiceLang === "jp" ? "jp" : "kr";
      state.voiceLang = lang;
      saveState();
      syncVoiceLangUi();
      if (currentModalStudent && !els.studentModal.classList.contains("hidden")) {
        const resolved = resolveStudentVoice(currentModalStudent, lang);
        if (els.studentVoiceBtn) {
          els.studentVoiceBtn.dataset.resolvedUrl = resolved.url || "";
          els.studentVoiceBtn.disabled = !resolved.url;
        }
        if (els.studentVoiceStatus) {
          els.studentVoiceStatus.textContent = formatVoiceStatusText(currentModalStudent, lang);
        }
        BaSoundEngine.playStudentVoice(currentModalStudent, lang);
      }
      showToast("학생 음성 언어 변경", lang === "kr" ? "한국어 더빙으로 설정되었습니다. (미지원 학생은 일어 폴백)" : "일본어 원본 음성으로 설정되었습니다.", "blue");
    });
  });

  els.customChargeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    chargePyroxene(els.customChargeInput.value);
  });
  els.useTicketToggle.addEventListener("change", () => renderBanner());
  els.gachaSkipBtn.addEventListener("click", handleOverlaySkip);
  els.gachaSummaryConfirmBtn.addEventListener("click", () => {
    BaSoundEngine.playUiClick();
    finishGachaMotion(false);
  });
  els.gachaSummaryAgainBtn.addEventListener("click", () => {
    const prevCount = state.lastBatch ? state.lastBatch.count : 10;
    finishGachaMotion(false);
    handleRecruit(prevCount);
  });

  function switchRecruitMode(mode) {
    const nextMode = normalizeMode(mode);
    const curMode = normalizeMode(state.recruitMode);
    const curCounter = modeCounterKey(curMode);
    state[curCounter] = state.stack || 0;
    state[`${curMode}BannerId`] = state.bannerId;

    state.recruitMode = nextMode;
    const nextCounter = modeCounterKey(nextMode);
    state.stack = state[nextCounter] || 0;

    const savedId = state[`${nextMode}BannerId`];
    const resolved = resolveActiveBanner(state, { recruitMode: nextMode, bannerId: savedId });
    state.bannerId = resolved.mode === nextMode ? resolved.id : MODE_DEFAULT_BANNER[nextMode];
    saveState();
    renderAll();
  }

  document.querySelectorAll(".recruit-mode-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      switchRecruitMode(tabBtn.dataset.recruitMode);
    });
  });

  document.querySelectorAll(".rail-banner-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      const targetBanner = BANNERS[btn.dataset.banner];
      if (!targetBanner) return;
      const tMode = normalizeMode(targetBanner.mode);
      state[`${tMode}BannerId`] = targetBanner.id;
      if (tMode !== state.recruitMode) {
        switchRecruitMode(tMode);
      } else {
        state.bannerId = targetBanner.id;
        saveState();
        renderAll();
      }
    });
  });

  if (els.btnPickCustomStudent) {
    els.btnPickCustomStudent.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openPickupPickerModal(state.recruitMode);
    });
  }
  if (els.btnRailCustomPick) {
    els.btnRailCustomPick.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openPickupPickerModal(state.recruitMode);
    });
  }
  if (els.pickupSearchInput) {
    els.pickupSearchInput.addEventListener("input", () => renderPickupPickerGrid());
  }
  if (els.pickupSchoolFilters) {
    els.pickupSchoolFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".picker-school-btn[data-school-code]");
      if (!btn) return;
      BaSoundEngine.playUiClick();
      pickerSchoolFilter = btn.dataset.schoolCode;
      els.pickupSchoolFilters.querySelectorAll(".picker-school-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPickupPickerGrid();
    });
  }
  if (els.pickupPickerGrid) {
    els.pickupPickerGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".picker-student-card[data-pick-sid]");
      if (!card) return;
      BaSoundEngine.playUiClick();
      const sid = Number(card.dataset.pickSid);
      const found = getPickerCandidatesForMode(pickerActiveMode).find((s) => s.schaleId === sid);
      if (found) {
        selectCustomPickup(pickerActiveMode, found);
      }
    });
  }

  if (els.btnOpenArchiveTicketModal) {
    els.btnOpenArchiveTicketModal.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openArchiveTicketModal();
    });
  }
  if (els.btnOpenArchiveTicketBtn) {
    els.btnOpenArchiveTicketBtn.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openArchiveTicketModal();
    });
  }
  if (els.btnArchiveExchange) {
    els.btnArchiveExchange.addEventListener("click", handleArchiveExchange);
  }

  // ---------------- 인게임 학생 정보(신비 해방 · 고유 무기 · 레벨 업 · 스킬) UI 컨트롤러 ----------------
  let upgradeSelectedName = null;
  let upgradeFilter = "all";
  let eligmaSliderQty = 10;

  let growthSelectedName = null;
  let growthFilter = "all";
  let queuedReports = [0, 0, 0, 0];

  const REPORT_TIERS = [
    { idx: 0, label: "초급 활동 보고서", exp: 50, icon: "https://schaledb.com/images/item/icon/item_icon_expitem_0.webp" },
    { idx: 1, label: "일반 활동 보고서", exp: 500, icon: "https://schaledb.com/images/item/icon/item_icon_expitem_1.webp" },
    { idx: 2, label: "상급 활동 보고서", exp: 2000, icon: "https://schaledb.com/images/item/icon/item_icon_expitem_2.webp" },
    { idx: 3, label: "최상급 활동 보고서", exp: 10000, icon: "https://schaledb.com/images/item/icon/item_icon_expitem_3.webp" },
  ];

  const MYSTIC_MILESTONE_NOTES = {
    1: "★2 해방 시 기본 능력치 대폭 상승",
    2: "★3 해방 시 서브 스킬 및 메모리얼 로비 개방!",
    3: "★4 해방 시 기본 전투 스탯 추가 강화",
    4: "★5 달성 시 학생 전용 '고유 무기 ★1' 해방!",
    5: "전무 ★2 한계 해방 시 '강화 스킬+' 추가 개방!",
    6: "전무 ★3 한계 해방 시 지형 전투력 SS 등급 개방!",
    7: "전무 ★4 최종 한계 해방 (MAX) 도달!",
  };

  function getOwnedStudentEntries() {
    const ownedMap = state.ownedStudents || {};
    const names = new Set([...Object.keys(ownedMap), ...Object.keys(state.ownedNames || {})]);
    const list = [];
    for (const name of names) {
      if (state.ownedNames && !state.ownedNames[name]) continue;
      const meta = ownedMap[name] || STUDENT_BY_NAME[name];
      const rich = STUDENT_BY_NAME[name] || meta;
      if (!meta || !meta.schaleId) continue;
      const level = (state.studentStars && state.studentStars[name]) || meta.baseStar || 3;
      const elephs = (state.studentElephs && state.studentElephs[name]) || 0;
      const bought = (state.eligmaShopBought && state.eligmaShopBought[name]) || 0;
      const req = MYSTIC_UNLOCK_REQUIREMENTS[level];
      const canUnlock = Boolean(req && elephs >= req.costEleph);
      const dev = devNameFromVoice((rich && rich.voice) || (meta && meta.voice) || "");
      list.push({
        name,
        schaleId: meta.schaleId,
        baseStar: meta.baseStar || 3,
        schoolCode: (rich && rich.schoolCode) || meta.schoolCode || "ETC",
        schoolName: (rich && rich.schoolName) || meta.schoolName || "S.C.H.A.L.E",
        club: (rich && rich.club) || meta.club || "-",
        squad: (rich && rich.squad) || meta.squad || "STRIKER",
        weapon: (rich && rich.weapon) || meta.weapon || "-",
        elephIcon: (rich && rich.elephIcon) || meta.elephIcon || (dev ? `item_icon_secretstone_${dev}` : ""),
        level,
        elephs,
        bought,
        req,
        canUnlock,
      });
    }
    list.sort((a, b) => Number(b.canUnlock) - Number(a.canUnlock) || b.level - a.level || b.elephs - a.elephs || a.name.localeCompare(b.name, "ko"));
    return list;
  }

  function estimateStudentCombatStats(starLevel, g) {
    const lv = Math.max(1, Number((g && g.level) || 1));
    const ex = Math.max(1, Number((g && g.ex) || 1));
    const normal = Math.max(1, Number((g && g.normal) || 1));
    const passive = Math.max(1, Number((g && g.passive) || 1));
    const sub = Math.max(1, Number((g && g.sub) || 1));
    const starMult = 1 + (Math.max(1, starLevel) - 1) * 0.11;
    const skillMult = 1 + (ex + normal + passive + sub - 4) * 0.015;
    const hp = Math.round((7800 + lv * 480) * starMult);
    const atk = Math.round((850 + lv * 56) * starMult * skillMult);
    const def = Math.round((110 + lv * 6.5) * starMult);
    const heal = Math.round((1400 + lv * 72) * starMult);
    const cp = Math.round(atk * 2.4 + hp * 0.22 + def * 3.1 + heal * 1.1);
    return { hp, atk, def, heal, cp };
  }

  function renderUpgradeStarsHtml(level) {
    const baseDisplay = Math.min(5, level);
    const ueDisplay = Math.max(0, level - 5);
    const baseStars = "★".repeat(baseDisplay) + "☆".repeat(Math.max(0, 5 - baseDisplay));
    const ueBadge = ueDisplay > 0 ? `<span class="stars-ue">전용무기 ${"★".repeat(ueDisplay)}</span>` : "";
    return `<span class="stars-base">${baseStars}</span>${ueBadge}`;
  }

  function renderStatCompareGridHtml(beforeStats, afterStats) {
    const rows = [
      { label: "최대 체력", key: "hp" },
      { label: "공격력", key: "atk" },
      { label: "방어력", key: "def" },
      { label: "치유력", key: "heal" },
    ];
    return `
      <div class="ba-stat-compare-grid">
        ${rows
          .map((r) => {
            const b = beforeStats[r.key];
            const a = afterStats ? afterStats[r.key] : b;
            const diff = a - b;
            const diffSpan = diff > 0 ? `<span class="ba-stat-delta">(+${diff.toLocaleString("ko-KR")})</span>` : "";
            return `
              <div class="ba-stat-row-box">
                <span class="ba-stat-name">${r.label}</span>
                <span class="ba-stat-vals">${a.toLocaleString("ko-KR")}${diffSpan}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderIngameCharStageHtml(active, g, entries) {
    const isSpecial = String(active.squad || "").toUpperCase() === "SPECIAL";
    const weaponBadge = active.level >= 5
      ? `<div class="ba-weapon-float-badge">
          <img src="https://schaledb.com/images/weapon/${active.schaleId}.webp" onerror="this.onerror=null;this.src='${collectionUrl(active.schaleId)}';" alt="${escapeHtml(active.name)} 고유 무기" />
          <span>고유 무기 ★${active.level - 4}</span>
        </div>`
      : "";
    const clubText = active.club && active.club !== "-" && active.club !== "없음" ? ` · ${active.club}` : "";
    const multiDisabled = entries.length <= 1 ? "disabled" : "";
    return `
      <div class="ba-char-stage-card">
        <img class="ba-char-stage-watermark" src="${schoolIconUrl(active.schoolCode)}" onerror="this.onerror=null;this.src='https://schaledb.com/images/schoolicon/ETC.png';" alt="" />
        <div class="ba-char-stage-top">
          <span class="ba-char-school-chip">
            <img src="${schoolIconUrl(active.schoolCode)}" onerror="this.onerror=null;this.src='https://schaledb.com/images/schoolicon/ETC.png';" alt="" />
            <span>${escapeHtml(active.schoolName)}</span>
          </span>
          <span class="ba-char-role-pill ${isSpecial ? "special" : ""}">${escapeHtml(active.squad || "STRIKER")} · ${escapeHtml(active.weapon || "-")}</span>
        </div>
        <div class="ba-char-portrait-stage">
          <img class="ba-char-full-portrait" src="${portraitUrl(active.schaleId)}" onerror="this.onerror=null;this.src='${collectionUrl(active.schaleId)}';" alt="${escapeHtml(active.name)}" />
          ${weaponBadge}
        </div>
        <div class="ba-char-stage-footer">
          <div class="ba-char-name-row">
            <h4 class="ba-char-name">${escapeHtml(active.name)}</h4>
            <span class="ba-char-lv-tag">Lv.${g.level} / 90</span>
          </div>
          <div class="ba-char-club">${escapeHtml(active.schoolName)}${escapeHtml(clubText)}</div>
          <div class="ba-char-stars-line">
            <div>${renderUpgradeStarsHtml(active.level)}</div>
            <button type="button" class="ba-char-nav-btn" style="flex:0 0 auto;padding:3px 9px;" data-play-voice="true" title="학생 보이스 재생">🔊 대사</button>
          </div>
          <div class="ba-char-quick-nav">
            <button type="button" class="ba-char-nav-btn" data-char-nav="-1" ${multiDisabled}>◀ 이전 학생</button>
            <button type="button" class="ba-char-nav-btn" data-char-nav="1" ${multiDisabled}>다음 학생 ▶</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderUpgradeDetailPane(entries) {
    if (!els.upgradeDetailCol) return;
    if (entries.length === 0) {
      els.upgradeDetailCol.innerHTML = `<div class="empty-side">보유 중인 학생이 없습니다. 모집을 1회 이상 진행해 주세요!</div>`;
      return;
    }
    let active = entries.find((e) => e.name === upgradeSelectedName);
    if (!active) {
      active = entries[0];
      upgradeSelectedName = active.name;
    }

    const g = getStudentGrowth(state, active.name);
    const req = active.req;
    const isMax = active.level >= MAX_UPGRADE_LEVEL || !req;
    const isUniqueWeaponPhase = active.level >= 5;
    const needed = req ? Math.max(0, req.costEleph - active.elephs) : 0;
    const pct = isMax ? 100 : Math.min(100, (active.elephs / req.costEleph) * 100);
    const curUnitPrice = getEligmaUnitPrice(active.bought);
    const nextTierRemaining = curUnitPrice >= MAX_ELIGMA_UNIT_PRICE ? 0 : (Math.floor(active.bought / ELIGMA_TIER_SIZE + 1) * ELIGMA_TIER_SIZE) - active.bought;

    const beforeStats = estimateStudentCombatStats(active.level, g);
    const afterStats = isMax ? beforeStats : estimateStudentCombatStats(active.level + 1, g);

    const cost1 = calcEligmaPurchaseCost(active.bought, 1);
    const cost5 = calcEligmaPurchaseCost(active.bought, 5);
    const cost20 = calcEligmaPurchaseCost(active.bought, 20);
    const costFill = needed > 0 ? calcEligmaPurchaseCost(active.bought, needed) : 0;
    const neededToMax = calcElephNeededToMax(active.level, active.elephs);
    const costFillMax = neededToMax > 0 ? calcEligmaPurchaseCost(active.bought, neededToMax) : 0;
    const eligmaOwned = state.eligma || 0;

    eligmaSliderQty = Math.max(1, Math.min(200, Number(eligmaSliderQty) || 10));
    const sliderCost = calcEligmaPurchaseCost(active.bought, eligmaSliderQty);

    const tiers = [
      { idx: 1, label: "1~20개", price: "1개" },
      { idx: 2, label: "21~40개", price: "2개" },
      { idx: 3, label: "41~60개", price: "3개" },
      { idx: 4, label: "61~80개", price: "4개" },
      { idx: 5, label: "81개~", price: "5개" },
    ];
    const tierHtml = tiers
      .map((t) => `<div class="tier-box ${curUnitPrice === t.idx ? "active" : ""}"><div>${t.label}</div><strong>카케라 ${t.price}</strong></div>`)
      .join("");

    const curStarDisp = active.level <= 5 ? `★${active.level}` : `★5 · 전무 ★${active.level - 4}`;
    const nextStarDisp = isMax ? "MAX 달성" : req.nextLabel;
    const milestoneText = isMax
      ? "✨ 고유 무기 ★4 최종 한계 해방(MAX)에 도달했습니다!"
      : MYSTIC_MILESTONE_NOTES[active.level] || `다음 단계 (${req.nextLabel}) 해방 시 능력치 상승`;

    els.upgradeDetailCol.innerHTML = `
      <div class="ba-ingame-split">
        ${renderIngameCharStageHtml(active, g, entries)}
        <div class="ba-action-column">
          <div class="ba-panel-card">
            <div class="ba-panel-head">
              <h4>${isUniqueWeaponPhase ? "🔫 고유 무기 · 한계 해방" : "✨ 신비 해방 (성급 상승)"}</h4>
              <span class="ba-panel-head-tag">${isMax ? "전무 ★4 MAX" : `전무 ★4까지 총 ${calcElephNeededToMax(active.level, 0)} 엘레프`}</span>
            </div>
            <div class="ba-panel-body">
              <div class="ba-star-transition">
                <div class="ba-trans-box">
                  <span class="ba-trans-label">현재 등급</span>
                  <span class="ba-trans-stars ${isUniqueWeaponPhase ? "ue" : ""}">${curStarDisp}</span>
                </div>
                <span class="ba-trans-arrow">▶▶</span>
                <div class="ba-trans-box">
                  <span class="ba-trans-label">${isMax ? "최종 단계" : "해방 후"}</span>
                  <span class="ba-trans-stars ${active.level >= 4 ? "ue" : ""}">${nextStarDisp}</span>
                </div>
              </div>

              <div class="ba-milestone-chip">${milestoneText}</div>
              ${renderStatCompareGridHtml(beforeStats, afterStats)}

              <div class="ba-eleph-meter">
                <div class="ba-eleph-icon-frame">
                  <img src="${elephItemUrl(active.elephIcon)}" onerror="this.onerror=null;this.src='${ELEPH_ICON_URL}';" alt="${escapeHtml(active.name)} 엘레프" />
                </div>
                <div>
                  <div class="eleph-progress-head">
                    <span>보유 엘레프: <strong>${active.elephs.toLocaleString("ko-KR")}개</strong></span>
                    <span>${isMax ? "필요 엘레프 없음 (MAX)" : `필요: ${req.costEleph}개${needed > 0 ? ` (${needed}개 부족)` : " (해방 가능!)"}`}</span>
                  </div>
                  <div class="eleph-bar-bg"><div class="eleph-bar-fill" style="width:${pct}%"></div></div>
                </div>
              </div>
            </div>
          </div>

          <div class="ba-panel-card">
            <div class="ba-panel-head">
              <h4>💎 신명의 카케라(엘리그마) 상점 — 엘레프 교환</h4>
              <span class="ba-panel-head-tag">단가 ${curUnitPrice}카케라 (누적 ${active.bought}개${nextTierRemaining > 0 ? ` · 다음단계까지 ${nextTierRemaining}개` : " · 최대단계"})</span>
            </div>
            <div class="ba-panel-body">
              <div class="eligma-tier-strip">${tierHtml}</div>

              <div class="ba-eligma-slider-row">
                <button type="button" class="ba-step-btn" id="btnEligmaStepMinus" title="수량 -1">−</button>
                <input type="range" class="ba-eligma-range" id="eligmaSliderRange" min="1" max="200" value="${eligmaSliderQty}" aria-label="교환할 엘레프 수량" />
                <button type="button" class="ba-step-btn" id="btnEligmaStepPlus" title="수량 +1">+</button>
                <button type="button" class="ba-eligma-slider-buy" id="btnBuyEligmaSlider" ${eligmaOwned < sliderCost ? "disabled" : ""}>
                  +${eligmaSliderQty}개 교환 (💎 ${sliderCost})
                </button>
              </div>

              <div class="eligma-buy-grid">
                <button type="button" class="eligma-buy-btn" data-buy-qty="1" ${eligmaOwned < cost1 ? "disabled" : ""}>
                  <span class="eligma-buy-qty">엘레프 +1</span>
                  <span class="eligma-buy-cost"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> ${cost1}</span>
                </button>
                <button type="button" class="eligma-buy-btn" data-buy-qty="5" ${eligmaOwned < cost5 ? "disabled" : ""}>
                  <span class="eligma-buy-qty">엘레프 +5</span>
                  <span class="eligma-buy-cost"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> ${cost5}</span>
                </button>
                <button type="button" class="eligma-buy-btn" data-buy-qty="20" ${eligmaOwned < cost20 ? "disabled" : ""}>
                  <span class="eligma-buy-qty">엘레프 +20</span>
                  <span class="eligma-buy-cost"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> ${cost20}</span>
                </button>
                <button type="button" class="eligma-buy-btn fill-needed" data-buy-qty="${needed}" ${(needed <= 0 || eligmaOwned < costFill) ? "disabled" : ""}>
                  <span class="eligma-buy-qty">${needed > 0 ? `다음성작 +${needed}` : "충족"}</span>
                  <span class="eligma-buy-cost"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> ${needed > 0 ? costFill : 0}</span>
                </button>
                <button type="button" class="eligma-buy-btn fill-max" data-buy-qty="${neededToMax}" ${(neededToMax <= 0 || eligmaOwned < costFillMax) ? "disabled" : ""}>
                  <span class="eligma-buy-qty">${neededToMax > 0 ? `전무4★분 +${neededToMax}` : "전무4★충족"}</span>
                  <span class="eligma-buy-cost"><img class="inline-item-icon" src="${ELIGMA_ICON_URL}" alt="" /> ${neededToMax > 0 ? costFillMax : 0}</span>
                </button>
              </div>
            </div>
          </div>

          <div class="upgrade-unlock-actions">
            <button type="button" class="mystic-unlock-btn" id="btnPerformMysticUnlock" ${(isMax || active.elephs < req.costEleph) ? "disabled" : ""}>
              ${
                isMax
                  ? "✨ 최고 단계 달성 (★5 · 전무 ★4 MAX)"
                  : active.elephs >= req.costEleph
                  ? `✨ ${isUniqueWeaponPhase ? "고유 무기 해방" : "신비 해방"}: ${formatUpgradeLevelLabel(active.level)} → ${req.nextLabel}`
                  : `엘레프 ${needed}개 부족 (${formatUpgradeLevelLabel(active.level)} → ${req.nextLabel})`
              }
            </button>
            <button type="button" class="mystic-max-btn" id="btnUnlockStudentMax" ${(isMax || active.elephs < req.costEleph) ? "disabled" : ""}>
              ⚡ 전무4★ MAX 일괄 성작
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderUpgradeModal() {
    if (!els.upgradeModal) return;
    if (els.upgradeOwnedEligma) {
      els.upgradeOwnedEligma.textContent = `${(state.eligma || 0).toLocaleString("ko-KR")}개`;
    }
    if (els.upgradeOwnedCredits) {
      els.upgradeOwnedCredits.textContent = `${(state.credits || 0).toLocaleString("ko-KR")} C`;
    }
    const allEntries = getOwnedStudentEntries();
    const query = (els.upgradeSearchInput ? els.upgradeSearchInput.value : "").trim().toLowerCase();
    const filtered = allEntries.filter((e) => {
      if (upgradeFilter === "ready" && !e.canUnlock) return false;
      if (upgradeFilter === "3star" && e.level < 3) return false;
      if (upgradeFilter === "lowstar" && e.level >= 3) return false;
      if (!query) return true;
      return `${e.name} ${e.schoolName}`.toLowerCase().includes(query);
    });

    if (els.upgradeStudentList) {
      if (filtered.length === 0) {
        els.upgradeStudentList.innerHTML = `<div class="empty-side small">조건에 맞는 보유 학생이 없습니다.</div>`;
      } else {
        if (!upgradeSelectedName || !allEntries.some((x) => x.name === upgradeSelectedName)) {
          upgradeSelectedName = filtered[0].name;
        }
        els.upgradeStudentList.innerHTML = filtered
          .map((e) => {
            const baseS = Math.min(5, e.level);
            const ueS = Math.max(0, e.level - 5);
            const ueSpan = ueS > 0 ? `<span class="ue-stars">전무★${ueS}</span>` : "";
            return `
              <button type="button" class="upgrade-student-row ${upgradeSelectedName === e.name ? "active" : ""}" data-upgrade-name="${escapeHtml(e.name)}">
                <span class="upgrade-row-left">
                  <img class="upgrade-row-thumb" src="${collectionUrl(e.schaleId)}" alt="${escapeHtml(e.name)}" />
                  <span>
                    <span class="upgrade-row-name">${escapeHtml(e.name)}</span>
                    <span class="upgrade-row-stars">${"★".repeat(baseS)}${ueSpan}</span>
                  </span>
                </span>
                <span class="upgrade-row-right">
                  <span class="upgrade-row-eleph">엘레프 ${e.elephs}</span>
                  ${e.canUnlock ? `<span class="upgrade-ready-badge">해방 가능</span>` : ""}
                </span>
              </button>
            `;
          })
          .join("");
      }
    }

    renderUpgradeDetailPane(allEntries);
  }

  function openUpgradeModal(preselectName) {
    if (preselectName) {
      upgradeSelectedName = preselectName;
    }
    renderUpgradeModal();
    if (els.upgradeModal) {
      els.upgradeModal.classList.remove("hidden");
    }
  }

  function stepSelectedStudent(entries, currentName, delta) {
    if (!entries || entries.length <= 1) return currentName;
    const idx = Math.max(0, entries.findIndex((e) => e.name === currentName));
    const nextIdx = (idx + delta + entries.length) % entries.length;
    return entries[nextIdx].name;
  }

  function playSelectedStudentVoice(studentName) {
    const meta = (state.ownedStudents && state.ownedStudents[studentName]) || STUDENT_BY_NAME[studentName];
    if (meta) {
      BaSoundEngine.playStudentVoice(meta, state.voiceLang || "kr");
    }
  }

  if (els.btnOpenUpgradeModal) {
    els.btnOpenUpgradeModal.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openUpgradeModal();
    });
  }
  if (els.btnSidebarUpgradeModal) {
    els.btnSidebarUpgradeModal.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openUpgradeModal();
    });
  }
  if (els.btnOpenUpgradeForStudent) {
    els.btnOpenUpgradeForStudent.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      if (currentModalStudent) {
        els.studentModal.classList.add("hidden");
        BaSoundEngine.stopStudentVoice();
        openUpgradeModal(currentModalStudent.name.replace(/\s*\[[^\]]+\]$/, ""));
      }
    });
  }
  if (els.btnJumpToGrowthFromUpgrade) {
    els.btnJumpToGrowthFromUpgrade.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      if (els.upgradeModal) els.upgradeModal.classList.add("hidden");
      openGrowthModal(upgradeSelectedName);
    });
  }
  if (els.upgradeSearchInput) {
    els.upgradeSearchInput.addEventListener("input", () => renderUpgradeModal());
  }
  if (els.upgradeFilterRow) {
    els.upgradeFilterRow.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-upgrade-filter]");
      if (!btn) return;
      BaSoundEngine.playUiClick();
      upgradeFilter = btn.dataset.upgradeFilter;
      els.upgradeFilterRow.querySelectorAll("[data-upgrade-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderUpgradeModal();
    });
  }
  if (els.upgradeStudentList) {
    els.upgradeStudentList.addEventListener("click", (e) => {
      const row = e.target.closest(".upgrade-student-row[data-upgrade-name]");
      if (!row) return;
      BaSoundEngine.playUiClick();
      upgradeSelectedName = row.dataset.upgradeName;
      renderUpgradeModal();
    });
  }
  if (els.upgradeDetailCol) {
    els.upgradeDetailCol.addEventListener("input", (e) => {
      if (e.target && e.target.id === "eligmaSliderRange") {
        eligmaSliderQty = Math.max(1, Math.min(200, Number(e.target.value) || 1));
        const active = getOwnedStudentEntries().find((x) => x.name === upgradeSelectedName);
        const btn = document.getElementById("btnBuyEligmaSlider");
        if (active && btn) {
          const cost = calcEligmaPurchaseCost(active.bought, eligmaSliderQty);
          btn.textContent = `+${eligmaSliderQty}개 교환 (💎 ${cost})`;
          btn.disabled = (state.eligma || 0) < cost;
        }
      }
    });

    els.upgradeDetailCol.addEventListener("click", (e) => {
      const navBtn = e.target.closest("[data-char-nav]");
      if (navBtn && upgradeSelectedName) {
        BaSoundEngine.playUiClick();
        upgradeSelectedName = stepSelectedStudent(getOwnedStudentEntries(), upgradeSelectedName, Number(navBtn.dataset.charNav));
        renderUpgradeModal();
        return;
      }
      if (e.target.closest("[data-play-voice]") && upgradeSelectedName) {
        playSelectedStudentVoice(upgradeSelectedName);
        return;
      }
      if (e.target.closest("#btnEligmaStepMinus")) {
        eligmaSliderQty = Math.max(1, eligmaSliderQty - 1);
        renderUpgradeModal();
        return;
      }
      if (e.target.closest("#btnEligmaStepPlus")) {
        eligmaSliderQty = Math.min(200, eligmaSliderQty + 1);
        renderUpgradeModal();
        return;
      }
      if (e.target.closest("#btnBuyEligmaSlider") && upgradeSelectedName) {
        const res = buyElephWithEligma(state, upgradeSelectedName, eligmaSliderQty);
        if (res.error === "insufficient_eligma") {
          showToast("엘리그마 부족", `필요 엘리그마 ${res.required}개 (보유 ${res.owned}개)`, "gold");
          return;
        }
        if (!res.error) {
          BaSoundEngine.playPyroxeneCharge();
          saveState();
          renderAll();
          renderUpgradeModal();
          showToast("엘레프 구매 완료", `${res.studentName} 엘레프 +${res.qty}개 (카케라 -${res.cost}개)`, "blue");
        }
        return;
      }
      const buyBtn = e.target.closest(".eligma-buy-btn[data-buy-qty]");
      if (buyBtn && upgradeSelectedName) {
        const qty = Number(buyBtn.dataset.buyQty);
        const res = buyElephWithEligma(state, upgradeSelectedName, qty);
        if (res.error === "insufficient_eligma") {
          showToast("엘리그마 부족", `필요 엘리그마 ${res.required}개 (보유 ${res.owned}개)`, "gold");
          return;
        }
        if (!res.error) {
          BaSoundEngine.playPyroxeneCharge();
          saveState();
          renderAll();
          renderUpgradeModal();
          showToast("엘레프 구매 완료", `${res.studentName} 엘레프 +${res.qty}개 (카케라 -${res.cost}개)`, "blue");
        }
        return;
      }
      const unlockMaxBtn = e.target.closest("#btnUnlockStudentMax");
      if (unlockMaxBtn && upgradeSelectedName) {
        const res = unlockStudentToMax(state, upgradeSelectedName);
        if (!res.error) {
          BaSoundEngine.playThreeStarCutin(true);
          saveState();
          renderAll();
          renderUpgradeModal();
          showToast("연속 신비 해방 완료!", `${res.studentName} ${res.steps}단계 상승 → ${res.label}!`, "pink");
        }
        return;
      }
      const unlockBtn = e.target.closest("#btnPerformMysticUnlock");
      if (unlockBtn && upgradeSelectedName) {
        const res = performMysticUnlock(state, upgradeSelectedName);
        if (res.error === "insufficient_eleph") {
          showToast("엘레프 부족", `필요 엘레프 ${res.required}개 (보유 ${res.held}개)`, "gold");
          return;
        }
        if (!res.error) {
          BaSoundEngine.playThreeStarCutin(true);
          saveState();
          renderAll();
          renderUpgradeModal();
          showToast("신비 해방 완료!", `${res.studentName} ${res.label} 등급으로 성장했습니다!`, "pink");
        }
      }
    });
  }
  if (els.btnGrantTestEligma) {
    els.btnGrantTestEligma.addEventListener("click", () => {
      state.eligma = (state.eligma || 0) + 500;
      addLog(state, "[테스트 지급] 신명의 카케라(엘리그마) +500개 획득", "reward");
      saveState();
      renderAll();
      renderUpgradeModal();
      BaSoundEngine.playPyroxeneCharge();
      showToast("엘리그마 지급", "신명의 카케라(엘리그마) +500개가 지급되었습니다!", "blue");
    });
  }

  // ---------------- 학생 레벨업 & 스킬 성장 모달 (#growthModal) ----------------
  function getQueuedExpTotal() {
    return REPORT_TIERS.reduce((sum, t, idx) => sum + t.exp * (queuedReports[idx] || 0), 0);
  }

  function renderGrowthDetailPane(entries) {
    if (!els.growthDetailCol) return;
    if (entries.length === 0) {
      els.growthDetailCol.innerHTML = `<div class="empty-side">보유 중인 학생이 없습니다. 모집을 1회 이상 진행해 주세요!</div>`;
      return;
    }
    let active = entries.find((e) => e.name === growthSelectedName);
    if (!active) {
      active = entries[0];
      growthSelectedName = active.name;
      queuedReports = [0, 0, 0, 0];
    }

    const g = getStudentGrowth(state, active.name);
    const isLvMax = g.level >= MAX_STUDENT_LEVEL;
    const queuedExp = Math.min(state.reportExp || 0, getQueuedExpTotal());
    const maxReachableGain = MAX_STUDENT_LEVEL - g.level;
    const previewGainLv = isLvMax ? 0 : Math.min(maxReachableGain, Math.floor(queuedExp / 2500));
    const previewTargetLv = g.level + previewGainLv;
    const previewModExp = isLvMax ? 0 : queuedExp % 2500;
    const previewPct = isLvMax ? 100 : previewTargetLv >= MAX_STUDENT_LEVEL ? 100 : Math.min(100, Math.round((previewModExp / 2500) * 100));
    const queuedLvCost = calcLevelUpCost(g.level, previewTargetLv);

    const lvCost1 = calcLevelUpCost(g.level, g.level + 1);
    const lvCost10 = calcLevelUpCost(g.level, g.level + 10);
    const lvCostMax = calcLevelUpCost(g.level, MAX_STUDENT_LEVEL);

    const exCost = calcSkillUpgradeCost("ex", g.ex, 5);
    const nCost = calcSkillUpgradeCost("normal", g.normal, 10);
    const pCost = calcSkillUpgradeCost("passive", g.passive, 10);
    const sCost = calcSkillUpgradeCost("sub", g.sub, 10);
    const fullExp = lvCostMax.exp;
    const fullBds = exCost.bds;
    const fullNotes = exCost.notes + nCost.notes + pCost.notes + sCost.notes;
    const fullCredits = lvCostMax.credits + exCost.credits + nCost.credits + pCost.credits + sCost.credits;
    const isAllMax = isLvMax && g.ex >= 5 && g.normal >= 10 && g.passive >= 10 && g.sub >= 10;

    const beforeStats = estimateStudentCombatStats(active.level, g);
    const afterStats = estimateStudentCombatStats(active.level, { ...g, level: previewGainLv > 0 ? previewTargetLv : g.level });

    // 보유 보고서 EXP를 4종 보고서 환산 수량으로 직관적 표시
    let remExpDisplay = state.reportExp || 0;
    const virtualOwnedCounts = [0, 0, 0, 0];
    for (let idx = 3; idx >= 0; idx--) {
      virtualOwnedCounts[idx] = Math.floor(remExpDisplay / REPORT_TIERS[idx].exp);
      remExpDisplay -= virtualOwnedCounts[idx] * REPORT_TIERS[idx].exp;
    }

    const reportCardsHtml = REPORT_TIERS
      .map((t) => {
        const q = queuedReports[t.idx] || 0;
        const canAdd = !isLvMax && (state.reportExp || 0) >= queuedExp + t.exp;
        return `
          <div class="ba-report-card tier-${t.idx}">
            <button type="button" class="ba-report-tap" data-rep-add="${t.idx}" data-rep-qty="1" ${canAdd ? "" : "disabled"} title="${t.label} 1장 투입 (+${t.exp.toLocaleString("ko-KR")} EXP)">
              <img src="${t.icon}" alt="${t.label}" />
              <span class="ba-report-title">${t.label.replace(" 활동 보고서", "")}</span>
              <span class="ba-report-exp">+${t.exp.toLocaleString("ko-KR")} EXP</span>
            </button>
            <div class="ba-report-controls">
              <button type="button" class="ba-rep-mini-btn" data-rep-sub="${t.idx}" ${q <= 0 ? "disabled" : ""}>-</button>
              <span class="ba-rep-queued">${q > 0 ? `${q}장` : `(${virtualOwnedCounts[t.idx].toLocaleString("ko-KR")})`}</span>
              <button type="button" class="ba-rep-mini-btn" data-rep-add="${t.idx}" data-rep-qty="10" ${(!isLvMax && (state.reportExp || 0) >= queuedExp + t.exp * 10) ? "" : "disabled"}>+10</button>
            </div>
          </div>
        `;
      })
      .join("");

    const skillSlots = [
      { key: "ex", label: "EX 스킬", cur: g.ex, max: 5 },
      { key: "normal", label: "기본 스킬", cur: g.normal, max: 10 },
      { key: "passive", label: "강화 스킬", cur: g.passive, max: 10 },
      { key: "sub", label: "서브 스킬", cur: g.sub, max: 10 },
    ];

    const skillsHtml = skillSlots
      .map((sl) => {
        const maxed = sl.cur >= sl.max;
        const c1 = calcSkillUpgradeCost(sl.key, sl.cur, sl.cur + 1);
        const cMax = calcSkillUpgradeCost(sl.key, sl.cur, sl.max);
        const needText = maxed
          ? "최대 강화 달성"
          : `${c1.bds > 0 ? `<img class="inline-item-icon" src="${BD_ICON_URL}" alt="" />${c1.bds} ` : ""}<img class="inline-item-icon" src="${NOTE_3_ICON_URL}" alt="" />${c1.notes} · ${c1.credits.toLocaleString("ko-KR")}C`;
        const can1 = !maxed && (state.tacticalBds || 0) >= c1.bds && (state.techNotes || 0) >= c1.notes && (state.credits || 0) >= c1.credits;
        const canMax = !maxed && (state.tacticalBds || 0) >= cMax.bds && (state.techNotes || 0) >= cMax.notes && (state.credits || 0) >= cMax.credits;
        return `
          <div class="skill-upgrade-card slot-${sl.key}">
            <div class="skill-card-head">
              <span>${sl.label}</span>
              <span class="skill-lv-badge ${maxed ? "max" : ""}">${maxed ? `Lv.${sl.max} (MAX)` : `Lv.${sl.cur} / ${sl.max}`}</span>
            </div>
            <div class="skill-cost-line">${needText}</div>
            <div class="skill-btn-row">
              <button type="button" class="skill-up-btn" data-skill-slot="${sl.key}" data-skill-target="${sl.cur + 1}" ${can1 ? "" : "disabled"}>+1 강화</button>
              <button type="button" class="skill-up-btn max-btn" data-skill-slot="${sl.key}" data-skill-target="${sl.max}" ${canMax ? "" : "disabled"}>MAX (${sl.max})</button>
            </div>
          </div>
        `;
      })
      .join("");

    els.growthDetailCol.innerHTML = `
      <div class="ba-ingame-split">
        ${renderIngameCharStageHtml(active, g, entries)}
        <div class="ba-action-column">
          <div class="ba-panel-card">
            <div class="ba-panel-head">
              <h4>📘 레벨 업 — 활동 보고서 투입</h4>
              <span class="ba-panel-head-tag">전투력 ${afterStats.cp.toLocaleString("ko-KR")} (1 Lv당 EXP 2,500 · 5,000C)</span>
            </div>
            <div class="ba-panel-body">
              <div class="ba-lv-progress-box">
                <div class="ba-lv-head-row">
                  <div class="ba-lv-num-badge">
                    Lv.${g.level}${previewGainLv > 0 ? `<span class="preview-arrow">→</span><span class="preview-target">Lv.${previewTargetLv} (+${previewGainLv})</span>` : ""} <small>/ 90</small>
                  </div>
                  <span class="skill-cost-line">${isLvMax ? "최고 레벨 MAX 달성" : `예상 게이지 ${previewModExp.toLocaleString("ko-KR")} / 2,500 EXP`}</span>
                </div>
                <div class="ba-exp-bar-bg"><div class="ba-exp-bar-fill" style="width:${previewPct}%"></div></div>
              </div>

              ${renderStatCompareGridHtml(beforeStats, afterStats)}

              <div class="ba-reports-grid">${reportCardsHtml}</div>

              <div class="ba-report-apply-bar">
                <span>
                  ${
                    queuedExp > 0
                      ? `투입 예정 EXP <strong>+${queuedExp.toLocaleString("ko-KR")}</strong>${previewGainLv > 0 ? ` → +${previewGainLv} Lv (크레딧 ${queuedLvCost.credits.toLocaleString("ko-KR")} C)` : " (2,500 EXP당 1 Lv 상승)"}`
                      : "위 활동 보고서를 클릭해 투입하거나 아래 즉시 레벨업 버튼을 누르세요."
                  }
                </span>
                <div class="ba-report-apply-btns">
                  <button type="button" class="ba-rep-clear-btn" id="btnClearQueuedReports" ${queuedExp <= 0 ? "disabled" : ""}>초기화</button>
                  <button type="button" class="ba-rep-confirm-btn" id="btnApplyQueuedReports" ${(isLvMax || previewGainLv <= 0 || (state.reportExp || 0) < queuedLvCost.exp || (state.credits || 0) < queuedLvCost.credits) ? "disabled" : ""}>
                    보고서 투입 (+${previewGainLv} Lv)
                  </button>
                </div>
              </div>

              <div class="growth-lv-btns">
                <button type="button" class="growth-action-btn" data-lv-add="1" ${(isLvMax || (state.reportExp || 0) < lvCost1.exp || (state.credits || 0) < lvCost1.credits) ? "disabled" : ""}>
                  <strong>+1 Lv</strong>
                  <span>EXP ${lvCost1.exp.toLocaleString("ko-KR")} · ${lvCost1.credits.toLocaleString("ko-KR")}C</span>
                </button>
                <button type="button" class="growth-action-btn" data-lv-add="10" ${(isLvMax || (state.reportExp || 0) < lvCost10.exp || (state.credits || 0) < lvCost10.credits) ? "disabled" : ""}>
                  <strong>+${lvCost10.levels} Lv</strong>
                  <span>EXP ${lvCost10.exp.toLocaleString("ko-KR")} · ${lvCost10.credits.toLocaleString("ko-KR")}C</span>
                </button>
                <button type="button" class="growth-action-btn" data-lv-add="90" ${(isLvMax || (state.reportExp || 0) < lvCostMax.exp || (state.credits || 0) < lvCostMax.credits) ? "disabled" : ""}>
                  <strong>Lv.90 MAX</strong>
                  <span>EXP ${lvCostMax.exp.toLocaleString("ko-KR")} · ${lvCostMax.credits.toLocaleString("ko-KR")}C</span>
                </button>
              </div>
            </div>
          </div>

          <div class="ba-panel-card">
            <div class="ba-panel-head">
              <h4>🎯 스킬 성장 (전술 교육 BD · 기술 노트 · 크레딧)</h4>
              <span class="ba-panel-head-tag">EX ${g.ex === 5 ? "M" : g.ex} / ${g.normal === 10 ? "M" : g.normal} / ${g.passive === 10 ? "M" : g.passive} / ${g.sub === 10 ? "M" : g.sub}</span>
            </div>
            <div class="ba-panel-body">
              <div class="growth-skills-grid">${skillsHtml}</div>
            </div>
          </div>

          <button type="button" class="growth-full-btn" id="btnFullGrowStudent" ${(isAllMax || (state.reportExp || 0) < fullExp || (state.tacticalBds || 0) < fullBds || (state.techNotes || 0) < fullNotes || (state.credits || 0) < fullCredits) ? "disabled" : ""}>
            ${
              isAllMax
                ? "👑 Lv.90 · 전 스킬 MAX 완전 육성 달성!"
                : `⚡ Lv.90 + M/M/M/M 일괄 완전 육성 (EXP ${fullExp.toLocaleString("ko-KR")} · BD ${fullBds} · 노트 ${fullNotes} · ${(fullCredits / 10000).toFixed(0)}만C)`
            }
          </button>
        </div>
      </div>
    `;
  }

  function renderGrowthModal() {
    if (!els.growthModal) return;
    if (els.growthExpOwned) els.growthExpOwned.textContent = `${(state.reportExp || 0).toLocaleString("ko-KR")} EXP`;
    if (els.growthNotesOwned) els.growthNotesOwned.textContent = `${(state.techNotes || 0).toLocaleString("ko-KR")}개`;
    if (els.growthBdsOwned) els.growthBdsOwned.textContent = `${(state.tacticalBds || 0).toLocaleString("ko-KR")}개`;
    if (els.growthCreditsOwned) els.growthCreditsOwned.textContent = `${(state.credits || 0).toLocaleString("ko-KR")} C`;

    const allEntries = getOwnedStudentEntries();
    const query = (els.growthSearchInput ? els.growthSearchInput.value : "").trim().toLowerCase();
    const filtered = allEntries.filter((e) => {
      const g = getStudentGrowth(state, e.name);
      if (growthFilter === "notmax" && g.level >= MAX_STUDENT_LEVEL) return false;
      if (growthFilter === "max" && g.level < MAX_STUDENT_LEVEL) return false;
      if (!query) return true;
      return `${e.name} ${e.schoolName}`.toLowerCase().includes(query);
    });

    if (els.growthStudentList) {
      if (filtered.length === 0) {
        els.growthStudentList.innerHTML = `<div class="empty-side small">조건에 맞는 보유 학생이 없습니다.</div>`;
      } else {
        if (!growthSelectedName || !allEntries.some((x) => x.name === growthSelectedName)) {
          growthSelectedName = filtered[0].name;
          queuedReports = [0, 0, 0, 0];
        }
        els.growthStudentList.innerHTML = filtered
          .map((e) => {
            const g = getStudentGrowth(state, e.name);
            const exBadge = g.ex === 5 && g.normal === 10 && g.passive === 10 && g.sub === 10 ? "M/M/M/M" : `EX${g.ex} · ${g.normal}/${g.passive}/${g.sub}`;
            return `
              <button type="button" class="upgrade-student-row ${growthSelectedName === e.name ? "active" : ""}" data-growth-name="${escapeHtml(e.name)}">
                <span class="upgrade-row-left">
                  <img class="upgrade-row-thumb" src="${collectionUrl(e.schaleId)}" alt="${escapeHtml(e.name)}" />
                  <span>
                    <span class="upgrade-row-name">${escapeHtml(e.name)}</span>
                    <span class="upgrade-row-stars">Lv.${g.level} / 90</span>
                  </span>
                </span>
                <span class="upgrade-row-right">
                  <span class="upgrade-row-eleph">${exBadge}</span>
                  ${g.level >= 90 ? `<span class="upgrade-ready-badge">Lv.90</span>` : ""}
                </span>
              </button>
            `;
          })
          .join("");
      }
    }
    renderGrowthDetailPane(allEntries);
  }

  function openGrowthModal(preselectName) {
    if (preselectName && preselectName !== growthSelectedName) {
      growthSelectedName = preselectName;
      queuedReports = [0, 0, 0, 0];
    }
    renderGrowthModal();
    if (els.growthModal) els.growthModal.classList.remove("hidden");
  }

  if (els.btnOpenGrowthModal) {
    els.btnOpenGrowthModal.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openGrowthModal();
    });
  }
  if (els.btnSidebarGrowthModal) {
    els.btnSidebarGrowthModal.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openGrowthModal();
    });
  }
  if (els.btnOpenGrowthForStudent) {
    els.btnOpenGrowthForStudent.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      if (currentModalStudent) {
        els.studentModal.classList.add("hidden");
        BaSoundEngine.stopStudentVoice();
        openGrowthModal(currentModalStudent.name.replace(/\s*\[[^\]]+\]$/, ""));
      }
    });
  }
  if (els.btnJumpToUpgradeFromGrowth) {
    els.btnJumpToUpgradeFromGrowth.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      if (els.growthModal) els.growthModal.classList.add("hidden");
      openUpgradeModal(growthSelectedName);
    });
  }
  if (els.btnOpenGrowthShop) {
    els.btnOpenGrowthShop.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openChargeModal("growth");
    });
  }
  if (els.growthSearchInput) {
    els.growthSearchInput.addEventListener("input", () => renderGrowthModal());
  }
  if (els.growthFilterRow) {
    els.growthFilterRow.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-growth-filter]");
      if (!btn) return;
      BaSoundEngine.playUiClick();
      growthFilter = btn.dataset.growthFilter;
      els.growthFilterRow.querySelectorAll("[data-growth-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGrowthModal();
    });
  }
  if (els.growthStudentList) {
    els.growthStudentList.addEventListener("click", (e) => {
      const row = e.target.closest(".upgrade-student-row[data-growth-name]");
      if (!row) return;
      BaSoundEngine.playUiClick();
      growthSelectedName = row.dataset.growthName;
      queuedReports = [0, 0, 0, 0];
      renderGrowthModal();
    });
  }
  if (els.growthDetailCol) {
    els.growthDetailCol.addEventListener("click", (e) => {
      if (!growthSelectedName) return;
      const navBtn = e.target.closest("[data-char-nav]");
      if (navBtn) {
        BaSoundEngine.playUiClick();
        growthSelectedName = stepSelectedStudent(getOwnedStudentEntries(), growthSelectedName, Number(navBtn.dataset.charNav));
        queuedReports = [0, 0, 0, 0];
        renderGrowthModal();
        return;
      }
      if (e.target.closest("[data-play-voice]")) {
        playSelectedStudentVoice(growthSelectedName);
        return;
      }
      const repAddBtn = e.target.closest("[data-rep-add]");
      if (repAddBtn) {
        const idx = Number(repAddBtn.dataset.repAdd);
        const qty = Number(repAddBtn.dataset.repQty) || 1;
        queuedReports[idx] = (queuedReports[idx] || 0) + qty;
        BaSoundEngine.playUiClick();
        renderGrowthModal();
        return;
      }
      const repSubBtn = e.target.closest("[data-rep-sub]");
      if (repSubBtn) {
        const idx = Number(repSubBtn.dataset.repSub);
        queuedReports[idx] = Math.max(0, (queuedReports[idx] || 0) - 1);
        BaSoundEngine.playUiClick();
        renderGrowthModal();
        return;
      }
      if (e.target.closest("#btnClearQueuedReports")) {
        queuedReports = [0, 0, 0, 0];
        BaSoundEngine.playUiClick();
        renderGrowthModal();
        return;
      }
      if (e.target.closest("#btnApplyQueuedReports")) {
        const gCur = getStudentGrowth(state, growthSelectedName);
        const gainLv = Math.min(MAX_STUDENT_LEVEL - gCur.level, Math.floor(getQueuedExpTotal() / 2500));
        if (gainLv > 0) {
          const res = levelUpStudent(state, growthSelectedName, gainLv);
          if (res.error) {
            showToast("재화 부족", "무제한 성장 재화 상점에서 활동 보고서 또는 크레딧을 구매해 주세요!", "gold");
            return;
          }
          queuedReports = [0, 0, 0, 0];
          BaSoundEngine.playPyroxeneCharge();
          saveState();
          renderAll();
          renderGrowthModal();
          showToast("레벨업 완료", `${res.studentName} Lv.${res.fromLv} → Lv.${res.toLv}`, "blue");
        }
        return;
      }
      const lvBtn = e.target.closest(".growth-action-btn[data-lv-add]");
      if (lvBtn) {
        const res = levelUpStudent(state, growthSelectedName, Number(lvBtn.dataset.lvAdd));
        if (res.error) {
          showToast("재화 부족", "무제한 성장 재화 상점에서 활동 보고서 또는 크레딧을 구매해 주세요!", "gold");
          return;
        }
        queuedReports = [0, 0, 0, 0];
        BaSoundEngine.playPyroxeneCharge();
        saveState();
        renderAll();
        renderGrowthModal();
        showToast("레벨업 완료", `${res.studentName} Lv.${res.fromLv} → Lv.${res.toLv}`, "blue");
        return;
      }
      const skBtn = e.target.closest(".skill-up-btn[data-skill-slot]");
      if (skBtn) {
        const res = upgradeStudentSkill(state, growthSelectedName, skBtn.dataset.skillSlot, Number(skBtn.dataset.skillTarget));
        if (res.error) {
          showToast("육성 재화 부족", "무제한 성장 재화 상점에서 BD · 기술 노트 · 크레딧을 보급하세요!", "gold");
          return;
        }
        BaSoundEngine.playPyroxeneCharge();
        saveState();
        renderAll();
        renderGrowthModal();
        showToast("스킬 강화 완료", `${res.studentName} ${SKILL_LABEL_KR[res.slot]} Lv.${res.to}`, "blue");
        return;
      }
      const fullBtn = e.target.closest("#btnFullGrowStudent");
      if (fullBtn) {
        const res = fullGrowStudent(state, growthSelectedName);
        if (res.error) {
          showToast("육성 재화 부족", "무제한 상점의 '완전 육성 마스터 팩'을 구매하면 즉시 Lv.90 + M/M/M/M 육성이 가능합니다!", "gold");
          return;
        }
        queuedReports = [0, 0, 0, 0];
        BaSoundEngine.playThreeStarCutin(true);
        saveState();
        renderAll();
        renderGrowthModal();
        showToast("완전 육성 완료!", `${res.studentName} Lv.90 · EX M · 10/10/10 달성!`, "pink");
      }
    });
  }
  if (els.archiveLevelClaimsGrid) {
    els.archiveLevelClaimsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".archive-claim-card[data-archive-claim]");
      if (btn && !btn.disabled) claimArchiveReward(btn.dataset.archiveClaim);
    });
  }
  if (els.archiveGuideClaimsGrid) {
    els.archiveGuideClaimsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".archive-claim-card[data-archive-claim]");
      if (btn && !btn.disabled) claimArchiveReward(btn.dataset.archiveClaim);
    });
  }
  if (els.btnClaimAllArchiveRewards) {
    els.btnClaimAllArchiveRewards.addEventListener("click", claimAllArchiveRewards);
  }
  if (els.btnResetArchiveClaims) {
    els.btnResetArchiveClaims.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      state.archiveClaims = {};
      saveState();
      renderArchiveTicketModal();
      showToast("미션 수령 기록 초기화", "계정 레벨·가이드 미션 아카이브 티켓을 다시 수령할 수 있습니다.", "blue");
    });
  }
  if (els.btnGoToArchiveMode) {
    els.btnGoToArchiveMode.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      els.archiveTicketModal.classList.add("hidden");
      switchRecruitMode("archive");
    });
  }
  document.querySelectorAll(".archive-grant-btn[data-grant-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      grantArchiveTickets(btn.dataset.grantType, btn.dataset.grantQty, "시뮬레이터 자유 지급");
    });
  });
  if (els.customArchiveTicketForm) {
    els.customArchiveTicketForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = els.customArchiveTicketType ? els.customArchiveTicketType.value : "10";
      const qty = els.customArchiveTicketQty ? els.customArchiveTicketQty.value : "1";
      grantArchiveTickets(type, qty, "직접 수량 지급");
    });
  }

  document.querySelectorAll("#rosterFilter .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.rosterFilter = btn.dataset.filter;
      document.querySelectorAll("#rosterFilter .filter-pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderRoster();
    });
  });

  els.resultsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".pull-card[data-student-name]");
    if (card) {
      openStudentModal(card.dataset.studentName, card.dataset.rarity);
    }
  });

  els.threeStarRoster.addEventListener("click", (e) => {
    const item = e.target.closest(".roster-item[data-student-name]");
    if (item) {
      openStudentModal(item.dataset.studentName, item.dataset.rarity);
    }
  });

  document.getElementById("openRatesBtn").addEventListener("click", () => {
    els.ratesModal.classList.remove("hidden");
  });

  document.getElementById("openMileageBtn").addEventListener("click", () => {
    els.mileageModal.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.closeModal;
      if (id === "studentModal") BaSoundEngine.stopStudentVoice();
      document.getElementById(id).classList.add("hidden");
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        if (backdrop.id === "studentModal") BaSoundEngine.stopStudentVoice();
        backdrop.classList.add("hidden");
      }
    });
  });

  window.__BA_FES_SIM__ = {
    getState: () => state,
    setStateForTest: (partial) => {
      state = Object.assign(createInitialState(), partial);
      const resolved = resolveActiveBanner(state);
      const mode = normalizeMode(partial.recruitMode || resolved.mode);
      state.recruitMode = mode;
      if (typeof partial.stack === "number") {
        state[modeCounterKey(mode)] = partial.stack;
      } else {
        state.stack = state[modeCounterKey(mode)] || 0;
      }
      saveState();
      renderAll();
    },
    executeRecruitWithRng: (count, rng) => {
      const includeLimited = els.includeLimitedToggle ? els.includeLimitedToggle.checked : true;
      const batch = executeRecruit(state, count, { preferTicket: els.useTicketToggle.checked, rng, includeLimited });
      saveState();
      renderAll();
      return batch;
    },
    exchangeArchivePointForTest: () => {
      const res = exchangeArchivePoint(state);
      saveState();
      renderAll();
      return res;
    },
  };

  function buildShareUrl() {
    const hash = encodeSharePayload(state);
    const href = window.location.href || "";
    const base = href.split("#")[0];
    return `${base}${hash}`;
  }

  function buildShareSummaryText() {
    const banner = resolveActiveBanner(state);
    const rate = state.totalPulls > 0 ? ((state.threeStarStats.total / state.totalPulls) * 100).toFixed(2) : "0.00";
    const recent3 = (state.lastResults || []).filter((r) => r && r.rarity === 3).map((r) => r.name);
    const topNames = recent3.length
      ? recent3.slice(0, 5).join(", ")
      : Object.values(state.obtained3Stars || {})
          .sort((a, b) => (b.count || 0) - (a.count || 0))
          .slice(0, 5)
          .map((item) => item.name)
          .join(", ");
    return `[블루 아카이브 모집 시뮬레이터] 배너: ${banner.name || banner.pickupName || banner.shortTitle} · 총 ${state.totalPulls}회 · ★3 ${state.threeStarStats.total}명 (${rate}%) · 스택 ${state.stack}/200${topNames ? ` · 주요 ★3: ${topNames}` : ""}`;
  }

  function openShareModal() {
    if (!els.shareModal) return;
    const shareUrl = buildShareUrl();
    const isHttp = /^https?:/i.test(window.location.protocol);
    if (els.shareSummaryPreview) {
      els.shareSummaryPreview.textContent = buildShareSummaryText();
    }
    if (els.shareUrlInput) {
      els.shareUrlInput.value = shareUrl;
    }
    if (els.shareQrPanel && els.shareQrImg && els.shareQrHint) {
      if (isHttp) {
        els.shareQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(shareUrl)}`;
        els.shareQrImg.classList.remove("hidden");
        els.shareQrHint.textContent = "모바일 카메라로 QR을 스캔하면 현재 모집 기록 링크가 바로 열립니다.";
      } else {
        els.shareQrImg.removeAttribute("src");
        els.shareQrImg.classList.add("hidden");
        els.shareQrHint.textContent = "현재 file:// 로컬 파일로 열려 있어 웹 주소가 없습니다. 아래 '단일 HTML 파일 저장' 또는 같은 Wi-Fi LAN 주소(http://PC-IP:8080)나 Netlify Drop에 올리면 QR 코드가 자동 활성화됩니다.";
      }
    }
    if (els.btnNativeShare) {
      els.btnNativeShare.disabled = false;
    }
    els.shareModal.classList.remove("hidden");
  }

  async function copyShareLinkToClipboard() {
    const shareUrl = els.shareUrlInput ? els.shareUrlInput.value : buildShareUrl();
    const fullText = `${buildShareSummaryText()}\n${shareUrl}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else if (els.shareUrlInput) {
        els.shareUrlInput.select();
        document.execCommand("copy");
      }
      showToast("공유 링크 복사 완료", "URL(또는 모집 결과 링크)이 클립보드에 복사되었습니다.", "gold");
    } catch {
      if (els.shareUrlInput) {
        els.shareUrlInput.focus();
        els.shareUrlInput.select();
      }
      showToast("복사 안내", `입력창의 링크를 길게 눌러 복사해 주세요.\n${fullText.slice(0, 72)}...`, "blue");
    }
  }

  async function triggerNativeShare() {
    const shareUrl = buildShareUrl();
    const summaryText = buildShareSummaryText();
    if (navigator.share) {
      try {
        await navigator.share({
          title: "블루 아카이브 모집 시뮬레이터",
          text: summaryText,
          url: /^https?:/i.test(window.location.protocol) ? shareUrl : undefined,
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    await copyShareLinkToClipboard();
  }

  async function downloadSingleHtmlBundle() {
    try {
      let htmlSource = "";
      const hasExternalCss = Boolean(document.querySelector('link[rel="stylesheet"][href="styles.css"]'));
      const hasExternalJs = Boolean(document.querySelector('script[src="app.js"]'));
      if (hasExternalCss && hasExternalJs && /^https?:/i.test(window.location.protocol)) {
        const [htmlRes, cssRes, jsRes] = await Promise.all([
          fetch("index.html", { cache: "no-store" }),
          fetch("styles.css", { cache: "no-store" }),
          fetch("app.js", { cache: "no-store" }),
        ]);
        if (htmlRes.ok && cssRes.ok && jsRes.ok) {
          const [rawHtml, rawCss, rawJs] = await Promise.all([htmlRes.text(), cssRes.text(), jsRes.text()]);
          htmlSource = rawHtml
            .replace(/<link\s+rel="stylesheet"\s+href="styles\.css"\s*\/?>/i, () => `<style>\n${rawCss}\n</style>`)
            .replace(
              /<script\s+src="app\.js"><\/script>/i,
              () => `<script>\n${rawJs.replace(/<\/script/gi, "<\\/script")}\n</script>`
            );
        }
      }
      if (!htmlSource) {
        const clone = document.documentElement.cloneNode(true);
        clone.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
        clone.querySelectorAll("#gachaOverlay").forEach((o) => o.classList.add("hidden"));
        const toastEl = clone.querySelector("#toastContainer");
        if (toastEl) toastEl.innerHTML = "";
        htmlSource = `<!doctype html>\n${clone.outerHTML}`;
      }
      const blob = new Blob([htmlSource], { type: "text/html;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "blue-archive-recruit-sim.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      showToast("단일 HTML 저장 완료", "blue-archive-recruit-sim.html 파일이 다운로드되었습니다. 카톡·디스코드·Netlify Drop으로 바로 공유하세요!", "gold");
    } catch {
      showToast("저장 안내", "C:\\dy_project\\dy_project_all_in_one.html 파일을 그대로 공유하셔도 동일하게 동작합니다.", "blue");
    }
  }

  function applySharedBannerFromHash() {
    if (!els.sharedImportBanner || !els.sharedImportText) return;
    const shared = decodeSharePayload(window.location.hash);
    if (!shared) {
      els.sharedImportBanner.classList.add("hidden");
      return;
    }
    const modeName =
      shared.mode === "archive"
        ? "아카이브 모집"
        : shared.mode === "limited"
        ? "한정 픽업"
        : shared.mode === "normal"
        ? "통상 픽업"
        : "페스 모집";
    const highlightTxt = shared.highlights.length ? ` · 획득 ★3: ${shared.highlights.join(", ")}` : "";
    els.sharedImportText.textContent = `[공유된 모집 결과] ${modeName} (${shared.bannerName}) · 총 ${shared.totalPulls}회 · ★3 ${shared.threeStarTotal}명 · 스택 ${shared.stack}/200${highlightTxt}`;
    els.sharedImportBanner.classList.remove("hidden");
  }

  if (els.btnOpenShareModal) {
    els.btnOpenShareModal.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      openShareModal();
    });
  }
  if (els.gachaSummaryShareBtn) {
    els.gachaSummaryShareBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      BaSoundEngine.playUiClick();
      openShareModal();
    });
  }
  if (els.btnCopyShareLink) {
    els.btnCopyShareLink.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      copyShareLinkToClipboard();
    });
  }
  if (els.btnNativeShare) {
    els.btnNativeShare.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      triggerNativeShare();
    });
  }
  if (els.btnDownloadSingleHtml) {
    els.btnDownloadSingleHtml.addEventListener("click", () => {
      BaSoundEngine.playUiClick();
      downloadSingleHtmlBundle();
    });
  }
  if (els.btnDismissSharedBanner) {
    els.btnDismissSharedBanner.addEventListener("click", () => {
      if (els.sharedImportBanner) els.sharedImportBanner.classList.add("hidden");
      if (window.history && window.history.replaceState && window.location.hash.startsWith("#s=")) {
        window.history.replaceState(null, "", window.location.href.split("#")[0]);
      }
    });
  }
  window.addEventListener("hashchange", applySharedBannerFromHash);

  applySharedBannerFromHash();
  renderAll();
})();
