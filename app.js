/**
 * Daejang-dong Project Dashboard Application
 * Designed with premium interactive features using Vanilla JS.
 */

// --- 1. DATA DEFINITIONS ---

const timelineData = [
    {
        id: 1,
        title: "1세대 민간 개발조합",
        era: "2000년대 초중반",
        actors: ["초기 민간 개발업자들"],
        metrics: {
            "자금 상태": "자금 부족",
            "추진 방식": "민간 자체 개발",
            "현재 상태": "사업 해체 ❌"
        },
        description: "대장동 일대 구역을 민간 주도로 직접 개발하겠다는 야심 찬 계획을 수립하고 토지 매입 작업을 벌인 대장동의 제1세대 민간 조합 단계입니다. 그러나 체계적인 금융 조달 대책이 없었습니다.",
        resultType: "danger",
        resultHeader: "결과: 자금 공급선 부재로 인한 사업 무산",
        resultContent: "토지 매입 자금 및 초기 시행 비용 마련에 실패하여 조합 운영 동력을 상실하였고, 사업 자체가 최종 부러져 해체되었습니다.",
        quote: "초기에 민간인들이 이 대장동 일대 구역을, 일대를 개발해. 개발 계획을… 그런데 이 사람들이 첫 번째, 자금 부족으로 부러져.",
        quoteAuthor: "김만배 녹취록 진술"
    },
    {
        id: 2,
        title: "이강길 체제: 지주 작업 & 저축은행 대출",
        era: "2000년대 중후반",
        actors: ["이강길 (대표)", "조우형", "부산저축은행", "정영학"],
        metrics: {
            "대출 규모": "약 1,800억 원 💰",
            "토지 매입가": "평당 200~300만 원",
            "현재 상태": "부동산 위기로 침체 ⚠️"
        },
        description: "1세대로부터 사업권을 인수받은 이강길 대표가 정영학 회계사, 감정평가사, 저축은행 알선 브로커인 조우형 등을 동원하여 공격적으로 확장한 단계입니다. 지주들과 계약금을 치르고 근저당권을 대거 설정했습니다.",
        resultType: "danger",
        resultHeader: "결과: 2008년 글로벌 금융위기로 대형 저축은행 사태 초래",
        resultContent: "부산저축은행으로부터 약 1,800억 원 상당의 거액 대출(계약금 명목)을 일으키는 데는 성공했으나, 2008년 부동산 경기 불황과 저축은행 사태가 터지며 사업이 좌초될 위기에 직면했습니다.",
        quote: "이강길이가 지주 작업을 해놔서 계약금을 조우형이가 부산저축은행에서 1,800억을 당겨서 계약금을 줘서 근저당을 대거 설정한 단계야.",
        quoteAuthor: "정영학 실무 기록 및 진술 분석"
    },
    {
        id: 3,
        title: "LH 공영개발 시도와 무산",
        era: "2009년 ~ 2010년경",
        actors: ["LH (한국토지주택공사)", "민간 개발업자 연합"],
        metrics: {
            "주요 주체": "LH 공사 주도",
            "사업 방식": "100% 공영 개발",
            "현재 상태": "LH 진입 포기 ❌"
        },
        description: "한국토지주택공사(LH)가 대장동 지역의 대규모 공영개발을 전격 선언하며 기존 민간 사업자들과 극심한 대립 구도가 형성되었습니다. 양측은 정관계 및 국회의원을 대상으로 대규모 입법 로비전을 불사하며 충돌했습니다.",
        resultType: "danger",
        resultHeader: "결과: 부동산 경기 악화 및 로비 영향으로 LH 포기",
        resultContent: "LH가 부동산 경기 불황, 자체 부채 누적, 민간 로비 등의 영향으로 대장동 개발 참여를 완전히 철회함으로써 공은 다시 민간 개발업자 연합 측으로 돌아가게 되었습니다.",
        quote: "4번 LH가 부동산 경기가 안 좋아지니까, 안 좋아지니까 포기해 사업을.",
        quoteAuthor: "김만배 녹취록 진술"
    },
    {
        id: 4,
        title: "이강길 횡령·잠적 및 사업 공동화",
        era: "2010년대 초반",
        actors: ["이강길", "조우형", "박영수 변호사"],
        metrics: {
            "횡령 혐의": "수백억 원 규모 🚨",
            "회사 상태": "명의 이전 및 공동화",
            "현재 상태": "핵심 인사 구속 ⛓️"
        },
        description: "LH 포기 이후, 2세대 주역이던 이강길이 회사 자금 수백억 원을 유용·횡령하고 주식과 경영 명의를 부하 직원에게 넘긴 채 잠적했습니다. 이로 인해 대장동 부지에는 근저당 부채만 남고 개발은 완전히 멈췄습니다.",
        resultType: "danger",
        resultHeader: "결과: 이강길 구속 및 저축은행 수사 개시",
        resultContent: "이강길은 결국 횡령 혐의로 기소되어 수년간 복역하게 되었고, 2016년 조우형은 박영수 전 특검을 변호인으로 선임하여 대검 중수부 수사에서 무혐의 처분을 받았습니다.",
        quote: "이강길이가 다 털어먹고 꼬붕 명의로 껍데기만 남겨놓고 가버리니까, 아무도 이 땅을 손댈 수 없는 상태가 돼버렸던 거야.",
        quoteAuthor: "대장동 개발 관계자 인터뷰"
    },
    {
        id: 5,
        title: "김용철 명의이전 → 남욱·정영학 체제",
        era: "2010년대 중반",
        actors: ["남욱", "정영학", "김용철 (전 삼성 직원)", "김만배"],
        metrics: {
            "김만배 투자": "약 70~80억 원 💸",
            "외부 차용": "박만송 50억, 부친 30억",
            "현재 상태": "민간 컨소시엄 준비 🛠️"
        },
        description: "부채에 묶인 회사를 정영학 회계사의 고향 선배인 김용철이 무자본 인수했으나, 토지 지주들의 항의와 요구에 의해 남욱 변호사 등 신진 변호사 그룹으로 명의가 다시 양도되었습니다. 남욱 등은 본격적인 토지 수용 저지와 로비를 개시했습니다.",
        resultType: "danger",
        resultHeader: "결과: 막대한 로비 비용 누수로 사업 좌초 지속",
        resultContent: "김만배가 가족 및 지인(박만송 삼화제분 회장 등)의 자금 약 70~80억 원을 융통하여 남욱 등에 지원했으나, 이 비용이 로비스트와 브로커들에게 흩어지며 정작 사업 실무는 성과를 내지 못했습니다.",
        quote: "안되는 거야, 형 그건... 돈 다 흩어지고 사업은 한 발짝도 못 나가고 있었던 거야.",
        quoteAuthor: "김만배 녹취록 진술"
    },
    {
        id: 6,
        title: "이재명 시장의 공영개발 전환 선언",
        era: "2014년 ~ 2015년경",
        actors: ["이재명 성남시장", "성남도시개발공사", "김만배 일당"],
        metrics: {
            "개발 방식": "민관 공동 개발 🤝",
            "공공 환수액": "3,700억 원 확정",
            "현재 상태": "성남뜰 SPC 추진 🚀"
        },
        description: "새로 당선된 이재명 성남시장이 대장동 사업을 '민관 합동 공영개발'로 공식 선언하고, 성남도시개발공사를 설립해 주도권을 확보했습니다. 민간의 과도한 불로소득을 차단하고 단대동 공원 조성 비용 등 최소 3,700억 원 이상의 이익을 성남시로 확정 수용하겠다고 공고했습니다.",
        resultType: "success",
        resultHeader: "결과: 성남시 주도의 게임 법칙 강제 확립",
        resultContent: "김만배 등 민간 업자들은 수용 방식 개발을 강력하게 저지하려 로비를 시도했으나, 결국 성남시의 확고한 공영개발 지침에 굴복하고 이에 참여하는 형태로 사업 모델을 완전 전향했습니다.",
        quote: "이재명이가 성남도시개발공사를 만들어서 공영개발을 딱 박아버리니까, 민간 주도 개발은 완전히 날아갔지.",
        quoteAuthor: "김만배 녹취록 진술"
    },
    {
        id: 7,
        title: "3개 컨소시엄의 경합과 당선",
        era: "2015년 초",
        actors: ["하나은행 컨소시엄", "산업은행 컨소시엄", "메리츠증권 컨소시엄"],
        metrics: {
            "경합 경쟁률": "3 대 1 🔥",
            "심사 위원 풀": "변호사·회계사 수천 명",
            "결과": "하나은행 컨소시엄 당선 🎉"
        },
        description: "성남도시개발공사의 공모 지침에 맞춰 대형 금융기관 중심의 3개 컨소시엄이 입찰 경쟁을 벌였습니다. 심사는 엄격한 공정성 확보를 위해 수천 명의 전문가 풀에서 무작위로 심사위원을 추첨하여 경찰 입회하에 진행되었습니다.",
        resultType: "success",
        resultHeader: "결과: 압도적인 기술·재무 점수로 하나은행 컨소시엄 최종 선정",
        resultContent: "FI(재무적 투자자) 중심 구조와 확정 이익 보장 조건을 매력적으로 설계한 김만배·하나은행 컨소시엄이 1, 2차 심사 모두에서 1등을 차지하며 우선협상대상자로 선정되었습니다.",
        quote: "경찰관 입회하에 1차 기술점수 1등하고, 2차 외부 전문가 심사위원 채점 결과에서도 1등 해서 우리가 딴 거야.",
        quoteAuthor: "김만배 녹취록 진술"
    },
    {
        id: 8,
        title: "성남의뜰 SPC 체제 확립",
        era: "2015년",
        actors: ["성남도시개발공사", "하나은행", "화천대유 (AMC)", "천화동인 1~7호"],
        metrics: {
            "자본금 구조": "성남공사 50% + 민간 50%",
            "보통주 지분": "화천대유+천화동인 7% ✨",
            "현재 상태": "자산관리 및 집행 개시 📊"
        },
        description: "사업 시행을 위해 특수목적법인(SPC) '성남의뜰'이 설립되었습니다. 규정상 SPC는 임직원을 둘 수 없으므로, 실질적인 자산관리와 자금 집행을 수행할 AMC(자산관리회사)인 '화천대유'와 개인 출자 통로인 '천화동인 1~7호'가 설계되었습니다.",
        resultType: "success",
        resultHeader: "결과: 확정 이익과 무제한 초과 이익의 기형적 분배 구조 확립",
        resultContent: "성남시는 50.0001% 지분(우선주)을 가져가 선배당 형태로 약 3,700억 원(이후 5,500억까지 증대)을 100% 보장받았으나, 잔여 개발 이익에 대한 초과 배당권을 전부 포기하면서 단 7% 지분을 쥔 화천대유와 천화동인이 거액의 잔여 수익을 배당받는 구조가 굳어졌습니다.",
        quote: "우리가 리스크는 다 지고 대신 남는 이익은 보통주가 무제한으로 다 가져가는 구도로 짠 거지. 성남시는 한 푼도 손해 안 보게 해주는 대신에.",
        quoteAuthor: "김만배 녹취록 요약"
    },
    {
        id: 9,
        title: "PF 대출 실행과 토지 수용·보상",
        era: "2016년 ~ 2017년",
        actors: ["대주단", "한국감정원 (보상 위탁)", "성남도시개발공사"],
        metrics: {
            "PF 대출 규모": "약 9,000억 원 💳",
            "토지 보상 규모": "약 2,000억 원 규모",
            "화천대유 비용": "약 600억 원 선지출"
        },
        description: "실시계획 인가가 완료됨에 따라 대장동 토지에 걸려있던 과거 이강길 체제의 모든 토지 매매계약은 법적으로 원천 무효 처리되고 강제 수용 절차로 전환되었습니다. 다만 토지에 설정되어 있던 저축은행의 근저당 채권은 보상금에서 우선 변제되었습니다.",
        resultType: "success",
        resultHeader: "결과: 9,000억 원 규모의 대형 PF 조달 성공",
        resultContent: "대형 은행들로 구성된 대주단으로부터 약 9,000억 원의 프로젝트 파이낸싱(PF) 대출을 조달하는 데 성공했고, 한국감정원의 객관적인 위탁 보상을 거쳐 토지 매입 및 기반 공사가 빠르게 진행되었습니다. 이 과정에서 화천대유는 약 600억 원 상당의 설계·환경 영향 평가비 등을 우선 부담했습니다.",
        quote: "인가 고시가 나면 과거 계약은 다 무효야. 한국감정원에 딱 보상을 위탁 줘버려서 잡음 없이 토지를 수용해 버린 거지.",
        quoteAuthor: "김만배 녹취록 진술"
    },
    {
        id: 10,
        title: "부지별 분양·매각 및 수익 실현",
        era: "2018년 ~ 현재",
        actors: ["화천대유", "킨앤파트너스", "차병원", "HMG"],
        metrics: {
            "A12 블록 차익": "세전 약 400억 원 📈",
            "A1/A2 차익": "약 700억 원 수익 실현",
            "현재 상태": "대부분 분양 및 현금화 완료 💰"
        },
        description: "개발 완료된 대장동 부지들을 분양 또는 용지 매각하여 최종적으로 수익을 실현한 마지막 단계입니다. 당초 분양 리스크를 회피하기 위해 외부 자산운용사에 매각하려던 부지들이 부동산 급등으로 직시행 또는 환매되어 상상 이상의 대박을 기록했습니다.",
        resultType: "success",
        resultHeader: "결과: 부동산 시장 급등으로 예상 수백 배의 초과 이익 발생",
        resultContent: "화천대유가 직접 개발을 맡거나 시행 대행을 맡은 A1, A2, A11, A12, B1 부지 등에서 분양이 100% 매진되며 조 단위의 분양 매출과 수천억 원 규모의 순이익이 화천대유 및 SK증권 특정금전신탁(천화동인) 계좌로 고스란히 귀속되었습니다.",
        quote: "A12는 매수자가 없어서 우리가 억지로 안고 직접 시행했는데 부동산 가격이 폭등해서 엄청난 수익이 난 거야.",
        quoteAuthor: "김만배 녹취록 진술"
    }
];

const spcData = {
    sndc: {
        title: "성남도시개발공사 (공공 부문)",
        share: "50% + 1주 (1종 우선주)",
        capital: "25억 원",
        payout: "우선 배당 3,700억 원 확정 (최종 약 5,503억 환수)",
        role: "인허가 지원, 토지 강제 수용권 부여, 공공 개발 명분 제공",
        risk: "<strong>제로(Zero) 리스크.</strong> 민간 사업자가 사업 실패 및 손실 발생 시에도 최우선적으로 확정 배당금을 받아가도록 1종 우선주 배당 조건 설계.",
        description: "이재명 당시 성남시장의 공공환수 원칙에 따라 설계되었습니다. 민간이 대출을 갚지 못하거나 부도가 나더라도 성남시 산하 공사는 단 1원의 리스크도 지지 않으며, 개발 이익 중 3,700억 원을 최우선 배당받는 안전장치를 확보했습니다. 그러나 대장동 토지 가격이 급등할 경우 추가 초과이익에 대한 공유 권리를 제한받아 거액의 이익 누수 원인이 되었습니다."
    },
    banks: {
        title: "금융기관 대주단 (FI, 재무적 투자자)",
        share: "약 43% (2종 우선주)",
        capital: "21억 5천만 원",
        payout: "약정 이자 (연 4~5%) + 주관 금융 수수료",
        role: "9,000억 원 규모의 프로젝트 파이낸싱(PF) 대출 자금 조달 및 신용 보강",
        risk: "<strong>중간 수준 리스크.</strong> 대출 자금 회수가 최우선 보장되나, 사업 전체가 무산될 경우 담보 가치 하락 위험 존재.",
        description: "하나은행, 국민은행, 기업은행, 농협은행 등 대형 금융사들로 구성된 재무적 투자자들입니다. 이들은 거액의 사업 자금을 수혈해 주며 안정적인 약정 이자 및 컨소시엄 주관 수수료를 챙겨 실리를 취했습니다. 개발 초과 이익에 대해 보통주를 확보하지 않아 지분 비율에 따른 추가 수익 분배는 받지 못했습니다."
    },
    hcdy: {
        title: "화천대유 & 천화동인 1~7호 (민간 부문)",
        share: "7% (보통주 - SK증권 신탁 포함)",
        capital: "3억 5천만 원",
        payout: "<strong>4,000억 원 이상의 무제한 잔여 초과이익 배당 + 부지 직접 시행 차익</strong>",
        role: "초기 자금 600억 원 조달, 대출 연대보증, 인허가 외 용역비 지출 등 실무 시행 주도",
        risk: "<strong>하이 리스크(High Risk).</strong> 사업 무산 시 초기 지출금 600억 날림 및 PF 연대 보증 책임. 그러나 지주 수용 및 부동산 상승으로 실제 리스크는 최소화됨.",
        description: "김만배, 남욱, 정영학 등 대장동 민간 업자들로 구성된 연합체입니다. 단 3억 5천만 원의 납입 자본금(보통주 지분)으로 7% 지분을 취득했습니다. 성남시와 은행단에 약정한 금액을 제외한 '나머지 모든 개발이익'을 무제한 독식하는 지분 설계를 통해 부동산 폭등기 기준 4,000억 원이 넘는 기록적인 배당 수익과 수천억 원 대 시행 마진을 실현시켰습니다."
    }
};

const landLotsData = [
    {
        id: "A1, A2 블록",
        area: "각 500가구 규모 아파트 단지",
        method: "서울 킨앤파트너스(최기원 회장 자금)에 매각 후 대행 시행",
        result: "약 700억 원 상당의 개발 수익 실현 및 분양 100% 완료 완료 💸",
        status: "sold",
        detail: "화천대유가 초기에 자금을 조달해 준 최기원 SK행복나눔재단 이사장 관련 자산관리사(킨앤파트너스) 측에 해당 필지 사업권을 처분하여 수백억 원대 시세 차익을 성공적으로 현금화한 구조입니다."
    },
    {
        id: "A11 블록",
        area: "500가구 규모 공동주택 용지",
        method: "차병원 그룹에 부지 전격 매각",
        result: "차병원 매각 계약 완료 및 대규모 부지 매각 차익 달성 🏥",
        status: "sold",
        detail: "병원 단지 및 배후 주거지 개발 수요가 있었던 대형 의료 재단 차병원 측에 경쟁 없이 부지 매각 절차를 완료하여 안전하고 신속하게 수익을 조기 정산받았습니다."
    },
    {
        id: "A12 블록",
        area: "대규모 공동주택 아파트 단지",
        method: "매수자가 없어 화천대유 직접 시행 전향",
        result: "<strong>세전 약 400억 원 이상의 초고수익 달성 📈</strong>",
        status: "self",
        detail: "당초 리스크 분산을 위해 외부 건설사 및 시행사에 매각하려 하였으나 매수 희망자가 나타나지 않아 화천대유가 궁여지책으로 직접 아파트 시행을 강행했습니다. 이것이 부동산 폭등과 맞물려 초대박 분양 실적으로 이어졌습니다."
    },
    {
        id: "B1 블록",
        area: "292세대 최고급 테라스 빌라",
        method: "킨앤파트너스 환매 요구에 따라 화천대유 직접 시행 전환",
        result: "'대장동 SK뷰테라스'로 브랜딩, 분양 완료 흥행 대박 🔥",
        status: "self",
        detail: "초기 매수자(킨앤파트너스)가 대장동 관련 리스크 우려 등으로 중도에 환매를 요구하자 화천대유가 이를 도로 매입하여 직접 분양을 전개했습니다. 희소성이 높은 최고급 테라스 단지로 완판되었습니다."
    },
    {
        id: "HMG 부지",
        area: "상업 및 시행 용지 (1만 평 규모)",
        method: "HMG의 환매 요청에 따라 회수 후 화천대유 직접 시행",
        result: "계약금 100억 몰취 및 2년 후 직접 분양 재개로 추가 차익 💰",
        status: "self",
        detail: "호남 기반 부동산 디벨로퍼 HMG가 계약금 100억 원을 내고 매입했다가 자금 조달 어려움 등으로 계약을 포기하자 화천대유가 계약금을 몰수하고 부지를 회수했습니다. 이후 시가가 올라 직접 개발 가치가 폭등했습니다."
    }
];

const actorsData = [
    {
        name: "김만배",
        initials: "KM",
        role: "대장동 개발사업 브레인 & 화천대유 실소유주",
        bio: "머니투데이 법조 출입 기자 경력을 십분 활용해 정관계 로비 라인과 인맥 구축을 주도했습니다. 성남시 공영개발 전환 선언 후 남욱, 정영학 등 구(舊) 민간 주체들을 하나로 묶어 하나은행 컨소시엄 당선을 주도했으며, 천화동인 1호를 통해 막대한 실익을 확보했습니다."
    },
    {
        name: "남욱",
        initials: "NU",
        role: "법률 자문 및 구 민간 개발 측 대표 변호사",
        bio: "2000년대 후반부터 대장동 일대 민간 개발 사업을 대리해 로비 활동을 벌여온 신진 핵심 세력입니다. 한때 LH 공영개발 포기를 유도하기 위해 다각도의 정관계 로비를 벌이다 구속(이후 무죄)되기도 했습니다. 이후 성남의뜰 지분 설계에 동참해 천화동인 4호를 배분받아 대규모 배당을 확보했습니다."
    },
    {
        name: "정영학",
        initials: "JY",
        role: "대장동 지분 및 사업 구조 설계자 (회계사)",
        bio: "이강길 체제인 2세대 개발 단계부터 참여하여 사업의 재무 회계 타당성 모델을 치밀하게 분석한 총괄 기획자입니다. 이후 성남의뜰 민관 합동 개발 시 보통주가 잔여 초과이익을 모두 빨아들이는 독창적인 7% 지분 아키텍처를 고안했습니다. 사건 발발 후 대화 녹취록을 제출해 폭로의 단초를 열었습니다."
    },
    {
        name: "이강길",
        initials: "LK",
        role: "2세대 민간 개발 주체 (씨세븐 대표)",
        bio: "부산저축은행으로부터 1,800억 원 상당의 대형 대출 프로젝트를 성사시켜 대장동 땅에 근저당권을 일제히 확보하고 지주 계약 작업을 이뤄낸 2세대 민간 개발의 장본인입니다. 저축은행 위기와 개인 횡령 혐의 등으로 수사망이 좁혀지자 주식과 경영권을 넘기고 한때 잠적했으나 후에 복역했습니다."
    },
    {
        name: "조우형",
        initials: "JW",
        role: "대주단 대출 알선 및 금융 브로커",
        bio: "부산저축은행 박연호 회장의 사촌 처남으로, 이강길 측에 저축은행 1,800억 대출을 직접 알선하며 수수료 명목으로 거액을 취했습니다. 2011년 부산저축은행 사태 중수부 수사 과정에서 대검에 조사를 받았으나 박영수 변호사(전 특검)를 선임한 후 입건되지 않고 빠져나갔습니다."
    }
];

const glossaryData = [
    {
        term: "SPC (특수목적법인)",
        def: "Special Purpose Company. 특정 프로젝트의 자산 관리와 금융 조달을 위해 임시로 설립되는 유령 회사(Paper Company)입니다. 임직원을 둘 수 없고 오직 서류상 이사회로만 의결을 거치므로 자산운용 대행을 수행할 AMC가 필수적으로 동원됩니다."
    },
    {
        term: "AMC (자산관리회사)",
        def: "Asset Management Company. 대장동 사업의 SPC인 '성남의뜰'의 손과 발이 되어 실무 부동산 개발, 토지 보상, 설계 및 시공 조율을 위탁 대행한 자산관리 회사입니다. 화천대유가 바로 이 AMC 역할을 맡았습니다."
    },
    {
        term: "PF (프로젝트 파이낸싱)",
        def: "Project Financing. 기업의 담보 능력이나 신용 대신 특정 사업 계획의 타당성과 미래에 발생할 현금 흐름을 담보로 대형 금융단으로부터 자금을 조달하는 고성능 금융 대출 기법입니다. 대장동 사업 시 9,000억 원 규모의 PF를 실행했습니다."
    },
    {
        term: "1종 / 2종 우선주",
        def: "보통주에 우선하여 확정 이자나 정해진 배당금을 신속하게 우선 수령받을 수 있는 특별 주식 종류입니다. 단, 대장동 구조에서 성남시가 취득한 1종 우선주는 '정해진 상한금(3,700억)' 이상으로 초과하여 수익이 나더라도 절대 더 가져가지 못하도록 설계되었습니다."
    },
    {
        term: "지주 작업 & 근저당권",
        def: "개발 부지 지주(토지 소유주)들에게 높은 계약금을 제안하여 매매 계약을 우선 맺고, 이를 기반으로 대출 은행에 토지를 담보로 제공하여 근저당권을 일제히 등기 설정해 타 건설사의 진입을 차단하는 전통적 민간 시행 수법입니다."
    }
];

// --- 2. APPLICATION LOGIC (SPA) ---

class DaejangdongApp {
    constructor() {
        this.currentStep = 1;
        this.activeTab = "timeline-detail";
        this.init();
    }

    init() {
        // DOM 요소 로드 확인 후 렌더링
        document.addEventListener("DOMContentLoaded", () => {
            this.renderTimelineSteps();
            this.renderLandLots();
            this.renderActors();
            this.renderGlossary();
            this.setupTabEvents();
            this.setupSpcChartEvents();
            
            // 초기 1단계 활성화
            this.selectStep(1);
        });
    }

    // 10단계 사이드바 렌더링
    renderTimelineSteps() {
        const listContainer = document.getElementById("timeline-steps-list");
        if (!listContainer) return;

        listContainer.innerHTML = timelineData.map(step => `
            <li class="step-node" id="step-node-${step.id}" onclick="app.selectStep(${step.id})">
                <span class="node-dot"></span>
                <div class="node-content">
                    <span class="node-step-num">Step ${step.id.toString().padStart(2, '0')}</span>
                    <span class="node-title">${step.title}</span>
                    <span class="node-era">${step.era}</span>
                </div>
            </li>
        `).join('');
    }

    // 타임라인 단계 선택 로직
    selectStep(id) {
        this.currentStep = id;
        
        // 1. 모든 사이드바 노드 비활성화 및 타겟 활성화
        document.querySelectorAll(".step-node").forEach(node => node.classList.remove("active"));
        const activeNode = document.getElementById(`step-node-${id}`);
        if (activeNode) {
            activeNode.classList.add("active");
            // 활성 노드가 화면 바깥으로 나갔을 때 자동 스크롤 이동
            activeNode.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // 2. 우측 상세 카드 콘텐츠 동적 교체
        const step = timelineData.find(s => s.id === id);
        const container = document.getElementById("dynamic-step-card");
        if (!container || !step) return;

        // 결과 배지 타입 세팅
        const resultClass = step.resultType === "success" ? "success-mode" : "";
        const resultTitle = step.resultType === "success" ? "✅ 성공적인 구조 확립 / 조달" : "🚨 한계 및 위기 발생";

        // 메트릭 렌더링
        let metricsHtml = "";
        for (const [key, value] of Object.entries(step.metrics)) {
            let metricClass = "status";
            if (key.includes("대출") || key.includes("비용") || key.includes("투자")) metricClass = "loan";
            if (key.includes("수익") || key.includes("환수") || key.includes("차익")) metricClass = "profit";
            
            metricsHtml += `
                <div class="metric-block">
                    <span class="metric-value ${metricClass}">${value}</span>
                    <span class="metric-title">${key}</span>
                </div>
            `;
        }

        // 인물 태그 렌더링
        const actorsTagsHtml = step.actors.map(actor => `
            <span class="actor-tag">${actor}</span>
        `).join('');

        // 콘텐츠 HTML 세팅
        container.innerHTML = `
            <div class="step-detail-card" style="animation: fadeIn 0.4s ease-out;">
                <div class="step-card-header">
                    <div>
                        <div class="step-tag-row">
                            <span class="badge badge-primary">Phase ${step.id}</span>
                            <span class="step-era-badge">${step.era}</span>
                        </div>
                        <h2>${step.title}</h2>
                    </div>
                </div>

                <div class="step-actors-block">
                    <span class="step-label">주요 인물 및 참여 세력</span>
                    <div class="actors-tags">
                        ${actorsTagsHtml}
                    </div>
                </div>

                <div class="step-metrics-bar">
                    ${metricsHtml}
                </div>

                <div class="step-description-section">
                    <span class="step-label">상세 진행 과정</span>
                    <p>${step.description}</p>
                </div>

                <div class="step-result-block ${resultClass}">
                    <div class="result-header">
                        <span>${resultTitle}</span>
                    </div>
                    <div class="result-content">
                        <strong>${step.resultHeader}</strong><br>
                        <p style="margin-top: 5px; color: var(--text-secondary); font-size: 0.9rem;">${step.resultContent}</p>
                    </div>
                </div>

                ${step.quote ? `
                    <div class="step-quote-block">
                        "${step.quote}"
                        <span class="quote-author">— ${step.quoteAuthor}</span>
                    </div>
                ` : ""}
            </div>
        `;
        
        // 3. 만약 다른 탭을 보고 있다면 강제로 타임라인 탭으로 초점 이동
        if (this.activeTab !== "timeline-detail") {
            this.switchTab("timeline-detail");
        }
    }

    // 탭 전환 이벤트 세팅
    setupTabEvents() {
        document.querySelectorAll(".tab-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const targetTab = btn.getAttribute("data-tab");
                this.switchTab(targetTab);
            });
        });
    }

    switchTab(tabId) {
        this.activeTab = tabId;
        
        // 1. 버튼 활성 스타일 토글
        document.querySelectorAll(".tab-btn").forEach(btn => {
            if (btn.getAttribute("data-tab") === tabId) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // 2. 패널 표시 전환
        document.querySelectorAll(".tab-panel").forEach(panel => {
            if (panel.getAttribute("id") === tabId) {
                panel.classList.add("active");
            } else {
                panel.classList.remove("active");
            }
        });
    }

    // 탭 2: SPC 지분 SVG 인터랙션 이벤트 바인딩
    setupSpcChartEvents() {
        const segments = {
            sndc: document.querySelector(".segment-sndc"),
            banks: document.querySelector(".segment-banks"),
            hcdy: document.querySelector(".segment-hcdy")
        };

        const legendItems = document.querySelectorAll(".legend-item");

        const updateDetailBox = (groupId) => {
            const data = spcData[groupId];
            const detailBox = document.getElementById("spc-group-detail-box");
            if (!detailBox || !data) return;

            // 범례 액티브 클래스 부여
            legendItems.forEach(item => {
                if (item.getAttribute("data-group") === groupId) {
                    item.classList.add("active");
                } else {
                    item.classList.remove("active");
                }
            });

            // 색상 매핑
            let themeColor = "var(--color-sndc)";
            if (groupId === "banks") themeColor = "var(--color-banks)";
            if (groupId === "hcdy") themeColor = "var(--color-hcdy)";

            detailBox.innerHTML = `
                <div class="spc-data-content" style="animation: fadeIn 0.3s ease-out;">
                    <h3 style="color: ${themeColor};">
                        <span class="legend-color" style="background-color: ${themeColor}; display:inline-block; width:16px; height:16px;"></span>
                        ${data.title}
                    </h3>
                    <div class="spc-data-grid">
                        <div class="spc-data-row">
                            <span class="spc-data-label">보유 지분율</span>
                            <div class="spc-data-val">${data.share}</div>
                        </div>
                        <div class="spc-data-row">
                            <span class="spc-data-label">실질 납입 자본금</span>
                            <div class="spc-data-val">${data.capital}</div>
                        </div>
                        <div class="spc-data-row">
                            <span class="spc-data-label">보장된 배당 / 손익 형식</span>
                            <div class="spc-data-val" style="color: var(--color-success);">${data.payout}</div>
                        </div>
                        <div class="spc-data-row">
                            <span class="spc-data-label">역할</span>
                            <div class="spc-data-val" style="font-size: 0.9rem; font-weight: 500;">${data.role}</div>
                        </div>
                        <div class="spc-data-row" style="grid-column: span 2;">
                            <span class="spc-data-label" style="color: var(--color-danger);">조성된 리스크 성격</span>
                            <div class="spc-data-val" style="font-size: 0.85rem; font-weight: 500; line-height: 1.5; color: #fca5a5;">${data.risk}</div>
                        </div>
                        <div class="spc-data-desc">
                            <span class="spc-data-label">구조 분석 평가</span>
                            <p style="margin-top: 4px;">${data.description}</p>
                        </div>
                    </div>
                </div>
            `;
        };

        // 각 SVG 요소에 이벤트 연결
        Object.entries(segments).forEach(([id, elem]) => {
            if (elem) {
                elem.addEventListener("click", () => updateDetailBox(id));
                elem.addEventListener("mouseover", () => {
                    elem.style.strokeWidth = "18";
                });
                elem.addEventListener("mouseout", () => {
                    elem.style.strokeWidth = "14";
                });
            }
        });

        // 범례 클릭에도 동일 동작
        legendItems.forEach(item => {
            item.addEventListener("click", () => {
                const group = item.getAttribute("data-group");
                updateDetailBox(group);
            });
        });

        // 기본으로 성남도시공사 내용 먼저 표시
        updateDetailBox("sndc");
    }

    // 탭 3: 부지별 분양 카드 렌더링
    renderLandLots() {
        const container = document.getElementById("land-lots-list");
        if (!container) return;

        container.innerHTML = landLotsData.map(lot => {
            const statusText = lot.status === "sold" ? "외부 매각 분양" : "화천대유 직접 시행";
            const badgeClass = lot.status === "sold" ? "status-sold" : "status-self";
            
            return `
                <div class="land-card">
                    <div class="land-header">
                        <span class="land-block-id">${lot.id}</span>
                        <span class="land-status-badge ${badgeClass}">${statusText}</span>
                    </div>
                    <div class="land-details">
                        <div class="land-info-row">
                            <div class="land-info-label">부지 규모 및 용도</div>
                            <div class="land-info-value">${lot.area}</div>
                        </div>
                        <div class="land-info-row">
                            <div class="land-info-label">처분 및 시행 방식</div>
                            <div class="land-info-value">${lot.method}</div>
                        </div>
                        <div class="land-profit-row">
                            <div class="land-info-label">실현 이익 / 성과</div>
                            <div class="land-info-value">${lot.result}</div>
                        </div>
                    </div>
                    <div class="land-card-footer">
                        <strong>비하인드 분석:</strong> ${lot.detail}
                    </div>
                </div>
            `;
        }).join('');
    }

    // 탭 4-1: 인물 카드 렌더링
    renderActors() {
        const container = document.getElementById("actors-profile-list");
        if (!container) return;

        container.innerHTML = actorsData.map(actor => `
            <div class="actor-profile-card">
                <div class="actor-p-header">
                    <div class="actor-avatar">${actor.initials}</div>
                    <div class="actor-meta">
                        <h3>${actor.name}</h3>
                        <span class="actor-role-sub">${actor.role}</span>
                    </div>
                </div>
                <p class="actor-bio">${actor.bio}</p>
            </div>
        `).join('');
    }

    // 탭 4-2: 용어 사전 렌더링
    renderGlossary() {
        const container = document.getElementById("glossary-terms-list");
        if (!container) return;

        container.innerHTML = glossaryData.map(g => `
            <div class="term-card">
                <h3>${g.term}</h3>
                <p class="term-def">${g.def}</p>
            </div>
        `).join('');
    }
}

// 글로벌 앱 인스턴스 인스턴스화
const app = new DaejangdongApp();
window.app = app;
