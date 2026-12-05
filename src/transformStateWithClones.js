'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */

function transformStateWithClones(state, actions) {
  let currentState = { ...state };
  const result = [];

  for (const action of actions) {
    switch (action.type) {
      case 'addProperties':
        currentState = addProperties(currentState, action.extraData);
        break;

      case 'removeProperties':
        currentState = removeProperties(currentState, action.keysToRemove);
        break;

      case 'clear':
        currentState = clearProperties(currentState);
        break;
      default:
        throw new Error(`Unknown action type: ${action.type}`);
    }
    result.push({ ...currentState });
  }

  return result;
}

function addProperties(currentState, extraData) {
  return { ...currentState, ...extraData };
}

function removeProperties(currentState, keysToRemove) {
  const nextState = { ...currentState };

  for (const item of keysToRemove) {
    delete nextState[item];
  }

  return nextState;
}

function clearProperties(currentState) {
  return {};
}

module.exports = transformStateWithClones;
