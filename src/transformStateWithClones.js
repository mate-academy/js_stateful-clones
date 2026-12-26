'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  let stateCopy = { ...state };
  const result = [];

  for (const action of actions) {
    stateCopy = { ...stateCopy };

    if (action.type === 'addProperties') {
      for (const key in action.extraData) {
        stateCopy[key] = action.extraData[key];
      }
    } else if (action.type === 'removeProperties') {
      for (const key of action.keysToRemove) {
        delete stateCopy[key];
      }
    } else if (action.type === 'clear') {
      stateCopy = {};
    }
    result.push(stateCopy);
  }

  return result;
}

module.exports = transformStateWithClones;
