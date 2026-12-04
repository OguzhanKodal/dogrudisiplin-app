// Expo config eklentisi: telefonda görünen ad "Doğru Disiplin".
// expo.name ASCII tutulur ("Dogru Disiplin"); EAS, iOS şema adını bu addan türetirken "ğ"yi siliyor
// ("DoruDisiplin") ve prebuild'in ürettiği "DogruDisiplin" şemasını bulamıyordu.
const { withInfoPlist, withStringsXml, AndroidConfig } = require('expo/config-plugins');

module.exports = function gorunenAd(config, ad) {
  config = withInfoPlist(config, (c) => {
    c.modResults.CFBundleDisplayName = ad;
    return c;
  });
  config = withStringsXml(config, (c) => {
    c.modResults = AndroidConfig.Strings.setStringItem(
      [AndroidConfig.Resources.buildResourceItem({ name: 'app_name', value: ad })],
      c.modResults,
    );
    return c;
  });
  return config;
};
