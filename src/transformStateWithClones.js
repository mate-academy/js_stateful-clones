'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */

// write code here

function transformStateWithClones(state, actions) {
  const history = [];
  let currentState = { ...state };

  for (const action of actions) {
    switch (action.type) {
      case 'clear':
        currentState = {};
        break;

      case 'addProperties':
        currentState = {
          ...currentState,
          ...(action.extraData || {}),
        };
        break;

      case 'removeProperties': {
        const nextState = { ...currentState };

        for (const key of action.keysToRemove || []) {
          delete nextState[key];
        }
        currentState = nextState;
        break;
      }

      default:
        throw new Error(`Unknown action type: ${action.type}`);
    }

    history.push(currentState);
  }

  return history;
}

module.exports = transformStateWithClones;
