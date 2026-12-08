'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  // write code here
  const arrayOfStates = [];
  let currentState = { ...state };

  for (const index in actions) {
    const nextState = { ...currentState };

    switch (actions[index].type) {
      case 'addProperties':
        for (const key in actions[index].extraData) {
          nextState[key] = actions[index].extraData[key];
        }
        break;
      case 'removeProperties':
        for (const key in actions[index].keysToRemove) {
          delete nextState[actions[index].keysToRemove[key]];
        }
        break;
      case 'clear':
        for (const key in nextState) {
          delete nextState[key];
        }
        break;
    }
    arrayOfStates.push(nextState);
    currentState = nextState;
  }

  return arrayOfStates;
}

module.exports = transformStateWithClones;
