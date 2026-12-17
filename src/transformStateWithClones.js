'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const transformStates = [];

  for (const item of actions) {
    const prevState =
      transformStates.length > 0
        ? transformStates[transformStates.length - 1]
        : state;

    let currentState;

    switch (item.type) {
      case 'addProperties':
        currentState = { ...prevState, ...item.extraData };
        break;

      case 'removeProperties':
        currentState = { ...prevState };

        for (const key of item.keysToRemove) {
          delete currentState[key];
        }
        break;

      case 'clear':
        currentState = {};
        break;

      default:
        throw new Error(`Unknown action type: ${item.type}`);
    }
    transformStates.push(currentState);
  }

  return transformStates;
}

module.exports = transformStateWithClones;
