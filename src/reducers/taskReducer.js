function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, action.payload]

    default:
      return state
  }
}

export default taskReducer