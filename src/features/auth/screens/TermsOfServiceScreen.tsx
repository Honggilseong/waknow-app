import React from 'react';
import { ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from 'react-i18next';

import { CommonSafeArea, Header, Text } from '@/components';

type SectionItem = {
  text: string;
  isSubItem?: boolean;
};

type Section = {
  title: string;
  items: SectionItem[];
};

const koreanSections: Section[] = [
  {
    title: '서비스 개요',
    items: [
      {
        text: '1. 본 서비스(이하 “앱” 또는 “WaKnow”)는 사용자가 업로드한 식품 성분표 및 관련 텍스트를 분석하여, 알레르기 유발 가능성, 주의 성분 등을 안내하는 기능을 제공합니다.',
      },
      {
        text: '2. 앱이 제공하는 모든 정보는 정보 제공 목적만을 가지며, 의료적, 영양학적, 전문적 조언 또는 진단으로 간주될 수 없습니다.',
      },
      {
        text: '3. 사용자는 본 앱의 정보를 건강·질병의 판단, 진단, 치료, 약물 복용 여부 결정 등에 절대 사용해서는 안 됩니다.',
      },
      {
        text: '4. 회사는 본 앱의 정보에 대해 어떠한 의학적, 전문적, 법적 책임도 부담하지 않습니다.',
      },
    ],
  },
  {
    title: '책임의 한계 및 면책',
    items: [
      {
        text: '1. 본 앱이 제공하는 성분 분석 결과는 참고용 정보이며, 식품의 실제 안전성, 사용자 건강 상태, 알레르기 여부를 보증하지 않습니다.',
      },
      {
        text: '2. 회사는 다음 각 호에 해당하는 사항에 대해 책임을 지지 않습니다.',
      },
      { text: '- 분석 정보의 오류, 불완전성 또는 누락', isSubItem: true },
      {
        text: '- 사용자의 오해, 오사용, 잘못된 의존으로 인한 결과',
        isSubItem: true,
      },
      {
        text: '- 분석 결과를 기반으로 한 사용자 또는 제3자의 모든 행위 및 그 결과',
        isSubItem: true,
      },
      {
        text: '- 제3자 데이터, 외부 시스템, AI 모델의 부정확성으로 인한 결과',
        isSubItem: true,
      },
      {
        text: '- 서버 점검, 통신 장애, 시스템 오류, 천재지변 기타 불가항력적 사유로 인한 서비스 중단 또는 장애',
        isSubItem: true,
      },
      {
        text: '3. 회사는 다음과 같은 간접 손해, 특별 손해, 결과적 손해, 징벌적 손해 등에 대해 어떠한 경우에도 책임을 지지 않습니다.',
      },
      {
        text: '- 영업 이익 손실, 데이터 손실, 기회 비용 손실, 평판 훼손 등',
        isSubItem: true,
      },
      {
        text: '4. 사용자는 자신의 알레르기 여부, 질환, 특이체질, 기타 건강 관련 의사 결정이 필요한 경우, 반드시 의료 전문가 또는 식품 전문가의 조언을 우선적으로 확인해야 합니다.',
      },
    ],
  },
  {
    title: '인앱 구매 및 구독',
    items: [
      { text: '구독 결제' },
      {
        text: '1. 본 앱의 유료 기능 및 구독 상품 결제는 Apple App Store 또는 Google Play Store의 인앱 결제 시스템을 통해 이루어집니다.',
      },
      {
        text: '2. 회사는 사용자의 신용카드 번호 등 결제 정보에 직접 접근하지 않으며, 관련 정보는 각 스토어에서 관리합니다.',
      },
      {
        text: '3. 구독 상품은 사용자가 스토어에서 명시적으로 구독을 취소하지 않는 한, 스토어 정책에 따라 자동으로 갱신될 수 있습니다.',
      },
      { text: '환불 정책' },
      {
        text: '1. 모든 결제 및 환불은 각 스토어(Apple/Google)의 정책에 따르며, 회사는 직접적인 환불 업무를 수행하지 않습니다.',
      },
      {
        text: '2. 환불을 원하는 사용자는 해당 스토어의 고객지원 채널을 통해 환불을 요청해야 합니다.',
      },
      {
        text: '3. 회사는 스토어의 환불 승인 여부, 처리 지연, 환불 정책 변경 등에 대해 책임을 지지 않습니다.',
      },
      { text: '구독 상태 및 유지' },
      {
        text: '1. 사용자의 구독 상태는 각 스토어에서 제공하는 영수증 검증 결과 및 서버 검증 로직에 따라 결정됩니다.',
      },
      {
        text: '2. 결제 실패, 자동 갱신 실패, 스토어 정책 변경, 결제 수단 문제 등으로 인해 구독이 종료되거나 변경될 수 있으며, 회사는 이에 대해 책임을 지지 않습니다.',
      },
      {
        text: '3. 회사는 구독 상태 검증을 위해 필요한 범위 내에서 영수증 정보, 트랜잭션 ID 등을 서버에 저장·관리할 수 있습니다.',
      },
    ],
  },
  {
    title: '계정 및 서비스 이용 제한',
    items: [
      {
        text: '1. 사용자는 본 앱을 개인적인 용도로만 사용할 수 있으며, 아래 각 호에 해당하는 행위를 해서는 안 됩니다.',
      },
      {
        text: '1) 앱 또는 서버의 소스 코드, 구조, 알고리즘을 분석하기 위한 리버스 엔지니어링, 디컴파일, 분해, 변형 행위',
        isSubItem: true,
      },
      {
        text: '2) 봇, 크롤러, 스크립트 등 자동화 도구를 이용한 데이터 수집, 대량 요청, 비정상적인 트래픽 발생 행위',
        isSubItem: true,
      },
      {
        text: '3) 회사의 사전 서면 동의 없이 앱 또는 분석 결과를 제3자에게 재판매하거나 영리적 서비스로 이용하는 행위',
        isSubItem: true,
      },
      {
        text: '4) 서비스의 정상적인 운영을 방해하거나, 서버·네트워크에 과도한 부하를 유발하는 행위',
        isSubItem: true,
      },
      {
        text: '2. 회사는 사용자가 본 조를 위반한 경우, 사전 통지 없이 서비스 이용 제한, 계정 정지, 데이터 삭제 등의 조치를 취할 수 있습니다.',
      },
      {
        text: '3. 이용 제한으로 인해 발생한 손해에 대해 회사는 책임을 지지 않습니다.',
      },
    ],
  },
  {
    title: '사용자 콘텐츠 및 데이터 활용',
    items: [
      {
        text: '1. 사용자가 입력하거나 업로드한 텍스트, 이미지(성분표 등)는 분석 기능 제공을 위해 처리됩니다.',
      },
      {
        text: '2. 앱은 서비스 제공에 필요하지 않은 개인정보(주민등록번호, 금융정보, 건강기록 등)를 요구하지 않습니다.',
      },
      { text: '3. 사용자가 제공한 데이터는 다음과 같이 활용될 수 있습니다.' },
      { text: '   - 실시간 또는 비동기 분석 기능 제공', isSubItem: true },
      {
        text: '   - 오류 개선, 알고리즘 개선, 서비스 품질 향상',
        isSubItem: true,
      },
      {
        text: '   - 익명화·비식별화된 형태로 AI 모델 및 분석 로직 성능 향상',
        isSubItem: true,
      },
      {
        text: '4. 회사는 개인 식별이 가능한 원본 데이터 자체를 외부에 판매하거나, 외부 AI 모델 학습 데이터로 제공하지 않습니다.',
      },
      {
        text: '5. 법령상 보관 의무가 없는 한, 사용자가 세션 또는 계정을 삭제하는 경우 관련 데이터는 회사의 정책에 따라 삭제되거나 비식별화됩니다.',
      },
    ],
  },
  {
    title: '서비스 변경 및 종료',
    items: [
      {
        text: '1. 회사는 서비스의 전부 또는 일부에 대해, 운영상·기술상 필요에 따라 변경, 일시 중단 또는 종료할 수 있습니다.',
      },
      {
        text: '2. 회사는 서비스 변경·중단·종료로 인하여 발생한 손해에 대해 책임을 지지 않습니다.',
      },
      {
        text: '3. 유료 구독 서비스의 중대한 변경 또는 종료가 있는 경우, 회사는 합리적인 방법(앱 내 공지, 이메일 등)으로 사전 고지할 수 있습니다.',
      },
    ],
  },
  {
    title: '약관의 변경',
    items: [
      {
        text: '1. 회사는 관련 법령, 서비스 정책 변경 등을 반영하기 위해 본 약관을 수정할 수 있습니다.',
      },
      {
        text: '2. 약관 변경 시, 회사는 앱 내 공지 또는 기타 적절한 방법을 통해 변경 내용을 고지합니다.',
      },
      {
        text: '3. 사용자가 변경된 약관 공지 이후에도 계속해서 서비스를 이용하는 경우, 변경된 약관에 동의한 것으로 간주됩니다.',
      },
    ],
  },
  {
    title: '준거법 및 관할',
    items: [
      { text: '1. 본 약관의 해석 및 적용은 대한민국 법령을 기준으로 합니다.' },
      {
        text: '2. 서비스 이용과 관련하여 회사와 사용자 간에 분쟁이 발생한 경우, 민사소송법 등 관련 법령에 따른 관할 법원을 제1심 전속 관할 법원으로 합니다.',
      },
    ],
  },
];

const englishSections: Section[] = [
  {
    title: 'Overview of the Service',
    items: [
      {
        text: '1. This service (the “App” or “WaKnow”) analyzes food ingredient labels and related text uploaded by users to provide information such as potential allergen risks and ingredients that may require caution.',
      },
      {
        text: '2. All information provided by the App is for information purposes only and is not medical, nutritional, professional advice, or diagnosis.',
      },
      {
        text: "3. Users must not use the App's information to make decisions regarding health conditions, diagnoses, treatments, or whether to take or stop taking any medication.",
      },
      {
        text: '4. The company assumes no medical, professional, or legal liability in relation to the information provided by the App.',
      },
    ],
  },
  {
    title: 'Limitation of Liability and Disclaimer',
    items: [
      {
        text: '1. The ingredient analysis results provided by the App are for reference only and do not guarantee the actual safety of food products, the health status of users, or the presence or absence of allergies.',
      },
      {
        text: '2. The company shall not be liable for any of the following:',
      },
      {
        text: '   - Errors, incompleteness, or omissions in the analysis information',
        isSubItem: true,
      },
      {
        text: '   - Any misunderstanding, misuse, or undue reliance by users',
        isSubItem: true,
      },
      {
        text: '   - Any actions taken by users or third parties based on the analysis results, or any consequences thereof',
        isSubItem: true,
      },
      {
        text: '   - Inaccuracies arising from third-party data, external systems, or AI models',
        isSubItem: true,
      },
      {
        text: '   - Service interruption or malfunction caused by server maintenance, communication failures, system errors, natural disasters, or other force majeure events',
        isSubItem: true,
      },
      {
        text: '3. Under no circumstances shall the company be liable for indirect, special, consequential, or punitive damages, including but not limited to:',
      },
      {
        text: '   - Loss of business profits, loss of data, loss of opportunities, damage to reputation, or similar harms',
        isSubItem: true,
      },
      {
        text: '4. Users must consult with qualified medical professionals or food experts before making any health-related decisions regarding allergies, illnesses, special health conditions, or other similar matters.',
      },
    ],
  },
  {
    title: 'In-App Purchases and Subscriptions',
    items: [
      { text: 'Subscription payments' },
      {
        text: '1. Payments for paid features and subscription products within the App are processed through the in-app purchase systems of the Apple App Store or Google Play Store.',
      },
      {
        text: "2. The company does not directly access users' payment details (such as credit card numbers); such information is managed by the respective stores.",
      },
      {
        text: "3. Unless the user explicitly cancels the subscription through the store, the subscription may be automatically renewed in accordance with the store's policies.",
      },
      { text: 'Refund policy' },
      {
        text: '1. All payments and refunds are handled in accordance with the policies of each store (Apple/Google), and the company does not process refunds directly.',
      },
      {
        text: '2. Users who wish to request a refund must do so via the customer support channels of the relevant store.',
      },
      {
        text: "3. The company shall not be liable for the store's decisions on refund approval or denial, any delays in processing, or changes to the store's refund policy.",
      },
      { text: 'Subscription status and continuation' },
      {
        text: "1. The user's subscription status is determined based on receipt validation provided by each store and the company's server-side verification logic.",
      },
      {
        text: '2. Subscriptions may end or change due to payment failures, auto-renewal failures, changes in store policies, issues with payment methods, or similar reasons, and the company assumes no liability in such cases.',
      },
      {
        text: '3. The company may store and manage receipt information, transaction IDs, and other related data on its servers to the extent necessary for verifying subscription status.',
      },
    ],
  },
  {
    title: 'Accounts and Restrictions on Use',
    items: [
      {
        text: '1. Users may use the App only for personal purposes and must not engage in any of the following acts:',
      },
      {
        text: '1) Reverse engineering, decompiling, disassembling, or modifying the App or server to analyze its source code, structure, or algorithms',
        isSubItem: true,
      },
      {
        text: '2) Using automated tools (such as bots, crawlers, or scripts) to collect data, send massive requests, or generate abnormal traffic',
        isSubItem: true,
      },
      {
        text: "3) Reselling the App or its analysis results, or using them to provide commercial services to third parties without the company's prior written consent",
        isSubItem: true,
      },
      {
        text: '4) Interfering with the normal operation of the service or placing excessive load on servers or networks',
        isSubItem: true,
      },
      {
        text: "2. If a user violates this Article, the company may, without prior notice, restrict service use, suspend the user's account, or delete data.",
      },
      {
        text: '3. The company shall not be liable for any damages arising from such restrictions or measures.',
      },
    ],
  },
  {
    title: 'User Content and Data Usage',
    items: [
      {
        text: '1. Text and images (such as ingredient labels) that users input or upload are processed for the purpose of providing the analysis features.',
      },
      {
        text: '2. The App does not request personal information that is not necessary for service provision (such as resident registration numbers, financial information, or medical records).',
      },
      {
        text: '3. Data provided by users may be used for the following purposes:',
      },
      {
        text: '   - Providing real-time or asynchronous analysis features',
        isSubItem: true,
      },
      {
        text: '   - Improving error handling, algorithms, and overall service quality',
        isSubItem: true,
      },
      {
        text: '   - Enhancing AI models and analysis logic in an anonymized and de-identified form',
        isSubItem: true,
      },
      {
        text: '4. The company does not sell personally identifiable raw data or provide it as training data to external AI models.',
      },
      {
        text: "5. Unless there is a statutory retention obligation, when a user deletes a session or account, related data will be deleted or de-identified in accordance with the company's internal policies.",
      },
    ],
  },
  {
    title: 'Changes and Suspension of the Service',
    items: [
      {
        text: '1. The company may change, temporarily suspend, or discontinue all or part of the service as necessary for operational or technical reasons.',
      },
      {
        text: '2. The company shall not be liable for any damages arising from changes, suspension, or discontinuation of the service.',
      },
      {
        text: '3. In the event of significant changes or discontinuation of paid subscription services, the company may, where reasonable, provide prior notice via in-app notifications, email, or other appropriate means.',
      },
    ],
  },
  {
    title: 'Amendment of the Terms',
    items: [
      {
        text: '1. The company may modify these Terms to reflect changes in relevant laws or service policies.',
      },
      {
        text: '2. When the Terms are amended, the company will notify users of the changes through in-app notices or other appropriate means.',
      },
      {
        text: '3. If a user continues to use the service after the amended Terms have been announced, the user shall be deemed to have agreed to the revised Terms.',
      },
    ],
  },
  {
    title: 'Governing Law and Jurisdiction',
    items: [
      {
        text: '1. These Terms shall be governed by and construed in accordance with the laws of the Republic of Korea.',
      },
      {
        text: '2. Any disputes arising between the company and users in connection with the use of the service shall be brought before the court having jurisdiction under applicable laws such as the Civil Procedure Act of the Republic of Korea, which shall have exclusive jurisdiction as the court of first instance.',
      },
    ],
  },
];

const TermsOfServiceScreen = () => {
  const { i18n, t } = useTranslation();
  const isEnglish = i18n.language?.startsWith('en');
  const sections = isEnglish ? englishSections : koreanSections;
  const appLabel = isEnglish ? 'App Name: WaKnow' : '앱명: WaKnow';

  const renderSection = (section: Section) => (
    <View key={section.title} style={styles.section}>
      <Text size="lg" weight="semibold" style={styles.sectionTitle}>
        {section.title}
      </Text>
      {section.items.map(item => (
        <Text
          key={item.text}
          size="sm"
          style={[styles.paragraph, item.isSubItem && styles.subItem]}
        >
          {item.text}
        </Text>
      ))}
    </View>
  );

  return (
    <CommonSafeArea>
      <Header title={t('auth.terms.title')} showBackButton />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.group}>
          <Text muted>{appLabel}</Text>
          {sections.map(renderSection)}
        </View>
      </ScrollView>
    </CommonSafeArea>
  );
};

const styles = StyleSheet.create(theme => ({
  content: {
    paddingBottom: theme.spacing['2xl'],
    gap: theme.spacing.lg,
  },
  group: {
    gap: theme.spacing.sm,
  },
  groupTitle: {
    marginBottom: theme.spacing.xs,
  },
  section: {
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  sectionTitle: {
    marginBottom: theme.spacing.xs,
  },
  paragraph: {
    lineHeight: 20,
  },
  subItem: {
    paddingLeft: theme.spacing.md,
  },
}));

export default TermsOfServiceScreen;
