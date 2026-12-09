'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */

// const state = {
//   foo: 'bar',
//   bar: 'foo',
// };

// const stateHistory = transformStateWithClones(state, [
//   {
//     type: 'addProperties',
//     extraData: { name: 'Jim', hello: 'world' },
//   },
//   {
//     type: 'removeProperties',
//     keysToRemove: ['bar', 'hello'],
//   },
//   {
//     type: 'addProperties',
//     extraData: { another: 'one' },
//   },
// ]);

function transformStateWithClones(state, actions) {
  let currentState = { ...state };

  const result = [];

  for (const action of actions) {
    let nextState = { ...currentState };

    if (action.type === 'clear') {
      nextState = {};
    }

    if (action.type === 'addProperties') {
      Object.assign(nextState, action.extraData);
    }

    if (action.type === 'removeProperties') {
      for (const key of action.keysToRemove) {
        delete nextState[key];
      }
    }

    currentState = nextState;
    result.push(currentState);
  }

  return result;
}

module.exports = transformStateWithClones;
