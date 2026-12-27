'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @returns {Object[]}
 */
function transformStateWithClones(state, actions) {
  let current = Object.assign({}, state);

  return actions.map((action) => {
    switch (action.type) {
      case 'addProperties':
        current = Object.assign({}, current, action.extraData);
        break;

      case 'removeProperties': {
        current = Object.assign({}, current);

        for (const key of action.keysToRemove) {
          delete current[key];
        }

        break;
      }

      case 'clear':
        current = {};
        break;

      default:
        throw new Error(`Unknown action type: ${action.type}`);
    }

    return current;
  });
}

module.exports = transformStateWithClones;
