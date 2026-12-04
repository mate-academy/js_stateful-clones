'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const result = [];
  let currentState = Object.assign({}, state);

  for (const action of actions) {
    if (action.type === 'addProperties') {
      const newState = Object.assign({}, currentState, action.extraData);

      result.push(newState);
      currentState = newState;
    }

    if (action.type === 'clear') {
      const newStateClear = {};

      result.push(newStateClear);

      currentState = newStateClear;
    }

    if (action.type === 'removeProperties') {
      const newStateRemoveProp = Object.assign({}, currentState);

      for (const key of action.keysToRemove) {
        delete newStateRemoveProp[key];
      }

      result.push(newStateRemoveProp);
      currentState = newStateRemoveProp;
    }
  }

  return result;
}

module.exports = transformStateWithClones;
