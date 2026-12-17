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
        transformStates.push({ ...prevState, ...item.extraData });
        break;

      case 'removeProperties':
        currentState = { ...prevState };

        for (const key of item.keysToRemove) {
          delete currentState[key];
        }
        transformStates.push(currentState);
        break;

      case 'clear':
        transformStates.push({});
        break;

      default:
        break;
    }
  }

  return transformStates;
}

module.exports = transformStateWithClones;
