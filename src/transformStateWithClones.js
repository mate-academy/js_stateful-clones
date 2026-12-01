'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const ADD_PROPERTIES = 'addProperties';
  const REMOVE_PROPERTIES = 'removeProperties';
  const CLEAR = 'clear';

  const stateHistory = new Array(actions.length + 1).fill(null);

  stateHistory[0] = { ...state };

  actions.forEach(({ type, ...rest }, i) => {
    stateHistory[i + 1] = { ...stateHistory[i] };

    switch (type) {
      case ADD_PROPERTIES:
        Object.assign(stateHistory[i + 1], rest.extraData);
        break;

      case REMOVE_PROPERTIES:
        rest.keysToRemove.forEach((key) => {
          delete stateHistory[i + 1][key];
        });
        break;

      case CLEAR:
        stateHistory[i + 1] = {};
        break;

      default:
        throw new Error(`Unknown action type: ${type}`);
    }
  });

  stateHistory.shift();

  return stateHistory;
}

module.exports = transformStateWithClones;
