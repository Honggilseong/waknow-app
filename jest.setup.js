// jest.setup.js
jest.mock('react-native-localize', () => {
  return {
    getLocales: () => [
      {
        countryCode: 'KR',
        languageTag: 'ko-KR',
        languageCode: 'ko',
        isRTL: false,
      },
    ],
    getNumberFormatSettings: () => ({
      decimalSeparator: '.',
      groupingSeparator: ',',
    }),
    getCalendar: () => 'gregorian',
    getCountry: () => 'KR',
    getCurrencies: () => ['KRW'],
    getTemperatureUnit: () => 'celsius',
    getTimeZone: () => 'Asia/Seoul',
    uses24HourClock: () => true,
    usesMetricSystem: () => true,
  };
});
