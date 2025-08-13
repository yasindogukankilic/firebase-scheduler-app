// craco.config.js  (veya react-app-rewired config)
module.exports = {
  webpack: {
    configure: (cfg) => {
      cfg.module.rules.push({
        test   : /\.html$/i,
        exclude: /public\/index\.html$/,
        use    : 'raw-loader',          // <── mutlaka yüklü olmalı (npm i -D raw-loader)
      });
      return cfg;
    },
  },
};
