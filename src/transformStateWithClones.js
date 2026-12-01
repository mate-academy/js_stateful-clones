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

  let currentState = { ...state };
  const stateHistory = new Array(actions.length).fill(null);

  actions.forEach(({ type, ...rest }, i) => {
    switch (type) {
      case ADD_PROPERTIES:
        Object.assign(currentState, rest.extraData);
        break;
      case REMOVE_PROPERTIES:
        rest.keysToRemove.forEach((key) => {
          delete currentState[key];
        });
        break;
      case CLEAR:
        currentState = {};
        break;
    }
    stateHistory[i] = { ...currentState };
  });

  return stateHistory;
}

module.exports = transformStateWithClones;
