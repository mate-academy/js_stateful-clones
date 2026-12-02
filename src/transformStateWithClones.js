'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const stateHistory = [];

  for (const action of actions) {
    const stateClone =
      stateHistory.length > 0
        ? { ...stateHistory[stateHistory.length - 1] }
        : { ...state };

    switch (action.type) {
      case 'addProperties':
        Object.assign(stateClone, action.extraData);
        stateHistory.push(stateClone);
        break;

      case 'removeProperties':
        for (const key of action.keysToRemove) {
          delete stateClone[key];
        }

        stateHistory.push(stateClone);
        break;

      case 'clear':
        for (const key in stateClone) {
          delete stateClone[key];
        }

        stateHistory.push(stateClone);
        break;
    }
  }

  return stateHistory;
}

module.exports = transformStateWithClones;
