const { merge } = require('webpack-merge')
const common = require('./webpack.common.js')
const path = require('path')

module.exports = merge(common, {
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    static: './dev_build',
    host: '127.0.0.1',
    proxy: [
      {
        context: ['/api/v1/reflection_cards'],
        target: process.env.PLANERKA_RAILS_URL || 'http://127.0.0.1:3000',
        changeOrigin: true
      }
    ]
  },
  output: {
    path: path.resolve(__dirname, 'dev_build')
  }
})
