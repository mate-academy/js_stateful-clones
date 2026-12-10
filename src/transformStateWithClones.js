'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const history = [];
  let newState = { ...state };

  for (const action of actions) {
    switch (action.type) {
      case 'clear':
        newState = {};
        break;

      case 'addProperties':
        newState = {
          ...newState,
          ...action.extraData,
        };
        break;

      case 'removeProperties':
        newState = { ...newState };

        for (const key of action.keysToRemove) {
          delete newState[key];
        }

        break;

      default:
        throw new Error(`Unknown action type: ${action.type}`);
    }

    history.push(newState);
  }

  return history;
}

module.exports = transformStateWithClones;

module.exports = transformStateWithClones;
