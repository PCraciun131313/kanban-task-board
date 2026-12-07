import { useState } from 'react'

export function readStorage(key, initialValue, validate) {
  try {
    const item = localStorage.getItem(key)

    if (item === null) {
      return { value: initialValue, error: '' }
    }

    const value = JSON.parse(item)

    if (!validate(value)) {
      return {
        value: initialValue,
        error: 'Invalid saved data. Default values were used.',
      }
    }

    return { value, error: '' }
  } catch {
    return {
      value: initialValue,
      error: 'Saved data could not be loaded.',
    }
  }
}

export function saveStorage(key, value, errorMessage) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return ''
  } catch {
    return errorMessage
  }
}

export function useLocalStorage(key, initialValue, validate) {
  const [initial] = useState(() =>
    readStorage(key, initialValue, validate)
  )

  const [storedValue, setStoredValue] = useState(initial.value)
  const [error, setError] = useState(initial.error)

  function setValue(value) {
    setStoredValue(value)

    setError(
      saveStorage(
        key,
        value,
        'Changes could not be saved in the browser.'
      )
    )
  }

  return [storedValue, setValue, error]
}