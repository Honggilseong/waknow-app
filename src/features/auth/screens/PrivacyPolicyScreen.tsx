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
    title: '수집하는 개인정보 항목',
    items: [
      { text: '1. 자동 수집 정보' },
      {
        text: '다음 정보는 앱 사용 과정에서 자동으로 수집될 수 있습니다.',
      },
      { text: '1) 기기 식별 정보(익명 처리된 값)', isSubItem: true },
      {
        text: '- 목적: 오류 식별, 부정 사용 방지, 서비스 이용 통계 분석',
        isSubItem: true,
      },
      {
        text: '- 광고 목적이 아닌 기술적·통계적 목적에 한해 사용',
        isSubItem: true,
      },
      { text: '2) 앱 버전, OS 버전, 언어 설정 등', isSubItem: true },
      {
        text: '3) 오류 로그, 장애 로그, 사용 패턴 등 익명 통계 정보',
        isSubItem: true,
      },
      { text: '2. 사용자가 직접 제공하는 정보' },
      { text: '1) 텍스트 입력(성분표, 제품명, 메모 등)', isSubItem: true },
      { text: '2) 이미지 업로드(성분표 사진 등)', isSubItem: true },
      {
        text: '이 정보는 식품 성분 분석 기능 제공을 위해서만 사용됩니다.',
      },
      { text: '3. 결제·구독 관련 정보' },
      {
        text: '1) 구독 상품 ID, 트랜잭션 ID, 영수증 데이터(스토어에서 제공하는 범위)',
        isSubItem: true,
      },
      {
        text: '2) 회사는 신용카드 번호, 계좌번호 등 민감한 결제 정보를 직접 저장·처리하지 않으며, 해당 정보는 Apple 및 Google 스토어에서 관리합니다.',
        isSubItem: true,
      },
    ],
  },
  {
    title: '개인정보의 수집 및 이용 목적',
    items: [
      { text: '수집한 정보는 다음 목적에 한하여 사용됩니다.' },
      { text: '1) 식품 성분 분석 및 결과 제공' },
      { text: '2) 구독 여부 및 이용권한 검증, 유료 기능 제공' },
      { text: '3) 서비스 개선, 오류 분석, 안정성 향상' },
      {
        text: '4) 익명화·비식별화된 데이터에 대한 통계 분석 및 내부 AI/알고리즘 성능 향상',
      },
    ],
  },
  {
    title: '개인정보의 보유 및 이용 기간',
    items: [
      { text: '1. 텍스트 및 이미지 분석 데이터' },
      {
        text: '- 기본적으로 분석 기능 제공 및 세션 관리 목적 범위 내에서만 보유하며, 사용자가 세션을 삭제하거나 계정을 삭제하는 경우, 내부 정책에 따라 삭제 또는 비식별화 처리됩니다.',
      },
      { text: '2. 구독 및 결제 관련 서버 기록' },
      {
        text: '- 결제 검증, 구독 상태 확인, 분쟁 대응 등을 위해 서비스 운영에 필요한 기간 동안 보관합니다.',
      },
      {
        text: '- 관련 법령에서 별도의 보존 기간을 정한 경우, 해당 기간 동안 보관할 수 있습니다.',
      },
      { text: '3. 법률상 의무' },
      {
        text: '- 관계 법령에 따라 일정 기간 보관이 요구되는 경우, 해당 법령에서 정한 기간 동안 보관 후 파기합니다.',
      },
    ],
  },
  {
    title: '개인정보의 제3자 제공',
    items: [
      {
        text: '1. 회사는 법령에 근거한 경우를 제외하고, 사용자의 개인정보를 제3자에게 제공하지 않습니다.',
      },
      {
        text: '2. 다만, 다음의 경우는 예외로 할 수 있습니다.',
      },
      { text: '1) 사용자가 사전에 명시적으로 동의한 경우', isSubItem: true },
      {
        text: '2) 수사기관·법원 등의 적법한 절차에 따른 요청이 있는 경우',
        isSubItem: true,
      },
    ],
  },
  {
    title: '개인정보의 처리 방식 및 안전성 확보 조치',
    items: [
      {
        text: '1. 모든 데이터는 전송 시 HTTPS 등 암호화 통신을 통해 보호됩니다.',
      },
      {
        text: '2. 회사는 내부 접근 권한을 최소화하여, 운영에 필요한 인원에 한해서만 데이터 접근을 허용합니다.',
      },
      {
        text: '3. 회사는 사용자의 생체 정보, 건강 진단서, 주민등록번호 등 민감 정보를 수집하지 않습니다.',
      },
      {
        text: '4. 서버 및 데이터는 무단 접근, 유출, 변조, 훼손을 방지하기 위해 합리적인 수준의 보안 조치를 적용합니다.',
      },
    ],
  },
  {
    title: '사용자의 권리',
    items: [
      {
        text: '1. 사용자는 언제든지 자신의 개인정보에 대해 다음 각 호의 권리를 행사할 수 있습니다.',
      },
      { text: '1) 열람 요구', isSubItem: true },
      { text: '2) 정정·삭제 요구', isSubItem: true },
      { text: '3) 처리 정지 요구', isSubItem: true },
      {
        text: '2. 계정 삭제 또는 데이터 삭제 요청 시, 관련 법령상 의무 보관 대상이 아닌 경우 가능한 범위 내에서 지체 없이 처리합니다.',
      },
      {
        text: '3. 권리 행사는 아래 연락처를 통해 요청할 수 있습니다. - 이메일: support@example.com',
      },
    ],
  },
  {
    title: '아동의 개인정보 보호',
    items: [
      { text: '1. 본 앱은 만 14세 미만 아동을 대상으로 하지 않습니다.' },
      {
        text: '2. 회사는 만 14세 미만 아동의 개인정보를 고의로 수집하지 않습니다.',
      },
      {
        text: '3. 부모 또는 법정대리인이 만 14세 미만 아동의 정보가 수집된 사실을 인지한 경우, 회사에 요청하면 관련 정보를 삭제합니다.',
      },
    ],
  },
  {
    title: '개인정보 처리방침의 변경',
    items: [
      {
        text: '1. 회사는 관련 법령, 서비스 내용 변경 등을 반영하기 위해 본 개인정보 처리방침을 수정할 수 있습니다.',
      },
      {
        text: '2. 중요한 변경 사항이 있는 경우, 앱 내 공지 또는 기타 적절한 방법으로 사전에 안내합니다.',
      },
    ],
  },
  {
    title: '개인정보 보호 책임자 및 연락처',
    items: [
      {
        text: '회사는 개인정보를 보호하고 관련한 불만 처리 및 피해 구제를 위하여 아래와 같이 개인정보 보호 책임자를 지정하고 있습니다.',
      },
      { text: '- 개인정보 보호 책임자: [성명]' },
      { text: '- 직책: [직책]' },
      { text: '- 이메일: support@example.com' },
    ],
  },
];

const englishSections: Section[] = [
  {
    title: 'Personal Data Collected',
    items: [
      { text: '1. Automatically Collected Information' },
      {
        text: 'The following information may be automatically collected during use of the App:',
      },
      { text: '1) Anonymous device identifiers', isSubItem: true },
      {
        text: '- Purpose: error identification, fraud prevention, service usage statistics and analysis',
        isSubItem: true,
      },
      {
        text: '- Used only for technical and statistical purposes, not for advertising',
        isSubItem: true,
      },
      {
        text: '2) App version, OS version, language settings, etc.',
        isSubItem: true,
      },
      {
        text: '3) Anonymous statistical information such as error logs, crash logs, and usage patterns',
        isSubItem: true,
      },

      { text: '2. Information Provided Directly by the User' },
      {
        text: '1) Text input (e.g., ingredient lists, product names, notes)',
        isSubItem: true,
      },
      {
        text: '2) Uploaded images (e.g., photos of ingredient labels)',
        isSubItem: true,
      },
      {
        text: 'This information is used solely for providing the food ingredient analysis features.',
      },

      { text: '3. Payment and Subscription Information' },
      {
        text: '1) Subscription product ID, transaction ID, receipt data (within the scope provided by the store)',
        isSubItem: true,
      },
      {
        text: '2) The company does not store or process sensitive payment information such as credit card numbers or bank account details. Such information is managed by Apple and Google stores.',
        isSubItem: true,
      },
    ],
  },

  {
    title: 'Purposes of Collection and Use of Personal Data',
    items: [
      {
        text: 'The collected information is used only for the following purposes:',
      },
      { text: '1) Providing food ingredient analysis and related results' },
      {
        text: '2) Verifying subscription status and access rights, and providing paid features',
      },
      {
        text: '3) Improving the service, analyzing errors, and enhancing stability',
      },
      {
        text: '4) Performing statistical analysis and improving internal AI/algorithms using anonymized and de-identified data only',
      },
    ],
  },

  {
    title: 'Retention and Use Period of Personal Data',
    items: [
      { text: '1. Text and image analysis data' },
      {
        text: '- As a rule, data is retained only to the extent necessary for providing analysis features and managing sessions. When the user deletes a session or account, the data is deleted or de-identified in accordance with internal policies, unless legal obligations require otherwise.',
      },
      { text: '2. Server logs related to subscriptions and payments' },
      {
        text: '- Retained for the period necessary for service operation, including payment verification, subscription status checks, and dispute resolution.',
      },
      {
        text: '- If applicable laws specify a separate retention period, data may be stored for that period.',
      },
      { text: '3. Legal obligations' },
      {
        text: '- Where retention is required by applicable laws and regulations, data will be retained for the statutory period and then destroyed.',
      },
    ],
  },

  {
    title: 'Provision of Personal Data to Third Parties',
    items: [
      {
        text: "1. The company does not provide users' personal data to third parties, except where there is a legal basis.",
      },
      {
        text: '2. However, the following cases may be exceptions:',
      },
      {
        text: '1) Where the user has given explicit prior consent',
        isSubItem: true,
      },
      {
        text: '2) Where there is a lawful request from investigative authorities, courts, or other public institutions following proper legal procedures',
        isSubItem: true,
      },
    ],
  },

  {
    title: 'Processing Methods and Security Measures',
    items: [
      {
        text: '1. All data is protected during transmission through encrypted communication channels such as HTTPS.',
      },
      {
        text: '2. The company minimizes internal access rights and allows access to personal data only to personnel who need it for operation.',
      },
      {
        text: '3. The company does not collect sensitive personal information such as biometric data, medical diagnosis records, or resident registration numbers.',
      },
      {
        text: '4. The company applies reasonable security measures to protect servers and data from unauthorized access, leakage, alteration, or destruction.',
      },
    ],
  },

  {
    title: 'User Rights',
    items: [
      {
        text: '1. Users may exercise the following rights with respect to their personal data at any time:',
      },
      { text: '1) Request for access', isSubItem: true },
      { text: '2) Request for correction or deletion', isSubItem: true },
      { text: '3) Request for suspension of processing', isSubItem: true },
      {
        text: '2. If a user requests account deletion or data deletion, the company will process the request without undue delay to the extent possible, unless there is a legal obligation to retain the data.',
      },
      {
        text: '3. Users may exercise their rights via the following contact: Email: support@example.com',
      },
    ],
  },

  {
    title: "Protection of Children's Personal Data",
    items: [
      { text: '1. This App is not intended for children under the age of 14.' },
      {
        text: '2. The company does not knowingly collect personal data from children under the age of 14.',
      },
      {
        text: '3. If a parent or legal guardian becomes aware that personal data of a child under 14 has been collected, they may contact the company to request deletion, and the company will delete such data without undue delay.',
      },
    ],
  },

  {
    title: 'Changes to the Privacy Policy',
    items: [
      {
        text: '1. The company may amend this Privacy Policy to reflect changes in applicable laws or in the service.',
      },
      {
        text: '2. In the event of significant changes, the company will provide prior notice through in-app notices or other appropriate means.',
      },
    ],
  },

  {
    title: 'Data Protection Officer and Contact Information',
    items: [
      {
        text: 'The company appoints a Data Protection Officer to oversee the protection of personal data and to handle related complaints and requests for remedy.',
      },
      { text: '- Data Protection Officer: [Name]' },
      { text: '- Title: [Title]' },
      { text: '- Email: support@example.com' },
    ],
  },
];

const PrivacyPolicyScreen = () => {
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
      <Header title={t('auth.privacy.title')} showBackButton />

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

export default PrivacyPolicyScreen;
