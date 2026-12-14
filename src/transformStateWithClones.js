'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
 for (const action of actions) {
  switch (action.type) {
    case 'clear':
      current = {};
      break;

    case 'addProperties':
      current = { ...current, ...action.extraData };
      break;

    case 'removeProperties':
      current = { ...current };

      for (const key of action.keysToRemove) {
        delete current[key];
      }
      break;

    default:
      break;
  }

  result.push(current);
 }
}

module.exports = transformStateWithClones;
