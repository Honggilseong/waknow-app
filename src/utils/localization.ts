import i18n from '../i18n';

export const changeLanguage = async (lang: string) => {
  await i18n.changeLanguage(lang);
};
