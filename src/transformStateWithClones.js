/**
 * @typedef {Object} Action
 * @property {string} type
 * @property {Object} [extraData]
 * @property {string[]} [keysToRemove]
 *
 * @param {Object} state
 * @param {Action[]} actions
 *
 * @returns {Object[]}
 */
function transformStateWithClones(state, actions) {
  const clones = [];
  let current = Object.assign({}, state);

  for (const action of actions) {
    if (action.type === 'addProperties') {
      current = Object.assign({}, current, action.extraData);
    } else if (action.type === 'removeProperties') {
      current = Object.assign({}, current);

      for (const key of action.keysToRemove) {
        delete current[key];
      }
    } else if (action.type === 'clear') {
      current = {};
    }

    clones.push(current);
  }

  return clones;
}

module.exports = transformStateWithClones;
