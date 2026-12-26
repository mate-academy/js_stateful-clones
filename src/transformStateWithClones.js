'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const history = [];
  const stateCopy = { ...state };

  for (const action of actions) {
    switch (action.type) {
      case 'clear': {
        for (const property in stateCopy) {
          delete stateCopy[property];
        }
        break;
      }

      case 'addProperties': {
        Object.assign(stateCopy, action.extraData);
        break;
      }

      case 'removeProperties': {
        for (const property of action.keysToRemove) {
          delete stateCopy[property];
        }
        break;
      }

      default: {
        throw new Error('Invalid action type');
      }
    }

    history.push({ ...stateCopy });
  }

  return history;
}

module.exports = transformStateWithClones;
