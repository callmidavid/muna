/**
 * Compatibility helpers.
 *
 * The plaintext command modules in ./cmds expect a few helpers from the core
 * bundle. Some of them were attached to message instances rather than exported
 * by the obfuscated core, so provide top-level versions here. core/index.js
 * merges every module in this folder, which makes these available through
 * require("../core").
 */

const axios = require('axios')
const { WordChainGame } = require('./handler/wcg')

/**
 * True when a URL points at an image/video/sticker file.
 * Mirrors the helper attached to message objects in core/message.js.
 */
function isMediaURL(url) {
  const extensions = ['jpg', 'jpeg', 'png', 'gif', 'mp4', 'webm', 'webp']
  if (typeof url !== 'string' || !url.includes('.')) return false
  const ext = url.split('.').pop().toLowerCase()
  return extensions.includes(ext) && url.startsWith('http')
}

/**
 * Fetch a URL and return its parsed JSON body.
 * Accepts the same options object as axios.
 */
async function getJson(url, options) {
  const response = await axios.get(url, options)
  return response.data
}

module.exports = {
  isMediaURL,
  getJson,
  WCG: WordChainGame,
}
