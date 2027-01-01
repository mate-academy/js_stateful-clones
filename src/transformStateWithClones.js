'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  let currentState = { ...state };
  const states = [];
  let type;
  let newData;
  let removeKeys;

  for (const action of actions) {
    type = action.type;

    const nextState = { ...currentState };

    states.push(nextState);
    currentState = nextState;

    switch (type) {
      case 'addProperties':
        newData = action.extraData;

        for (const point in newData) {
          currentState[point] = newData[point];
        }
        break;

      case 'removeProperties':
        removeKeys = action.keysToRemove;

        for (const key of removeKeys) {
          delete currentState[key];
        }
        break;

      case 'clear':
        for (const key in currentState) {
          delete currentState[key];
        }
        break;

      default:
        throw new Error(`Unhandled action: "${type}"`);
    }
  }

  return states;
}

module.exports = transformStateWithClones;
