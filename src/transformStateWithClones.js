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
    switch (action.type) {
      case 'addProperties':
        const newState = Object.assign({}, currentState, action.extraData);

        result.push(newState);
        currentState = newState;
        break;

      case 'clear':
        const newStateClear = {};

        result.push(newStateClear);
        currentState = newStateClear;
        break;

      case 'removeProperties':
        const newStateRemoveProp = Object.assign({}, currentState);

        for (const key of action.keysToRemove) {
          delete newStateRemoveProp[key];
        }

        result.push(newStateRemoveProp);
        currentState = newStateRemoveProp;
        break;

      default:
        break;
    }
  }

  return result;
}

module.exports = transformStateWithClones;
